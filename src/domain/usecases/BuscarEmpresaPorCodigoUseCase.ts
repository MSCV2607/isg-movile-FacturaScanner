import { ResultadoBusquedaEmpresa } from '../entities/ResultadoBusquedaEmpresa';
import { EmpresaRepository } from '../repositories/EmpresaRepository';
import { codigoEmpresaCompleto, LARGO_CODIGO_EMPRESA } from '../rules/codigoEmpresa';

/** Reemplaza al desplegable de empresas del login: la empresa se elige con su código de 6 dígitos. */
export class BuscarEmpresaPorCodigoUseCase {
  constructor(private readonly empresas: EmpresaRepository) {}

  async ejecutar(codigo: string): Promise<ResultadoBusquedaEmpresa> {
    if (!codigoEmpresaCompleto(codigo)) {
      return {
        exito: false,
        motivo: 'formato',
        mensaje: `El código tiene ${LARGO_CODIGO_EMPRESA} dígitos. Completalos para continuar.`,
      };
    }
    return this.empresas.obtenerPorCodigo(codigo);
  }
}
