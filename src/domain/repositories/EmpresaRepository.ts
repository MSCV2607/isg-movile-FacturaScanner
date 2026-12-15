import { ResultadoBusquedaEmpresa } from '../entities/ResultadoBusquedaEmpresa';

export interface EmpresaRepository {
  /** Busca una empresa activa por su código de 6 dígitos. No lanza: los fallos vuelven con un mensaje. */
  obtenerPorCodigo(codigo: string): Promise<ResultadoBusquedaEmpresa>;
}
