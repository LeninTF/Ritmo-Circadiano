import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { generarPlan, derivarRecordatorios, type ConfiguracionMotor, type ResultadoPlan } from '@circadiano/domain';
import { calcularEventosSolares } from '@circadiano/domain';
import { GenerarPlanDto, PlanDiarioDto } from '@circadiano/contracts';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class CircadianoService {
  constructor(private readonly prisma: PrismaService, private readonly eventEmitter: EventEmitter2) {}

  private async obtenerConfigMotor(): Promise<ConfiguracionMotor> {
    return {
      versionAlgoritmo: '1.0.0',
      semividaH: 5,
      umbralCafeinaMg: 50,
    };
  }

  private async obtenerUbicacionActiva(idUsuario: string): Promise<{ lat: number; lng: number } | null> {
    const ubicacion = await this.prisma.ubicacion.findFirst({
      where: { idUsuario, zonaHoraria: 'America/Lima' },
      orderBy: { creadoEn: 'desc' },
    });
    if (!ubicacion) return null;
    return { lat: Number(ubicacion.lat), lng: Number(ubicacion.lng) };
  }

  private async obtenerCronotipo(idUsuario: string): Promise<string> {
    const perfil = await this.prisma.perfilCronotipo.findUnique({ where: { idUsuario } });
    if (!perfil) return 'intermedio';
    return perfil.categoria;
  }

  private async obtenerTurno(idTurno: string): Promise<{ inicio: Date; fin: Date }> {
    // TODO: integrar con OperacionesModule cuando el modelo Prisma esté disponible
    throw new NotFoundException(`Turno ${idTurno} no soportado en Prisma actual`);
  }

  async generarPlanParaUsuario(idUsuario: string, dto: GenerarPlanDto): Promise<PlanDiarioDto> {
    const { idTurno } = dto;
    const fecha = new Date().toISOString().slice(0, 10); // YYYY-MM-DD today in Lima

    const [ubicacion, cronotipo, turno] = await Promise.all([
      this.obtenerUbicacionActiva(idUsuario),
      this.obtenerCronotipo(idUsuario),
      this.obtenerTurno(idTurno),
    ]);

    if (!ubicacion) throw new NotFoundException(`Ubicación no encontrada para usuario ${idUsuario}`);

    const solar = calcularEventosSolares(ubicacion.lat, ubicacion.lng, fecha);
    const cfg = await this.obtenerConfigMotor();

    const esNocturno = turno.fin.getHours() >= 20 || turno.inicio.getHours() < 6;
    const resultado: ResultadoPlan = generarPlan(
      { inicioTurno: turno.inicio, finTurno: turno.fin, esNocturno },
      cronotipo as any,
      solar,
      [],
      cfg,
    );

    const recordatorios = derivarRecordatorios(resultado);

    const planPersistido = await this.prisma.planDiario.upsert({
      where: { idUsuario_fecha: { idUsuario, fecha: new Date(fecha) } },
      create: {
        idUsuario,
        fecha: new Date(fecha),
        inicioSueno: resultado.inicioSueno,
        finSueno: resultado.finSueno,
        inicioSiesta: resultado.inicioSiesta ?? null,
        finSiesta: resultado.finSiesta ?? null,
        picos: resultado.picos as any,
        horaCorteCafeina: resultado.horaCorteCafeina,
        ventanaLuz: resultado.ventanaLuz as any,
        versionAlgoritmo: resultado.versionAlgoritmo,
        categoria: resultado.categoriaCronotipo,
      },
      update: {
        inicioSueno: resultado.inicioSueno,
        finSueno: resultado.finSueno,
        inicioSiesta: resultado.inicioSiesta ?? null,
        finSiesta: resultado.finSiesta ?? null,
        picos: resultado.picos as any,
        horaCorteCafeina: resultado.horaCorteCafeina,
        ventanaLuz: resultado.ventanaLuz as any,
        versionAlgoritmo: resultado.versionAlgoritmo,
        categoria: resultado.categoriaCronotipo,
      },
    });

    this.eventEmitter.emit('plan.generado', {
      idPlanDiario: planPersistido.id,
      idUsuario,
      fecha,
    });

    return this.aPlanDiarioDto(planPersistido, recordatorios, resultado.categoriaCronotipo);
  }

  async obtenerPlan(idUsuario: string, fecha: string): Promise<PlanDiarioDto | null> {
    const plan = await this.prisma.planDiario.findUnique({
      where: { idUsuario_fecha: { idUsuario, fecha: new Date(fecha) } },
    });
    if (!plan) return null;

    const perfil = await this.prisma.perfilCronotipo.findUnique({ where: { idUsuario } });
    const categoria = perfil?.categoria ?? 'intermedio';

    return this.aPlanDiarioDto(plan, [], categoria);
  }

  private aPlanDiarioDto(plan: any, recordatorios: any[], categoria: string): PlanDiarioDto {
    return {
      id: plan.id,
      idTurno: plan.idTurno ?? null,
      fecha: plan.fecha.toISOString().slice(0, 10),
      tipoTurno: plan.tipoTurno ?? 'diurno',
      inicioSueno: plan.inicioSueno.toISOString(),
      finSueno: plan.finSueno.toISOString(),
      inicioSiesta: plan.inicioSiesta?.toISOString() ?? null,
      finSiesta: plan.finSiesta?.toISOString() ?? null,
      picos: plan.picos.map((v: any) => ({ inicio: v.inicio.toISOString(), fin: v.fin.toISOString() })),
      horaCorteCafeina: plan.horaCorteCafeina?.toISOString() ?? null,
      ventanaLuz: plan.ventanaLuz ? { inicio: plan.ventanaLuz.inicio.toISOString(), fin: plan.ventanaLuz.fin.toISOString() } : null,
      protegerLuz: plan.protegerLuz ?? false,
      categoriaCronotipo: categoria as any,
      versionAlgoritmo: plan.versionAlgoritmo,
      recordatorios,
      actualizadoEn: plan.actualizadoEn.toISOString(),
    };
  }
}
