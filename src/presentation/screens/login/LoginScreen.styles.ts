import { StyleSheet } from 'react-native';

import { colors, fontSize, fontWeight, radius, spacing } from '@presentation/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    padding: spacing.xl,
    gap: spacing.xl,
  },
  companyLogo: {
    width: 210,
    height: 25,
  },
  hero: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  appLogo: {
    width: 260,
    height: 212,
  },
  tagline: {
    fontSize: fontSize.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  card: {
    gap: spacing.lg,
    padding: spacing.xl,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  cardTitle: {
    fontSize: fontSize.title,
    fontWeight: fontWeight.extrabold,
    color: colors.textPrimary,
  },
  errorGeneral: {
    fontSize: fontSize.caption,
    color: colors.danger,
    textAlign: 'center',
  },
  empresaBloque: {
    gap: spacing.sm,
  },
  empresaLabel: {
    fontSize: fontSize.label,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  botonCodigo: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    backgroundColor: colors.surfaceMuted,
  },
  botonCodigoPresionado: {
    opacity: 0.8,
  },
  botonCodigoError: {
    borderColor: colors.danger,
  },
  botonCodigoTexto: {
    flex: 1,
    fontSize: fontSize.button,
    fontWeight: fontWeight.bold,
    color: colors.primary,
  },
  empresaElegida: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.success,
    backgroundColor: colors.successSurface,
  },
  empresaIcono: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empresaTextos: {
    flex: 1,
  },
  empresaNombre: {
    fontSize: fontSize.body,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  empresaEstado: {
    fontSize: fontSize.caption,
    color: colors.success,
  },
  cambiar: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  cambiarTexto: {
    fontSize: fontSize.label,
    fontWeight: fontWeight.semibold,
    color: colors.primary,
  },
  errorTexto: {
    fontSize: fontSize.caption,
    color: colors.danger,
  },
  version: {
    fontSize: fontSize.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
