import { randomUUID } from 'node:crypto';
import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  Optional,
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import {
  PROVEEDOR_ESTADO_OPERATIVO,
  REASIGNACION_PROPUESTA,
  type ConsultarEstadoOperativoResponse,
  type ProponerReasignacionDto,
  type PropuestaReasignacionDto,
  type ProveedorEstadoOperativo,
  type ReasignacionPropuestaEvento,
  type RegistroOperativoFuente,
} from '@circadiano/contracts';
import {
  proyectarEstadoOperativoDespachador,
  proyectarListaGuardiaDespachador,
} from '@circadiano/domain';
import { PrismaService } from '../../../prisma/prisma.service';

const ZONA_LIMA = '-05:00';

/**
 * Slice I1 · Control operativo y reasignaciones para el rol despachador (T02 / SC-07 / RN10 / RN12).
 * Respeta fronteras de slice: solo consulta `usuario` (I1) y usa puerto DIP + eventos de dominio.
 */
@Injectable()
export class DespachoService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventos: EventEmitter2,
    @Optional()
    @Inject(PROVEEDOR_ESTADO_OPERATIVO)
    private readonly proveedorOperativo?: ProveedorEstadoOperativo,
  ) {}

  async consultarEstadoOperativo(
    fecha: string,
    codigo?: string,
  ): Promise<ConsultarEstadoOperativoResponse> {
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(fecha ?? '') ||
      Number.isNaN(Date.parse(`${fecha}T00:00:00${ZONA_LIMA}`))
    ) {
      throw new BadRequestException('fecha debe tener formato AAAA-MM-DD.');
    }
    const codigoLimpio = codigo?.trim().toUpperCase();
    if (codigo !== undefined && !codigoLimpio) {
      throw new BadRequestException('codigo no puede estar vacio.');
    }

    const fuentes: RegistroOperativoFuente[] = this.proveedorOperativo
      ? await this.proveedorOperativo.obtenerFuentesOperativas(fecha, codigoLimpio)
      : await this.obtenerFuentesBaseDesdeIdentidad(codigoLimpio);

    const trabajadores = fuentes
      .map((fuente) => proyectarEstadoOperativoDespachador(fuente))
      .sort((a, b) => a.codigo.localeCompare(b.codigo));

    const listaGuardia = proyectarListaGuardiaDespachador(fuentes);

    return {
      fecha,
      trabajadores,
      listaGuardia,
    };
  }

  async proponerReasignacion(
    idDespachador: string,
    dto: ProponerReasignacionDto,
  ): Promise<PropuestaReasignacionDto> {
    if (dto.idTrabajadorOriginal === dto.idTrabajadorReten) {
      throw new BadRequestException(
        'El trabajador de reten debe ser distinto al trabajador original.',
      );
    }

    const [original, reten] = await Promise.all([
      this.prisma.usuario.findFirst({
        where: { id: dto.idTrabajadorOriginal, estado: 'activo' },
        select: { id: true, codigoParticipante: true },
      }),
      this.prisma.usuario.findFirst({
        where: { id: dto.idTrabajadorReten, estado: 'activo' },
        select: { id: true, codigoParticipante: true },
      }),
    ]);

    if (!original) {
      throw new NotFoundException('Trabajador original no encontrado o inactivo.');
    }
    if (!reten) {
      throw new NotFoundException('Trabajador de reten no encontrado o inactivo.');
    }

    const idPropuesta = randomUUID();
    const creadaEn = new Date().toISOString();
    const motivo = dto.motivo.trim();

    const evento: ReasignacionPropuestaEvento = {
      idPropuesta,
      idDespachador,
      idTrabajadorOriginal: original.id,
      idTrabajadorReten: reten.id,
      idTurno: dto.idTurno,
      motivo,
      creadaEn,
    };
    this.eventos.emit(REASIGNACION_PROPUESTA, evento);

    return {
      idPropuesta,
      idTrabajadorOriginal: original.id,
      idTrabajadorReten: reten.id,
      idTurno: dto.idTurno,
      motivo,
      estado: 'propuesta',
      creadaEn,
    };
  }

  /** Respaldo minimo de I1 cuando ningun adaptador de I2/I5 esta registrado: solo codigo_participante. */
  private async obtenerFuentesBaseDesdeIdentidad(
    codigo?: string,
  ): Promise<RegistroOperativoFuente[]> {
    const usuarios = await this.prisma.usuario.findMany({
      where: {
        rol: 'trabajador',
        estado: 'activo',
        ...(codigo ? { codigoParticipante: codigo } : {}),
      },
      select: { id: true, codigoParticipante: true },
      orderBy: { codigoParticipante: 'asc' },
    });

    return usuarios.map((u) => ({
      idUsuario: u.id,
      codigo: u.codigoParticipante,
      color: null,
      compartido: false,
      enGuardiaReten: false,
    }));
  }
}
