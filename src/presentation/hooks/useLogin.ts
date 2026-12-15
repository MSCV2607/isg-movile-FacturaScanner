import { useEffect, useState } from 'react';

import { container } from '@core/di/container';
import { useEmpresaElegida } from '@presentation/state/EmpresaElegidaContext';

/** Estado del formulario de ingreso: empresa (elegida con su código), usuario y contraseña. */
export function useLogin() {
  const { empresa } = useEmpresaElegida();
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [errorEmpresa, setErrorEmpresa] = useState('');
  const [errorUsuario, setErrorUsuario] = useState('');
  const [errorPassword, setErrorPassword] = useState('');
  const [errorGeneral, setErrorGeneral] = useState('');
  const [ingresando, setIngresando] = useState(false);

  // Al elegir (o cambiar) la empresa con el código, se limpian los avisos anteriores.
  useEffect(() => {
    setErrorEmpresa('');
    setErrorGeneral('');
  }, [empresa]);

  function cambiarUsuario(texto: string) {
    setUsuario(texto);
    setErrorUsuario('');
    setErrorGeneral('');
  }

  function cambiarPassword(texto: string) {
    setPassword(texto);
    setErrorPassword('');
    setErrorGeneral('');
  }

  /** Valida el formulario e ingresa. Devuelve `true` si se puede continuar. */
  async function ingresar(): Promise<boolean> {
    if (ingresando) return false;
    setErrorGeneral('');

    let valido = true;
    if (!empresa) {
      setErrorEmpresa('Insertá el código de tu empresa para continuar');
      valido = false;
    }
    if (usuario.trim() === '') {
      setErrorUsuario('Ingresá tu usuario');
      valido = false;
    }
    if (password === '') {
      setErrorPassword('Ingresá tu contraseña');
      valido = false;
    }
    if (!valido || !empresa) return false;

    setIngresando(true);
    try {
      const resultado = await container.iniciarSesion.ejecutar({
        empresa,
        usuario: usuario.trim(),
        password,
      });
      if (!resultado.exito) {
        setErrorGeneral(resultado.mensaje);
        return false;
      }
      return true;
    } finally {
      setIngresando(false);
    }
  }

  return {
    empresa,
    errorEmpresa,
    usuario,
    cambiarUsuario,
    errorUsuario,
    password,
    cambiarPassword,
    errorPassword,
    errorGeneral,
    ingresando,
    ingresar,
  };
}
