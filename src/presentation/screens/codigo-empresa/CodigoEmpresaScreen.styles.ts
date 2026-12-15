import { StyleSheet } from 'react-native';

import { colors, fontSize, fontWeight, spacing } from '@presentation/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    padding: spacing.xl,
    gap: spacing.xxl,
  },
  volver: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.borderLight,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  volverPresionado: {
    backgroundColor: colors.surfaceMuted,
  },
  encabezado: {
    gap: spacing.md,
  },
  icono: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  titulo: {
    fontSize: fontSize.headline,
    fontWeight: fontWeight.extrabold,
    color: colors.textPrimary,
  },
  subtitulo: {
    fontSize: fontSize.body,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  cuerpo: {
    gap: spacing.lg,
  },
  mensajeFila: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  mensajeTexto: {
    flexShrink: 1,
    fontSize: fontSize.body,
    lineHeight: 20,
    textAlign: 'center',
    color: colors.textSecondary,
  },
  mensajeError: {
    color: colors.danger,
    fontWeight: fontWeight.semibold,
  },
  mensajeExito: {
    color: colors.success,
    fontWeight: fontWeight.semibold,
  },
  pie: {
    fontSize: fontSize.label,
    textAlign: 'center',
    color: colors.textSecondary,
  },
});
