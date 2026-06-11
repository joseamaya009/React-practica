import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '@/hooks/use-app-theme';

export default function ProfileScreen() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const styles = createStyles(colors, insets.top);

  return (
    <View style={styles.screen}>
      <View style={styles.avatar}>
        <Ionicons name="person" size={48} color={colors.primaryButtonText} />
      </View>
      <Text style={styles.title}>José David Amaya Mosquera</Text>
      <Text style={styles.description}>
        Pantalla incluida para evidenciar navegación inferior y acceso desde el drawer.
      </Text>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Proyecto</Text>
        <Text style={styles.value}>Taller navegación móvil</Text>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.label}>Tecnologías usadas</Text>
        <Text style={styles.value}>Expo + React Native</Text>
      </View>
    </View>
  );
}

const createStyles = (colors, topInset) =>
  StyleSheet.create({
  screen: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    gap: 14,
    padding: 20,
    paddingTop: topInset + 28,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: 8,
    height: 92,
    justifyContent: 'center',
    width: 92,
  },
  title: {
    color: colors.strong,
    fontSize: 30,
    fontWeight: '900',
  },
  description: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 340,
    textAlign: 'center',
  },
  infoBox: {
    alignSelf: 'stretch',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: 4,
    padding: 16,
  },
  label: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  value: {
    color: colors.strong,
    fontSize: 16,
    fontWeight: '800',
  },
});
