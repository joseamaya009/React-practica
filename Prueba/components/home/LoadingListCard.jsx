import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { SectionCard } from './SectionCard';

export function LoadingListCard({ colors, items, loading, onRefresh }) {
  const styles = createStyles(colors);

  return (
    <SectionCard colors={colors}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Scroll Loading</Text>
        <Pressable style={styles.iconButton} onPress={onRefresh}>
          <Ionicons name="refresh" size={20} color={colors.strong} />
        </Pressable>
      </View>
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
    sectionHeader: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    sectionTitle: {
      color: colors.strong,
      fontSize: 18,
      fontWeight: '800',
    },
  });
