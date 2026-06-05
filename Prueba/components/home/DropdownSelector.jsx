import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { SectionCard } from './SectionCard';

export function DropdownSelector({ colors, onClose, onOpen, onSelect, options, selectedOption, visible }) {
  const styles = createStyles(colors);

  return (
    <>
      <SectionCard colors={colors}>
        <Text style={styles.sectionTitle}>Dropdown Android/iOS</Text>
        <Pressable style={styles.dropdown} onPress={onOpen}>
          <Text style={styles.dropdownText}>{selectedOption}</Text>
          <Ionicons name="chevron-down" size={20} color={colors.strong} />
        </Pressable>
        <Text style={styles.helperText}>Selección actual: {selectedOption}</Text>
      </SectionCard>

      <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
        <Pressable style={styles.modalOverlay} onPress={onClose}>
          <View style={styles.optionBox}>
            {options.map((option) => (
              <Pressable
                key={option}
                style={styles.optionItem}
                onPress={() => {
                  onSelect(option);
                  onClose();
                }}>
                <Text style={styles.optionText}>{option}</Text>
                {selectedOption === option ? <Ionicons name="checkmark" size={20} color={colors.accent} /> : null}
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    dropdown: {
      alignItems: 'center',
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      minHeight: 48,
      paddingHorizontal: 14,
    },
    dropdownText: {
      color: colors.strong,
      fontSize: 16,
      fontWeight: '700',
    },
    helperText: {
      color: colors.muted,
      fontSize: 14,
      lineHeight: 20,
    },
    modalOverlay: {
      alignItems: 'center',
      backgroundColor: 'rgba(23, 32, 42, 0.45)',
      flex: 1,
      justifyContent: 'center',
      padding: 20,
    },
    optionBox: {
      backgroundColor: colors.card,
      borderRadius: 8,
      maxWidth: 420,
      overflow: 'hidden',
      width: '100%',
    },
    optionItem: {
      alignItems: 'center',
      borderBottomColor: colors.border,
      borderBottomWidth: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      minHeight: 52,
      paddingHorizontal: 16,
    },
    optionText: {
      color: colors.strong,
      fontSize: 16,
      fontWeight: '700',
    },
    sectionTitle: {
      color: colors.strong,
      fontSize: 18,
      fontWeight: '800',
    },
  });
