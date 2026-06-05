import { StyleSheet, View } from 'react-native';

export function SectionCard({ children, colors, style }) {
  const styles = createStyles(colors);

  return <View style={[styles.section, style]}>{children}</View>;
}

const createStyles = (colors) =>
  StyleSheet.create({
    section: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: 1,
      gap: 12,
      padding: 16,
    },
  });
