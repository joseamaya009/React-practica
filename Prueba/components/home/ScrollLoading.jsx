import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

import { SectionCard } from './SectionCard';

export function ScrollLoading({ colors, items, loading }) {
  const styles = createStyles(colors);

  return (
    <SectionCard colors={colors}>
      <Text style={styles.sectionTitle}>Scroll Loading</Text>
      {loading ? <ActivityIndicator color={colors.accent} size="large" style={styles.loader} /> : null}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.listTitle}>{item.title}</Text>
            <Text style={styles.listDescription}>{item.description}</Text>
          </View>
        )}
        scrollEnabled={false}
      />
    </SectionCard>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    listDescription: {
      color: colors.muted,
      fontSize: 13,
    },
    listItem: {
      backgroundColor: colors.field,
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: 1,
      gap: 4,
      marginBottom: 8,
      padding: 12,
    },
    listTitle: {
      color: colors.strong,
      fontSize: 15,
      fontWeight: '800',
    },
    loader: {
      paddingVertical: 10,
    },
    sectionTitle: {
      color: colors.strong,
      fontSize: 18,
      fontWeight: '800',
    },
  });
