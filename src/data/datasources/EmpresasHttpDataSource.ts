import { EmpresasDataSource, RespuestaEmpresa } from './EmpresasDataSource';

import { TokenDirectorio } from './TokenDirectorio';

const TIEMPO_MAXIMO_MS = 15000;

export class EmpresasHttpDataSource implements EmpresasDataSource {
  constructor(private readonly urlBase: string, private readonly acceso: TokenDirectorio) {}

  async obtenerPorCodigo(codigo: string): Promise<RespuestaEmpresa> {
    const token = await this.acceso.obtener();
    const respuesta = await this.consultar(codigo, token);
    if (respuesta.codigoHttp !== 401) return respuesta;

    this.acceso.invalidar(token);
    const renovado = await this.acceso.obtener();
    const reintento = await this.consultar(codigo, renovado);
    if (reintento.codigoHttp === 401) this.acceso.invalidar(renovado);
    return reintento;
  }

  private async consultar(codigo: string, token: string): Promise<RespuestaEmpresa> {
    const control = new AbortController();
    const temporizador = setTimeout(() => control.abort(), TIEMPO_MAXIMO_MS);
    try {
      const respuesta = await fetch(`${this.urlBase.replace(/\/+$/, '')}/api/Cliente/${encodeURIComponent(codigo)}`, {
        signal: control.signal,
        headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
      });
      const texto = await respuesta.text();
      let json: unknown = null;
      try {
        json = texto ? JSON.parse(texto) : null;
      } catch {
        json = null;
      }
      return { codigoHttp: respuesta.status, cuerpo: json };
    } finally {
      clearTimeout(temporizador);
    }
  }
}
