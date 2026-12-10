import { Body, Controller, Get, HttpCode, Post, Req, Res, UnauthorizedException } from '@nestjs/common';
import { CODIGOS_ERROR } from '@circadiano/contracts';
import type { Request, Response } from 'express';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Auditable } from '../auditoria/auditable.decorator';
import type {
  SesionAcceso,
  UsuarioDto,
  UsuarioJwtPayload,
} from '@circadiano/contracts';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegistroDto } from './dto/registro.dto';
import { borrarCookieRefresco, leerCookieRefresco, separarRefresco } from './cookie-refresco';
import { RegistroService } from './registro.service';
import { Publica } from './publica.decorator';
import { UsuarioActual } from './usuario-actual.decorator';

@ApiTags('Identidad (RF02)')
@Controller()
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly registro: RegistroService,
  ) {}

  @Publica()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post('auth/registro')
  @ApiOperation({ summary: 'Registrar un participante con consentimiento (RN11)' })
  registrar(@Body() dto: RegistroDto): Promise<UsuarioDto> {
    return this.registro.registrar(dto);
  }

  @Publica()
  // 10/min por IP: los trabajadores pueden compartir la red de la empresa al iniciar turno.
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @Auditable('login')
  @Post('auth/login')
  @HttpCode(200)
  @ApiOperation({ summary: 'Iniciar sesion y obtener tokens' })
  async iniciarSesion(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<SesionAcceso> {
    return separarRefresco(res, await this.auth.iniciarSesion(dto.correo, dto.clave));
  }

  @Publica()
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  @Post('auth/refresh')
  @HttpCode(200)
  @ApiOperation({ summary: 'Renovar el acceso con la cookie HttpOnly de refresco (DV06)' })
  async refrescar(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<SesionAcceso> {
    const refresco = leerCookieRefresco(req);
    if (!refresco) throw new UnauthorizedException({
        code: CODIGOS_ERROR.NO_AUTENTICADO,
        message: 'Token ausente, invalido o vencido',
      });
    return separarRefresco(res, await this.auth.refrescar(refresco));
  }

  @Publica()
  @Post('auth/logout')
  @HttpCode(204)
  @ApiOperation({ summary: 'Cerrar sesion: borra la cookie de refresco' })
  cerrarSesion(@Res({ passthrough: true }) res: Response): void {
    borrarCookieRefresco(res);
  }

  @Get('me')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Perfil del usuario autenticado' })
  perfil(@UsuarioActual() usuario: UsuarioJwtPayload): Promise<UsuarioDto> {
    return this.auth.obtenerPerfil(usuario.sub);
  }
}
