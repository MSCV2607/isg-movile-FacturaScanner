/** Cantidad de dígitos del código de empresa. */
export const LARGO_CODIGO_EMPRESA = 6;

/** Deja solo los dígitos y recorta al largo del código: sirve para lo que se escribe y para lo que se pega. */
export function limpiarCodigoEmpresa(texto: string): string {
  return texto.replace(/\D/g, '').slice(0, LARGO_CODIGO_EMPRESA);
}

export function codigoEmpresaCompleto(codigo: string): boolean {
  return codigo.length === LARGO_CODIGO_EMPRESA && /^\d+$/.test(codigo);
}
