const TIEMPO_MAXIMO_MS = 15000;
const MARGEN_VENCIMIENTO_MS = 30000;

export class ErrorAccesoDirectorio extends Error {}

interface TokenConVencimiento {
  valor: string;
  vence: number;
}

/** La credencial de la app identifica al directorio. El token personal usa otro circuito. */
export class TokenDirectorio {
  private actual?: TokenConVencimiento;
  private solicitud?: Promise<TokenConVencimiento>;

  constructor(
    private readonly urlAuth: string,
    private readonly usuario: string,
    private readonly password: string | undefined,
  ) {}

  async obtener(): Promise<string> {
    if (this.actual && this.actual.vence > Date.now() + MARGEN_VENCIMIENTO_MS) return this.actual.valor;
    this.solicitud ??= this.ingresar()
      .then((token) => { this.actual = token; return token; })
      .finally(() => { this.solicitud = undefined; });
    return (await this.solicitud).valor;
  }

  invalidar(valor: string): void {
    if (this.actual?.valor === valor) this.actual = undefined;
  }

  private async ingresar(): Promise<TokenConVencimiento> {
    if (!this.password) throw new ErrorAccesoDirectorio('Falta configurar el acceso al directorio en esta versión de la app.');
    const control = new AbortController();
    const temporizador = setTimeout(() => control.abort(), TIEMPO_MAXIMO_MS);
    try {
      const respuesta = await fetch(`${this.urlAuth}/api/Auth/Login`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario: this.usuario, password: this.password }),
        signal: control.signal,
      });
      if (!respuesta.ok) throw new ErrorAccesoDirectorio('No se pudo autorizar la consulta al directorio.');
      const datos = await respuesta.json();
      const vence = typeof datos?.validTo === 'string' ? Date.parse(datos.validTo) : NaN;
      if (typeof datos?.token !== 'string' || !datos.token.trim() || !Number.isFinite(vence) || vence <= Date.now()) {
        throw new ErrorAccesoDirectorio('La autorización del directorio recibida es inválida.');
      }
      return { valor: datos.token, vence };
    } finally {
      clearTimeout(temporizador);
    }
  }
}
