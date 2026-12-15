import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { ActualizacionProvider } from '@presentation/state/ActualizacionContext';
import { EmpresaElegidaProvider } from '@presentation/state/EmpresaElegidaContext';
import { FacturaEnCursoProvider } from '@presentation/state/FacturaEnCursoContext';
import { tema } from '@presentation/theme';

// Punto de entrada de las rutas (capa de presentación).
// Las rutas en src/app son finas: solo montan pantallas de @presentation.
export default function RootLayout() {
  return (
    <FacturaEnCursoProvider>
      <ActualizacionProvider>
        <EmpresaElegidaProvider>
          <StatusBar style={tema === 'oscuro' ? 'light' : 'dark'} />
          <Stack screenOptions={{ headerShown: false }} />
        </EmpresaElegidaProvider>
      </ActualizacionProvider>
    </FacturaEnCursoProvider>
  );
}
