import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { SectionCard } from './SectionCard';

export function ModalDialog({ colors, onClose, onOpen, visible }) {
  const styles = createStyles(colors);

  return (
    <>
      <SectionCard colors={colors}>
        <Text style={styles.sectionTitle}>Diálogo o Modal</Text>
        <Pressable style={styles.primaryButton} onPress={onOpen}>
          <Text style={styles.primaryButtonText}>Abrir modal</Text>
        </Pressable>
      </SectionCard>

      <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Mensaje informativo</Text>
            <Text style={styles.modalText}>
              Este modal evidencia apertura y cierre mediante botones en React Native.
            </Text>
            <Pressable style={styles.primaryButton} onPress={onClose}>
              <Text style={styles.primaryButtonText}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    modalBox: {
      backgroundColor: colors.card,
      borderRadius: 8,
      gap: 14,
      maxWidth: 420,
      padding: 20,
      width: '100%',
    },
    modalOverlay: {
      alignItems: 'center',
      backgroundColor: 'rgba(23, 32, 42, 0.45)',
      flex: 1,
      justifyContent: 'center',
      padding: 20,
    },
    modalText: {
      color: colors.text,
      fontSize: 15,
      lineHeight: 22,
    },
    modalTitle: {
      color: colors.strong,
      fontSize: 20,
      fontWeight: '900',
    },
    primaryButton: {
      alignItems: 'center',
      backgroundColor: colors.accent,
      borderRadius: 8,
      justifyContent: 'center',
      minHeight: 44,
      paddingHorizontal: 16,
      paddingVertical: 10,
    },
    primaryButtonText: {
      color: colors.primaryButtonText,
      fontSize: 15,
      fontWeight: '800',
    },
    sectionTitle: {
      color: colors.strong,
      fontSize: 18,
      fontWeight: '800',
    },
  });
