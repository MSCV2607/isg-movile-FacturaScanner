import { Empresa } from './Empresa';

export type MotivoFalloBusquedaEmpresa = 'formato' | 'no_existe' | 'baja' | 'sin_auth' | 'sin_conexion' | 'demasiados_intentos' | 'servidor';

/** Resultado de buscar una empresa por su código. Nunca se lanza una excepción: los fallos vuelven con un mensaje para mostrar. */
export type ResultadoBusquedaEmpresa =
  | { exito: true; empresa: Empresa }
  | { exito: false; motivo: MotivoFalloBusquedaEmpresa; mensaje: string };
