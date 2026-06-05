import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '@/hooks/use-app-theme';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const { colors, isDark, setDarkMode } = useAppTheme();
  const insets = useSafeAreaInsets();
  const styles = createStyles(colors, insets.top);
  const switchColors = {
    ios_backgroundColor: colors.border,
    thumbColor: colors.card,
    trackColor: {
      false: colors.border,
      true: colors.accent,
    },
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Configuración</Text>
      <Text style={styles.description}>
        Controles simples para mostrar estados interactivos dentro de una pantalla navegable.
      </Text>

      <View style={styles.option}>
        <View style={styles.optionLabel}>
          <Ionicons name="notifications-outline" size={24} color={colors.accent} />
          <Text style={styles.optionText}>Notificaciones</Text>
        </View>
        <View style={styles.switchSlot}>
          <Switch {...switchColors} value={notifications} onValueChange={setNotifications} />
        </View>
      </View>

      <View style={styles.option}>
        <View style={styles.optionLabel}>
          <Ionicons name="moon-outline" size={24} color={colors.accent} />
          <Text style={styles.optionText}>Modo oscuro</Text>
        </View>
        <View style={styles.switchSlot}>
          <Switch {...switchColors} value={isDark} onValueChange={setDarkMode} />
        </View>
      </View>

      <Pressable style={styles.action}>
        <Ionicons name="save-outline" size={20} color="#FFFFFF" />
        <Text style={styles.actionText}>Guardar ajustes</Text>
      </Pressable>
    </View>
  );
}

const createStyles = (colors, topInset) =>
  StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
    flex: 1,
    gap: 14,
    padding: 20,
    paddingTop: topInset + 20,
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
  },
  option: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 72,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  optionLabel: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  optionText: {
    color: colors.strong,
    fontSize: 16,
    fontWeight: '800',
  },
  switchSlot: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 58,
  },
  action: {
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: 8,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 16,
  },
  actionText: {
    color: colors.primaryButtonText,
    fontSize: 15,
    fontWeight: '900',
  },
});
