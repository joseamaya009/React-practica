import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { SectionCard } from './SectionCard';

export function StackNavigationCard({ colors }) {
  const styles = createStyles(colors);

  return (
    <SectionCard colors={colors}>
      <Text style={styles.sectionTitle}>Stack Navigation</Text>
      <Text style={styles.helperText}>Abre una vista de detalle y vuelve al Home con el botón atrás.</Text>
      <Link href="/detail" asChild>
        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Ir a detalle</Text>
        </Pressable>
      </Link>
    </SectionCard>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    helperText: {
      color: colors.muted,
      fontSize: 14,
      lineHeight: 20,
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
    sectionTitle: {
      color: colors.strong,
      fontSize: 18,
      fontWeight: '800',
    },
  });
