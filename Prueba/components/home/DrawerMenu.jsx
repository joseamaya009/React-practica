import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Animated, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

const drawerItems = [
  { href: '/', icon: 'home-outline', label: 'Home' },
  { href: '/profile', icon: 'person-outline', label: 'Perfil' },
  { href: '/settings', icon: 'settings-outline', label: 'Configuración' },
  { href: '/detail', icon: 'document-text-outline', label: 'Detalle' },
];

export function DrawerMenu({ colors, drawerWidth, onClose, topInset, bottomInset, translateX, visible }) {
  const styles = createStyles(colors, drawerWidth, topInset, bottomInset);

  return (
    <Modal
      animationType="none"
      navigationBarTranslucent
      presentationStyle="overFullScreen"
      transparent
      visible={visible}
      onRequestClose={onClose}>
      <View style={styles.drawerOverlay}>
        <Pressable style={styles.drawerBackdrop} onPress={onClose} />
        <Animated.View style={[styles.drawer, { transform: [{ translateX }] }]}>
          <View style={styles.drawerHeader}>
            <Text style={styles.drawerTitle}>Drawer Layout</Text>
            <Pressable accessibilityLabel="Cerrar menú lateral" onPress={onClose} style={styles.drawerCloseButton}>
              <Ionicons name="chevron-back" size={24} color={colors.strong} />
            </Pressable>
          </View>

          {drawerItems.map((item) => (
            <Link key={item.href} href={item.href} asChild>
              <Pressable style={styles.drawerItem} onPress={onClose}>
                <Ionicons name={item.icon} size={20} color={colors.strong} />
                <Text style={styles.drawerText}>{item.label}</Text>
              </Pressable>
            </Link>
          ))}
        </Animated.View>
      </View>
    </Modal>
  );
}

const createStyles = (colors, drawerWidth, topInset, bottomInset) =>
  StyleSheet.create({
    drawer: {
      backgroundColor: colors.card,
      bottom: 0,
      gap: 8,
      left: 0,
      padding: 20,
      paddingBottom: bottomInset + 20,
      paddingTop: topInset + 20,
      position: 'absolute',
      top: 0,
      width: drawerWidth,
    },
    drawerBackdrop: {
      ...StyleSheet.absoluteFillObject,
    },
    drawerCloseButton: {
      alignItems: 'center',
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: 1,
      height: 40,
      justifyContent: 'center',
      width: 40,
    },
    drawerHeader: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 12,
    },
    drawerItem: {
      alignItems: 'center',
      borderRadius: 8,
      flexDirection: 'row',
      gap: 12,
      minHeight: 48,
      paddingHorizontal: 10,
    },
    drawerOverlay: {
      backgroundColor: 'rgba(23, 32, 42, 0.38)',
      flex: 1,
    },
    drawerText: {
      color: colors.strong,
      fontSize: 16,
      fontWeight: '800',
    },
    drawerTitle: {
      color: colors.strong,
      fontSize: 22,
      fontWeight: '900',
    },
  });
