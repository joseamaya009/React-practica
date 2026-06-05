import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

export function ScrollTopButton({ bottomInset, colors, onPress, visible }) {
  const styles = createStyles(colors, bottomInset);

  if (!visible) {
    return null;
  }

  return (
    <Pressable accessibilityLabel="Volver arriba" onPress={onPress} style={styles.scrollTopButton}>
      <Ionicons name="arrow-up" size={24} color={colors.primaryButtonText} />
    </Pressable>
  );
}

const createStyles = (colors, bottomInset) =>
  StyleSheet.create({
    scrollTopButton: {
      alignItems: 'center',
      backgroundColor: colors.accent,
      borderRadius: 8,
      bottom: bottomInset + 18,
      elevation: 4,
      height: 48,
      justifyContent: 'center',
      position: 'absolute',
      right: 18,
      shadowColor: '#000',
      shadowOffset: { height: 2, width: 0 },
      shadowOpacity: 0.18,
      shadowRadius: 6,
      width: 48,
    },
  });
