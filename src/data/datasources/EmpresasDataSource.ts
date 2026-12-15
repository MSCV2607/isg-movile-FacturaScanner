/** Respuesta cruda de la api de empresas para una consulta puntual. */
export interface RespuestaEmpresa {
  codigoHttp: number;
  /** JSON de la respuesta, o null si venía vacía o no era JSON. */
  cuerpo: unknown;
}

export interface EmpresasDataSource {
  /** Consulta una empresa por su código. Lanza un error solo si no hay respuesta (sin red, tiempo agotado). */
  obtenerPorCodigo(codigo: string): Promise<RespuestaEmpresa>;
}
