import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SectionCard } from './SectionCard';

export function MessageActions({ colors, message, onChangeMessage }) {
  const styles = createStyles(colors);

  return (
    <SectionCard colors={colors}>
      <Text style={styles.sectionTitle}>Botones con onPress</Text>
      <Text style={styles.message}>{message}</Text>
      <View style={styles.buttonRow}>
        <Pressable style={styles.primaryButton} onPress={() => onChangeMessage('Botón principal activo.')}>
          <Text style={styles.primaryButtonText}>Principal</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => onChangeMessage('Botón secundario activo.')}>
          <Text style={styles.secondaryButtonText}>Secundario</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => onChangeMessage('Mensaje reiniciado.')}>
          <Text style={styles.secondaryButtonText}>Reiniciar</Text>
        </Pressable>
      </View>
    </SectionCard>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    buttonRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
    },
    message: {
      color: colors.text,
      fontSize: 15,
    },
    primaryButton: {
      alignItems: 'center',
      backgroundColor: colors.accent,
      borderRadius: 8,
      justifyContent: 'center',
      minHeight: 44,
      paddingHorizontal: 16,
      paddingVertical: 10,
    },
    primaryButtonText: {
      color: colors.primaryButtonText,
      fontSize: 15,
      fontWeight: '800',
    },
    secondaryButton: {
      alignItems: 'center',
      backgroundColor: colors.accentSoft,
      borderRadius: 8,
      justifyContent: 'center',
      minHeight: 44,
      paddingHorizontal: 16,
      paddingVertical: 10,
    },
    secondaryButtonText: {
      color: colors.secondaryButtonText,
      fontSize: 15,
      fontWeight: '800',
    },
    sectionTitle: {
      color: colors.strong,
      fontSize: 18,
      fontWeight: '800',
    },
  });
