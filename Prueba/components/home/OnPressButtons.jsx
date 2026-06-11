import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SectionCard } from './SectionCard';

const messageActions = [
  { id: 'primary', label: 'Principal', message: 'Botón principal activo.' },
  { id: 'secondary', label: 'Secundario', message: 'Botón secundario activo.' },
  { id: 'reset', label: 'Reiniciar', message: 'Mensaje reiniciado.' },
];

export function OnPressButtons({ activeAction, colors, message, onChangeMessage, onSelectAction }) {
  const styles = createStyles(colors);

  const handlePress = (action) => {
    onSelectAction(action.id);
    onChangeMessage(action.message);
  };

  return (
    <SectionCard colors={colors}>
      <Text style={styles.sectionTitle}>Botones con onPress</Text>
      <Text style={styles.message}>{message}</Text>
      <View style={styles.buttonRow}>
        {messageActions.map((action) => {
          const isActive = activeAction === action.id;

          return (
            <Pressable
              key={action.id}
              style={[styles.actionButton, isActive ? styles.activeButton : styles.inactiveButton]}
              onPress={() => handlePress(action)}>
              <Text style={isActive ? styles.activeButtonText : styles.inactiveButtonText}>{action.label}</Text>
            </Pressable>
          );
        })}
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
    actionButton: {
      alignItems: 'center',
      borderRadius: 8,
      justifyContent: 'center',
      minHeight: 44,
      paddingHorizontal: 16,
      paddingVertical: 10,
    },
    activeButton: {
      backgroundColor: colors.accent,
    },
    inactiveButton: {
      backgroundColor: colors.accentSoft,
    },
    activeButtonText: {
      color: colors.primaryButtonText,
      fontSize: 15,
      fontWeight: '800',
    },
    inactiveButtonText: {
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
