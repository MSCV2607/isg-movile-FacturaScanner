import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';

import { Empresa } from '@domain/entities/Empresa';

type EmpresaElegidaValue = {
  /** Empresa encontrada con el código; null mientras no se haya ingresado uno. */
  empresa: Empresa | null;
  elegir: (empresa: Empresa) => void;
  olvidar: () => void;
};

const EmpresaElegidaContext = createContext<EmpresaElegidaValue | null>(null);

// Lleva la empresa de la pantalla del código al login (y la deja disponible mientras la app está abierta).
export function EmpresaElegidaProvider({ children }: { children: ReactNode }) {
  const [empresa, setEmpresa] = useState<Empresa | null>(null);

  const elegir = useCallback((nueva: Empresa) => setEmpresa(nueva), []);
  const olvidar = useCallback(() => setEmpresa(null), []);

  const value = useMemo<EmpresaElegidaValue>(() => ({ empresa, elegir, olvidar }), [empresa, elegir, olvidar]);

  return <EmpresaElegidaContext.Provider value={value}>{children}</EmpresaElegidaContext.Provider>;
}

export function useEmpresaElegida(): EmpresaElegidaValue {
  const contexto = useContext(EmpresaElegidaContext);
  if (!contexto) throw new Error('useEmpresaElegida debe usarse dentro de EmpresaElegidaProvider');
  return contexto;
}
