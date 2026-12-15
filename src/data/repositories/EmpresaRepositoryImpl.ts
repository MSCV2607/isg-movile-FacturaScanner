import { ResultadoBusquedaEmpresa } from '@domain/entities/ResultadoBusquedaEmpresa';
import { EmpresaRepository } from '@domain/repositories/EmpresaRepository';

import { EmpresasDataSource } from '../datasources/EmpresasDataSource';
import { ErrorAccesoDirectorio } from '../datasources/TokenDirectorio';
import { EmpresaDto } from '../dtos/EmpresaDto';

const MENSAJES = {
  sinConexion: 'No pudimos conectarnos con el servidor. Revisá tu conexión a internet e intentá de nuevo.',
  noExiste: 'No encontramos ninguna empresa con ese código. Revisalo e intentá de nuevo.',
  demasiadosIntentos: 'Hiciste demasiados intentos seguidos. Esperá un minuto y volvé a probar.',
  formato: 'El código tiene 6 dígitos. Revisalo e intentá de nuevo.',
  respuestaInvalida: 'El servidor respondió algo inesperado. Intentá de nuevo en unos minutos.',
  servidor: (codigoHttp: number) => `El servidor no pudo procesar la consulta (error ${codigoHttp}). Intentá de nuevo en unos minutos.`,
};

function esTextoOpcional(valor: unknown): valor is string | null {
  return valor === null || typeof valor === 'string';
}

function esCliente(valor: unknown): valor is EmpresaDto {
  if (typeof valor !== 'object' || valor === null) return false;
  const cliente = valor as Partial<EmpresaDto>;
  return typeof cliente.baja === 'boolean' && esTextoOpcional(cliente.nombre)
    && esTextoOpcional(cliente.urlAuth) && esTextoOpcional(cliente.urlCompras)
    && esTextoOpcional(cliente.fechaBaja) && esTextoOpcional(cliente.mensaje);
}

function esUrlDeApi(valor: string): boolean {
  try {
    const url = new URL(valor);
    return (url.protocol === 'http:' || url.protocol === 'https:') && !!url.hostname
      && !url.username && !url.password && !url.search && !url.hash;
  } catch {
    return false;
  }
}

export class EmpresaRepositoryImpl implements EmpresaRepository {
  constructor(private readonly dataSource: EmpresasDataSource) {}

  async obtenerPorCodigo(codigo: string): Promise<ResultadoBusquedaEmpresa> {
    let respuesta;
    try {
      respuesta = await this.dataSource.obtenerPorCodigo(codigo);
    } catch (error) {
      if (error instanceof ErrorAccesoDirectorio) return { exito: false, motivo: 'servidor', mensaje: error.message };
      return { exito: false, motivo: 'sin_conexion', mensaje: MENSAJES.sinConexion };
    }

    switch (respuesta.codigoHttp) {
      case 200: {
        const dto = respuesta.cuerpo;
        if (!esCliente(dto)) {
          return { exito: false, motivo: 'servidor', mensaje: MENSAJES.respuestaInvalida };
        }
        const nombre = dto.nombre?.trim() || `Cliente ${codigo}`;
        if (dto.baja) {
          const mensaje = dto.mensaje?.trim() || `${nombre} dado de baja${dto.fechaBaja ? ' el ' + dto.fechaBaja : ''}.`;
          return { exito: false, motivo: 'baja', mensaje };
        }
        const urlAuth = dto.urlAuth?.trim();
        if (!urlAuth) {
          return { exito: false, motivo: 'sin_auth', mensaje: 'Este cliente todavía no tiene una URL de autenticación configurada.' };
        }
        if (!esUrlDeApi(urlAuth)) {
          return { exito: false, motivo: 'servidor', mensaje: 'La URL de autenticación del cliente es inválida.' };
        }
        return { exito: true, empresa: { nombre, urlAuth, urlCompras: dto.urlCompras?.trim() || null } };
      }
      case 400:
        return { exito: false, motivo: 'formato', mensaje: MENSAJES.formato };
      case 401:
      case 403:
        return { exito: false, motivo: 'servidor', mensaje: 'La app no está autorizada para consultar el directorio.' };
      case 404:
        return { exito: false, motivo: 'no_existe', mensaje: MENSAJES.noExiste };
      case 429:
        return { exito: false, motivo: 'demasiados_intentos', mensaje: MENSAJES.demasiadosIntentos };
      default:
        return { exito: false, motivo: 'servidor', mensaje: MENSAJES.servidor(respuesta.codigoHttp) };
    }
  }
}
