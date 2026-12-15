/** Respuesta de Consultoría al consultar un código de seis dígitos. */
export interface EmpresaDto {
  nombre: string | null;
  urlAuth: string | null;
  urlCompras: string | null;
  baja: boolean;
  fechaBaja: string | null;
  mensaje: string | null;
}
