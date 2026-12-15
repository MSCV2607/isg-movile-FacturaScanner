import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { APP_NAME, APP_VERSION } from '@core/config/appInfo';
import { PasswordField } from '@presentation/components/PasswordField';
import { PrimaryButton } from '@presentation/components/PrimaryButton';
import { TextField } from '@presentation/components/TextField';
import { useLogin } from '@presentation/hooks/useLogin';
import { colors, logos } from '@presentation/theme';

import { styles } from './LoginScreen.styles';

// Ingreso contra la api auth de la empresa elegida.
export function LoginScreen() {
  const router = useRouter();
  const login = useLogin();

  const ingresar = async () => {
    if (await login.ingresar()) router.replace('/home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Image
          source={logos.intersistemas}
          style={styles.companyLogo}
          resizeMode="contain"
          accessibilityLabel="Intersistemas"
        />

        <View style={styles.hero}>
          <Image
            source={logos.facturaScanner}
            style={styles.appLogo}
            resizeMode="contain"
            accessibilityLabel={APP_NAME}
          />
          <Text style={styles.tagline}>Escaneá, revisá y enviá tus facturas.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Iniciar sesión</Text>
          <View style={styles.empresaBloque}>
            <Text style={styles.empresaLabel}>Empresa</Text>
            {login.empresa ? (
              <View style={styles.empresaElegida}>
                <View style={styles.empresaIcono}>
                  <Ionicons name="business" size={20} color={colors.success} />
                </View>
                <View style={styles.empresaTextos}>
                  <Text style={styles.empresaNombre} numberOfLines={1}>
                    {login.empresa.nombre}
                  </Text>
                  <Text style={styles.empresaEstado}>Empresa conectada</Text>
                </View>
                <Pressable
                  onPress={() => router.push('/codigo')}
                  style={styles.cambiar}
                  accessibilityRole="button"
                  accessibilityLabel="Cambiar de empresa"
                >
                  <Text style={styles.cambiarTexto}>Cambiar</Text>
                </Pressable>
              </View>
            ) : (
              <Pressable
                onPress={() => router.push('/codigo')}
                style={({ pressed }) => [
                  styles.botonCodigo,
                  login.errorEmpresa !== '' ? styles.botonCodigoError : null,
                  pressed && styles.botonCodigoPresionado,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Insertar código de empresa"
              >
                <Ionicons name="keypad-outline" size={22} color={colors.primary} />
                <Text style={styles.botonCodigoTexto}>Insertar código</Text>
                <Ionicons name="chevron-forward" size={20} color={colors.primary} />
              </Pressable>
            )}
            {login.errorEmpresa !== '' ? <Text style={styles.errorTexto}>{login.errorEmpresa}</Text> : null}
          </View>
          <TextField
            label="Usuario"
            placeholder="tu.usuario"
            autoCapitalize="none"
            autoComplete="username"
            value={login.usuario}
            onChangeText={login.cambiarUsuario}
            errorMessage={login.errorUsuario}
          />
          <PasswordField
            label="Contraseña"
            placeholder="Tu contraseña"
            value={login.password}
            onChangeText={login.cambiarPassword}
            errorMessage={login.errorPassword}
          />
          {login.errorGeneral !== '' ? <Text style={styles.errorGeneral}>{login.errorGeneral}</Text> : null}
          <PrimaryButton label="Ingresar" onPress={ingresar} loading={login.ingresando} />
        </View>

        <Text style={styles.version}>{`${APP_NAME} · versión ${APP_VERSION}`}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
