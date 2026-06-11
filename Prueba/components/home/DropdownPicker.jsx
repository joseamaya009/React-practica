import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { Animated, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { SectionCard } from './SectionCard';

const DROPDOWN_HIDDEN_OFFSET = 320;

export function DropdownPicker({ colors, onClose, onOpen, onSelect, options, selectedOption, visible }) {
  const [renderModal, setRenderModal] = useState(visible);
  const dropdownProgress = useRef(new Animated.Value(0)).current;
  const styles = createStyles(colors);
  const overlayOpacity = dropdownProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });
  const dropdownTranslateY = dropdownProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [DROPDOWN_HIDDEN_OFFSET, 0],
  });

  useEffect(() => {
    if (visible) {
      setRenderModal(true);
      Animated.timing(dropdownProgress, {
        duration: 220,
        toValue: 1,
        useNativeDriver: true,
      }).start();
      return;
    }

    Animated.timing(dropdownProgress, {
      duration: 170,
      toValue: 0,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setRenderModal(false);
      }
    });
  }, [dropdownProgress, visible]);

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

      <Modal
        animationType="none"
        navigationBarTranslucent
        presentationStyle="overFullScreen"
        statusBarTranslucent
        transparent
        visible={renderModal}
        onRequestClose={onClose}>
        <View style={styles.modalOverlay}>
          <Pressable style={styles.modalBackdrop} onPress={onClose} />
          <Animated.View
            style={[
              styles.optionBox,
              {
                opacity: overlayOpacity,
                transform: [{ translateY: dropdownTranslateY }],
              },
            ]}>
            {options.map((option, index) => (
              <Pressable
                key={option}
                style={[styles.optionItem, index === options.length - 1 && styles.optionItemLast]}
                onPress={() => {
                  onSelect(option);
                  onClose();
                }}>
                <Text style={styles.optionText}>{option}</Text>
                {selectedOption === option ? <Ionicons name="checkmark" size={20} color={colors.accent} /> : null}
              </Pressable>
            ))}
          </Animated.View>
        </View>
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
    modalBackdrop: {
      bottom: 0,
      left: 0,
      position: 'absolute',
      right: 0,
      top: 0,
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
    optionItemLast: {
      borderBottomWidth: 0,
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
