import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import type {
  SyncHandlerResult,
  SyncIdentity,
  SyncOperacionDto,
  SyncOperationHandler,
} from '@circadiano/contracts';
import { AptitudService } from './aptitud.service';
import { CrearAptitudDto } from './dto/crear-aptitud.dto';

/**
 * Operacion `aptitud` de POST /sync/lote (RNF03).
 * Payload: { idTurno, somnolencia, compartido?, capturadoEn } (sin client_id; el client_id es el del sobre).
 * La idempotencia se maneja mediante UNIQUE constraint en la tabla o upsert si aplica.
 */
@Injectable()
export class AptitudSyncHandler implements SyncOperationHandler<'aptitud'> {
  readonly operation = 'aptitud';

  constructor(private readonly aptitud: AptitudService) {}

  async handle(operacion: SyncOperacionDto, identidad: SyncIdentity): Promise<SyncHandlerResult> {
    const { idTurno, ...resto } = operacion.payload;
    if (typeof idTurno !== 'string' || !idTurno.trim()) {
      return { status: 'rejected', code: 'SYNC_INVALID_PAYLOAD', message: 'idTurno requerido' };
    }
    const dto = plainToInstance(CrearAptitudDto, resto);
    const errores = await validate(dto, { whitelist: true, forbidNonWhitelisted: true });
    if (errores.length > 0) {
      return { status: 'rejected', code: 'SYNC_INVALID_PAYLOAD', message: 'Payload de aptitud invalido' };
    }
    try {
      // El servicio crearAptitud ya valida el turno, la ventana de 60 min, etc.
      // Usamos el capturadoEn del payload (timestamp real del dispositivo).
      await this.aptitud.crearAptitud(identidad.userId, idTurno, dto);
      return { status: 'confirmed' };
    } catch (error) {
      if (error instanceof ConflictException) {
        return { status: 'rejected', code: 'SYNC_CLIENT_ID_COLLISION', message: 'client_id ya usado' };
      }
      if (error instanceof BadRequestException) {
        return { status: 'rejected', code: 'SYNC_INVALID_PAYLOAD', message: error.message };
      }
      throw error;
    }
  }
}