import { StyleSheet } from 'react-native';

import { colors, fontWeight, radius, spacing } from '@presentation/theme';

export const styles = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  separador: {
    width: spacing.sm,
  },
  celda: {
    flex: 1,
    maxWidth: 54,
    height: 64,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  celdaLlena: {
    borderColor: colors.primary,
    backgroundColor: colors.surfaceMuted,
  },
  celdaActiva: {
    borderWidth: 2.5,
    borderColor: colors.primary,
    backgroundColor: colors.surface,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  celdaError: {
    borderColor: colors.danger,
    backgroundColor: colors.dangerSurface,
  },
  celdaExito: {
    borderColor: colors.success,
    backgroundColor: colors.successSurface,
  },
  celdaBloqueada: {
    opacity: 0.7,
  },
  digito: {
    fontSize: 26,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  digitoError: {
    color: colors.danger,
  },
  digitoExito: {
    color: colors.success,
  },
  cursor: {
    width: 2,
    height: 28,
    borderRadius: 1,
    backgroundColor: colors.primary,
  },
  // El campo real va encima de los cuadraditos, invisible: recibe el teclado, el pegado y el foco.
  entradaOculta: {
    ...StyleSheet.absoluteFill,
    opacity: 0,
  },
});
