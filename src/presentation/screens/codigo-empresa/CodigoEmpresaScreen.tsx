import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CodigoInput, EstadoCodigoInput } from '@presentation/components/CodigoInput';
import { PrimaryButton } from '@presentation/components/PrimaryButton';
import { useCodigoEmpresa } from '@presentation/hooks/useCodigoEmpresa';
import { colors } from '@presentation/theme';

import { styles } from './CodigoEmpresaScreen.styles';
import { textos } from './CodigoEmpresaScreen.textos';

/** Cuánto se muestra el "¡Listo!" antes de volver al login. */
const DEMORA_VOLVER_MS = 1100;

// Reemplaza al desplegable de empresas del login: la empresa se elige con el código de 6 dígitos.
export function CodigoEmpresaScreen() {
  const router = useRouter();
  const codigo = useCodigoEmpresa();

  const volver = () => (router.canGoBack() ? router.back() : router.replace('/'));

  useEffect(() => {
    if (codigo.estado !== 'exito') return;
    const temporizador = setTimeout(() => (router.canGoBack() ? router.back() : router.replace('/')), DEMORA_VOLVER_MS);
    return () => clearTimeout(temporizador);
  }, [codigo.estado, router]);

  const estadoInput: EstadoCodigoInput = codigo.estado === 'error' ? 'error' : codigo.estado === 'exito' ? 'exito' : 'normal';

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Pressable
          onPress={volver}
          style={({ pressed }) => [styles.volver, pressed && styles.volverPresionado]}
          accessibilityRole="button"
          accessibilityLabel={textos.volver}
        >
          <Ionicons name="chevron-back" size={22} color={colors.textPrimary} />
        </Pressable>

        <View style={styles.encabezado}>
          <View style={styles.icono}>
            <Ionicons name="keypad" size={30} color={colors.primary} />
          </View>
          <Text style={styles.titulo} accessibilityRole="header">
            {textos.titulo}
          </Text>
          <Text style={styles.subtitulo}>{textos.subtitulo}</Text>
        </View>

        <View style={styles.cuerpo}>
          <CodigoInput
            value={codigo.codigo}
            onChangeText={codigo.cambiarCodigo}
            estado={estadoInput}
            editable={codigo.estado !== 'buscando' && codigo.estado !== 'exito'}
            autoFocus
            onSubmit={codigo.verificar}
          />

          <View style={styles.mensajeFila} accessibilityLiveRegion="polite">
            {codigo.estado === 'buscando' ? (
              <>
                <ActivityIndicator size="small" color={colors.primary} />
                <Text style={styles.mensajeTexto}>{textos.buscando}</Text>
              </>
            ) : codigo.estado === 'error' ? (
              <>
                <Ionicons name="alert-circle" size={20} color={colors.danger} />
                <Text style={[styles.mensajeTexto, styles.mensajeError]}>{codigo.mensaje}</Text>
              </>
            ) : codigo.estado === 'exito' && codigo.empresa ? (
              <>
                <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                <Text style={[styles.mensajeTexto, styles.mensajeExito]}>{textos.exito(codigo.empresa.nombre)}</Text>
              </>
            ) : (
              <Text style={styles.mensajeTexto}>{textos.ayuda}</Text>
            )}
          </View>

          <PrimaryButton
            label={textos.continuar}
            onPress={codigo.verificar}
            loading={codigo.estado === 'buscando' || codigo.estado === 'exito'}
          />
        </View>

        <Text style={styles.pie}>{textos.sinCodigo}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
