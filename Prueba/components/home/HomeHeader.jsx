import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export function HomeHeader({ colors, onOpenDrawer }) {
  const styles = createStyles(colors);

  return (
    <View style={styles.header}>
      <Pressable accessibilityLabel="Abrir menú lateral" onPress={onOpenDrawer} style={styles.iconButton}>
        <Ionicons name="menu" size={24} color={colors.strong} />
      </Pressable>
      <View style={styles.headerText}>
        <Text style={styles.eyebrow}>Taller React Native</Text>
        <Text style={styles.title}>Componentes y navegación móvil</Text>
      </View>
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    header: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 12,
    },
    headerText: {
      flex: 1,
    },
    eyebrow: {
      color: colors.accent,
      fontSize: 13,
      fontWeight: '700',
      textTransform: 'uppercase',
    },
    iconButton: {
      alignItems: 'center',
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: 1,
      height: 44,
      justifyContent: 'center',
      width: 44,
    },
    title: {
      color: colors.strong,
      fontSize: 28,
      fontWeight: '800',
      lineHeight: 34,
    },
  });
