import { StyleSheet, Text, View } from 'react-native';

import { fontSize, fontWeight, spacing } from '@presentation/theme';

export function EstadoLocal() {
  return (
    <View style={styles.etiqueta}>
      <Text accessibilityLabel="Estado: Local" style={styles.texto}>Local</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  etiqueta: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 8,
    backgroundColor: '#FDE68A',
  },
  texto: {
    fontSize: fontSize.tiny,
    fontWeight: fontWeight.bold,
    color: '#594100',
  },
});
