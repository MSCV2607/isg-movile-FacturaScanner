import { useEffect, useRef, useState } from 'react';

import { container } from '@core/di/container';
import { Empresa } from '@domain/entities/Empresa';
import { codigoEmpresaCompleto, LARGO_CODIGO_EMPRESA, limpiarCodigoEmpresa } from '@domain/rules/codigoEmpresa';
import { useEmpresaElegida } from '@presentation/state/EmpresaElegidaContext';

export type EstadoCodigoEmpresa = 'inactivo' | 'buscando' | 'error' | 'exito';

/** Estado de la pantalla "Insertar código": el código escrito, la búsqueda de la empresa y el mensaje a mostrar. */
export function useCodigoEmpresa() {
  const { elegir, olvidar } = useEmpresaElegida();
  const consulta = useRef(0);
  useEffect(() => () => { consulta.current += 1; }, []);
  const [codigo, setCodigo] = useState('');
  const [estado, setEstado] = useState<EstadoCodigoEmpresa>('inactivo');
  const [mensaje, setMensaje] = useState('');
  const [empresa, setEmpresa] = useState<Empresa | null>(null);

  const bloqueado = estado === 'buscando' || estado === 'exito';

  function cambiarCodigo(texto: string) {
    if (bloqueado) return;
    setCodigo(limpiarCodigoEmpresa(texto));
    if (estado === 'error') {
      setEstado('inactivo');
      setMensaje('');
    }
  }

  /** Busca la empresa del código. Devuelve `true` si la encontró (y ya quedó elegida para el login). */
  async function verificar(): Promise<boolean> {
    if (bloqueado) return false;

    const intento = ++consulta.current;
    olvidar();
    setEmpresa(null);
    if (!codigoEmpresaCompleto(codigo)) {
      setEstado('error');
      setMensaje(
        codigo.length === 0
          ? `Ingresá el código de ${LARGO_CODIGO_EMPRESA} dígitos de tu empresa.`
          : `Faltan ${LARGO_CODIGO_EMPRESA - codigo.length} ${LARGO_CODIGO_EMPRESA - codigo.length === 1 ? 'dígito' : 'dígitos'} para completar el código.`,
      );
      return false;
    }

    setEstado('buscando');
    setMensaje('');
    const resultado = await container.buscarEmpresaPorCodigo.ejecutar(codigo);
    if (intento !== consulta.current) return false;
    if (!resultado.exito) {
      setEstado('error');
      setMensaje(resultado.mensaje);
      return false;
    }

    elegir(resultado.empresa);
    setEmpresa(resultado.empresa);
    setEstado('exito');
    return true;
  }

  return { codigo, cambiarCodigo, estado, mensaje, empresa, verificar };
}
