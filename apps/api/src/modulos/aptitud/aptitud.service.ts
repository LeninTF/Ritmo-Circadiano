import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import type { ConsultarDespachoResponse, CrearAptitudResponse, EvaluacionDespacho } from '@circadiano/contracts';
import { calcularAptitudPresalida, colorDivulgableAlDespachador } from '@circadiano/domain';
import { PrismaService } from '../../prisma/prisma.service';
import { OperacionesService } from '../operaciones/operaciones.service';
import type { CrearAptitudDto } from './dto/crear-aptitud.dto';
import { calcularHorasSuenoEnVentana } from './utils/sleep-window';

const VENTANA_SUENO_MS = 24 * 60 * 60 * 1000;
// Peru no usa horario de verano: el dia de despacho es de 00:00 a 24:00 hora de Lima.
const ZONA_LIMA = '-05:00';
// Clave del parametro de sistema para la ventana de aptitud (minutos antes de la salida).
const PARAM_TIEMPO_APTITUD_MINUTOS = 'tiempo_aptitud_minutos';
const TIEMPO_APTITUD_MINUTOS_DEFECTO = 60;

/** RF12: autoevaluacion pre-salida (RN09) y consulta del despachador (RN10). */
@Injectable()
export class AptitudService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly operaciones: OperacionesService,
  ) {}

  /** Calcula el semaforo con el sueno registrado en las ultimas 24 h y lo guarda. */
  async crearAptitud(
    idUsuario: string,
    idTurno: string,
    dto: CrearAptitudDto,
    ahora = new Date(),
  ): Promise<CrearAptitudResponse> {
    // Servicio exportado de I2: 404 si el turno no existe.
    const turno = await this.operaciones.obtenerTurnoPorId(idTurno);
    if (turno.idUsuario !== idUsuario) {
      throw new ForbiddenException('El turno no pertenece al trabajador autenticado.');
    }

    // Obtener la ventana configurable de minutos antes de la salida (parametro_sistema).
    const parametro = await this.prisma.parametroSistema.findUnique({
      where: { clave: PARAM_TIEMPO_APTITUD_MINUTOS },
      select: { valor: true },
    });
    const tiempoAptitudMinutos = parametro ? parseInt(parametro.valor, 10) : TIEMPO_APTITUD_MINUTOS_DEFECTO;
    if (!Number.isFinite(tiempoAptitudMinutos) || tiempoAptitudMinutos < 0) {
      throw new BadRequestException('Parametro sistema invalido: tiempo_aptitud_minutos');
    }

    // Validar que la declaracion se haga dentro de la ventana permitida (antes de la salida).
    // La ventana es: inicioProgramado - tiempoAptitudMinutos <= capturadoEn <= inicioProgramado
    const inicioProgramado = new Date(turno.inicioProgramado);
    const capturadoEn = new Date(dto.capturadoEn);
    const limiteInferior = new Date(inicioProgramado.getTime() - tiempoAptitudMinutos * 60 * 1000);

    if (capturadoEn < limiteInferior || capturadoEn > inicioProgramado) {
      throw new BadRequestException(
        `La declaracion de aptitud debe registrarse entre ${tiempoAptitudMinutos} minutos antes y la hora de inicio del turno.`,
      );
    }

    const inicio24h = new Date(ahora.getTime() - VENTANA_SUENO_MS);
    const registros = await this.prisma.registroSueno.findMany({
      where: { idUsuario, horaDespertar: { gt: inicio24h }, horaAcostarse: { lt: ahora } },
      select: { horaAcostarse: true, horaDespertar: true },
    });
    const horasSueno24h = calcularHorasSuenoEnVentana(
      registros.map((r) => ({ inicio: r.horaAcostarse.toISOString(), fin: r.horaDespertar.toISOString() })),
      inicio24h,
      ahora,
    );

    const { color, motivos } = calcularAptitudPresalida({ horasSueno24h, somnolencia: dto.somnolencia });
    await this.prisma.aptitudPresalida.create({
      data: {
        idUsuario,
        idTurno,
        fechaHora: ahora,
        horasSueno24h,
        somnolencia: dto.somnolencia,
        color,
        // RN10: sin consentimiento explicito no se comparte.
        compartido: dto.compartido === true,
        capturadoEn,
      },
    });
    // Se persiste el valor exacto; solo la respuesta se redondea a 0,1 h.
    return { color, horasSueno24h: Math.round(horasSueno24h * 10) / 10, motivos: [...motivos] };
  }

  /**
   * Color de la ultima evaluacion de cada turno del dia (hora de Lima). Sin `codigo`, de todos
   * los participantes. Solo el color y si registro hoy (registradoHoy), sin datos clinicos.
   * El despachador ve: "registró hoy: sí/no" y el color del semaforo.
   */
  async consultarDespacho(fecha: string, codigo?: string): Promise<ConsultarDespachoResponse> {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha ?? '') || Number.isNaN(Date.parse(`${fecha}T00:00:00${ZONA_LIMA}`))) {
      throw new BadRequestException('fecha debe tener formato AAAA-MM-DD.');
    }
    if (codigo !== undefined && (typeof codigo !== 'string' || !codigo.trim())) {
      throw new BadRequestException('codigo no puede estar vacio.');
    }
    const desde = new Date(`${fecha}T00:00:00${ZONA_LIMA}`);
    const hasta = new Date(desde.getTime() + VENTANA_SUENO_MS);

    const ultimas = await this.prisma.aptitudPresalida.findMany({
      where: {
        fechaHora: { gte: desde, lt: hasta },
        ...(codigo !== undefined && { usuario: { codigoParticipante: codigo } }),
      },
      orderBy: { fechaHora: 'desc' },
      distinct: ['idUsuario', 'idTurno'],
      // Lectura minima de `usuario` (I1): solo codigo_participante.
      select: {
        color: true,
        compartido: true,
        capturadoEn: true,
        usuario: { select: { codigoParticipante: true } },
      },
    });
    return {
      evaluaciones: ultimas
        .flatMap(({ color, compartido, capturadoEn, usuario }) => {
          const visible = colorDivulgableAlDespachador(color, compartido);
          if (!visible) return [];
          // registradoHoy: true si la fecha de capturadoEn (en zona de Lima) coincide con la fecha consultada (misma fecha, sin hora).
          // La fecha consultada está en zona de Lima (UTC-5). Convertimos capturadoEn a la misma zona.
          const fechaCapturadoLima = new Date(capturadoEn.getTime() - 5 * 60 * 60 * 1000).toISOString().split('T')[0];
          const registradoHoy = fechaCapturadoLima === fecha;
          const evaluacion: EvaluacionDespacho = {
            codigo: usuario.codigoParticipante,
            color: visible,
            registradoHoy,
          };
          return [evaluacion];
        })
        .sort((a, b) => a.codigo.localeCompare(b.codigo)),
    };
  }
}
