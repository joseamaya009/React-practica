import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/hooks/use-app-theme';

export default function DetailScreen() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.screen}>
      <View style={styles.iconBox}>
        <Ionicons name="document-text-outline" size={44} color={colors.accent} />
      </View>
      <Text style={styles.title}>Detalle</Text>
      <Text style={styles.description}>
        Esta pantalla demuestra Stack Navigation. Se abre desde Home o desde el drawer y permite
        regresar a la vista principal.
      </Text>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Evidencias cubiertas</Text>
        <Text style={styles.summaryText}>Botones, modal, dropdown, calculadora, scroll loading y navegación.</Text>
      </View>

      <Link href="/" dismissTo asChild>
        <Pressable style={styles.button}>
          <Ionicons name="arrow-back" size={20} color={colors.primaryButtonText} />
          <Text style={styles.buttonText}>Volver al Home</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
  screen: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    gap: 16,
    justifyContent: 'center',
    padding: 20,
  },
  iconBox: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    height: 86,
    justifyContent: 'center',
    width: 86,
  },
  title: {
    color: colors.strong,
    fontSize: 32,
    fontWeight: '900',
  },
  description: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 23,
    maxWidth: 420,
    textAlign: 'center',
  },
  summary: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
    maxWidth: 420,
    padding: 16,
    width: '100%',
  },
  summaryTitle: {
    color: colors.strong,
    fontSize: 16,
    fontWeight: '900',
  },
  summaryText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: 8,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 18,
  },
  buttonText: {
    color: colors.primaryButtonText,
    fontSize: 15,
    fontWeight: '900',
  },
});
