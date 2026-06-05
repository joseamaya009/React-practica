import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  FlatList,
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '@/hooks/use-app-theme';

const dropdownOptions = ['React Native', 'Expo', 'React Navigation', 'TypeScript'];
const INITIAL_LIST_COUNT = 8;
const LIST_BATCH_SIZE = 6;
const listItems = Array.from({ length: 32 }, (_, index) => ({
  id: String(index + 1),
  title: `Elemento ${index + 1}`,
  description: 'Scroll Loading con FlatList',
}));

export default function HomeScreen() {
  const [message, setMessage] = useState('Presiona un botón para cambiar este mensaje.');
  const [modalVisible, setModalVisible] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState(dropdownOptions[0]);
  const [firstValue, setFirstValue] = useState('');
  const [secondValue, setSecondValue] = useState('');
  const [result, setResult] = useState('Resultado pendiente');
  const [loading, setLoading] = useState(false);
  const [visibleListCount, setVisibleListCount] = useState(INITIAL_LIST_COUNT);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const drawerProgress = useRef(new Animated.Value(0)).current;
  const loadingMoreRef = useRef(false);
  const scrollRef = useRef(null);
  const { colors } = useAppTheme();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const drawerWidth = Math.min(300, width * 0.82);
  const styles = useMemo(
    () => createStyles(colors, insets.top, insets.bottom, drawerWidth),
    [colors, drawerWidth, insets.bottom, insets.top]
  );
  const drawerTranslateX = useMemo(
    () =>
      drawerProgress.interpolate({
        inputRange: [0, 1],
        outputRange: [-drawerWidth, 0],
      }),
    [drawerProgress, drawerWidth]
  );

  const numericValues = useMemo(() => {
    const a = Number(firstValue.replace(',', '.'));
    const b = Number(secondValue.replace(',', '.'));
    return { a, b, valid: Number.isFinite(a) && Number.isFinite(b) };
  }, [firstValue, secondValue]);
  const visibleListItems = useMemo(() => listItems.slice(0, visibleListCount), [visibleListCount]);

  const calculate = (operation) => {
    Keyboard.dismiss();

    if (!firstValue || !secondValue || !numericValues.valid) {
      setResult('Ingresa dos números válidos.');
      return;
    }

    if (operation === 'divide' && numericValues.b === 0) {
      setResult('No se puede dividir entre cero.');
      return;
    }

    const operations = {
      sum: numericValues.a + numericValues.b,
      subtract: numericValues.a - numericValues.b,
      multiply: numericValues.a * numericValues.b,
      divide: numericValues.a / numericValues.b,
    };

    setResult(`Resultado: ${operations[operation]}`);
  };

  const loadMoreItems = () => {
    if (loadingMoreRef.current || visibleListCount >= listItems.length) {
      return;
    }

    loadingMoreRef.current = true;
    setLoading(true);

    setTimeout(() => {
      setVisibleListCount((current) => Math.min(current + LIST_BATCH_SIZE, listItems.length));
      setLoading(false);
      loadingMoreRef.current = false;
    }, 900);
  };

  const showLoading = () => {
    loadMoreItems();
  };

  const openDrawer = () => {
    setDrawerVisible(true);
    Animated.timing(drawerProgress, {
      duration: 220,
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(drawerProgress, {
      duration: 180,
      toValue: 0,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setDrawerVisible(false);
      }
    });
  };

  const scrollToTop = () => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  const handleScroll = ({ nativeEvent }) => {
    const shouldShow = nativeEvent.contentOffset.y > 160;
    const reachedBottom =
      nativeEvent.layoutMeasurement.height + nativeEvent.contentOffset.y >= nativeEvent.contentSize.height - 80;

    setShowScrollTop((current) => (current === shouldShow ? current : shouldShow));

    if (reachedBottom) {
      loadMoreItems();
    }
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.content}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        onScroll={handleScroll}
        scrollEventThrottle={16}>
        <View style={styles.header}>
          <Pressable
            accessibilityLabel="Abrir menú lateral"
            onPress={openDrawer}
            style={styles.iconButton}>
            <Ionicons name="menu" size={24} color={colors.strong} />
          </Pressable>
          <View style={styles.headerText}>
            <Text style={styles.eyebrow}>Taller React Native</Text>
            <Text style={styles.title}>Componentes y navegación móvil</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Botones con onPress</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.buttonRow}>
            <Pressable style={styles.primaryButton} onPress={() => setMessage('Botón principal activo.')}>
              <Text style={styles.primaryButtonText}>Principal</Text>
            </Pressable>
            <Pressable style={styles.secondaryButton} onPress={() => setMessage('Botón secundario activo.')}>
              <Text style={styles.secondaryButtonText}>Secundario</Text>
            </Pressable>
            <Pressable style={styles.secondaryButton} onPress={() => setMessage('Mensaje reiniciado.')}>
              <Text style={styles.secondaryButtonText}>Reiniciar</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Diálogo o Modal</Text>
          <Pressable style={styles.primaryButton} onPress={() => setModalVisible(true)}>
            <Text style={styles.primaryButtonText}>Abrir modal</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dropdown Android/iOS</Text>
          <Pressable style={styles.dropdown} onPress={() => setDropdownVisible(true)}>
            <Text style={styles.dropdownText}>{selectedOption}</Text>
            <Ionicons name="chevron-down" size={20} color={colors.strong} />
          </Pressable>
          <Text style={styles.helperText}>Selección actual: {selectedOption}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Calculadora básica</Text>
          <View style={styles.inputRow}>
            <TextInput
              cursorColor={colors.accent}
              keyboardType="numeric"
              onChangeText={setFirstValue}
              onSubmitEditing={Keyboard.dismiss}
              placeholderTextColor={colors.muted}
              placeholder="Número 1"
              returnKeyType="done"
              selectionColor={colors.accent}
              style={styles.input}
              value={firstValue}
            />
            <TextInput
              cursorColor={colors.accent}
              keyboardType="numeric"
              onChangeText={setSecondValue}
              onSubmitEditing={Keyboard.dismiss}
              placeholderTextColor={colors.muted}
              placeholder="Número 2"
              returnKeyType="done"
              selectionColor={colors.accent}
              style={styles.input}
              value={secondValue}
            />
          </View>
          <View style={styles.operationGrid}>
            <Pressable style={styles.operationButton} onPress={() => calculate('sum')}>
              <Text style={styles.operationText}>+</Text>
            </Pressable>
            <Pressable style={styles.operationButton} onPress={() => calculate('subtract')}>
              <Text style={styles.operationText}>-</Text>
            </Pressable>
            <Pressable style={styles.operationButton} onPress={() => calculate('multiply')}>
              <Text style={styles.operationText}>x</Text>
            </Pressable>
            <Pressable style={styles.operationButton} onPress={() => calculate('divide')}>
              <Text style={styles.operationText}>/</Text>
            </Pressable>
          </View>
          <Text style={styles.result}>{result}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Stack Navigation</Text>
          <Text style={styles.helperText}>Abre una vista de detalle y vuelve al Home con el botón atrás.</Text>
          <Link href="/detail" asChild>
            <Pressable style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Ir a detalle</Text>
            </Pressable>
          </Link>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Scroll Loading</Text>
            <Pressable style={styles.iconButton} onPress={showLoading}>
              <Ionicons name="refresh" size={20} color={colors.strong} />
            </Pressable>
          </View>
          <FlatList
            data={visibleListItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.listItem}>
                <Text style={styles.listTitle}>{item.title}</Text>
                <Text style={styles.listDescription}>{item.description}</Text>
              </View>
            )}
            scrollEnabled={false}
          />
          {loading ? (
            <View style={styles.loadingFooter}>
              <ActivityIndicator color={colors.accent} size="small" />
              <Text style={styles.loadingText}>Cargando mas elementos...</Text>
            </View>
          ) : null}
          {!loading && visibleListCount >= listItems.length ? (
            <Text style={styles.endText}>Todos los elementos cargados.</Text>
          ) : null}
        </View>
      </ScrollView>

      {showScrollTop ? (
        <Pressable accessibilityLabel="Volver arriba" onPress={scrollToTop} style={styles.scrollTopButton}>
          <Ionicons name="arrow-up" size={24} color={colors.primaryButtonText} />
        </Pressable>
      ) : null}

      <Modal animationType="fade" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Mensaje informativo</Text>
            <Text style={styles.modalText}>
              Este modal evidencia apertura y cierre mediante botones en React Native.
            </Text>
            <Pressable style={styles.primaryButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.primaryButtonText}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        navigationBarTranslucent
        presentationStyle="overFullScreen"
        statusBarTranslucent
        transparent
        visible={dropdownVisible}
        onRequestClose={() => setDropdownVisible(false)}>
        <View style={styles.modalOverlay}>
          <Pressable style={styles.modalBackdrop} onPress={() => setDropdownVisible(false)} />
          <View style={styles.optionBox}>
            {dropdownOptions.map((option, index) => (
              <Pressable
                key={option}
                style={[styles.optionItem, index === dropdownOptions.length - 1 && styles.optionItemLast]}
                onPress={() => {
                  setSelectedOption(option);
                  setDropdownVisible(false);
                }}>
                <Text style={styles.optionText}>{option}</Text>
                {selectedOption === option ? <Ionicons name="checkmark" size={20} color={colors.accent} /> : null}
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>

      <Modal
        animationType="none"
        navigationBarTranslucent
        presentationStyle="overFullScreen"
        transparent
        visible={drawerVisible}
        onRequestClose={closeDrawer}>
        <View style={styles.drawerOverlay}>
          <Pressable style={styles.drawerBackdrop} onPress={closeDrawer} />
          <Animated.View style={[styles.drawer, { transform: [{ translateX: drawerTranslateX }] }]}>
            <View style={styles.drawerHeader}>
              <Text style={styles.drawerTitle}>Drawer Layout</Text>
              <Pressable accessibilityLabel="Cerrar menú lateral" onPress={closeDrawer} style={styles.drawerCloseButton}>
                <Ionicons name="chevron-back" size={24} color={colors.strong} />
              </Pressable>
            </View>
            <Link href="/" asChild>
              <Pressable style={styles.drawerItem} onPress={closeDrawer}>
                <Ionicons name="home-outline" size={20} color={colors.strong} />
                <Text style={styles.drawerText}>Home</Text>
              </Pressable>
            </Link>
            <Link href="/profile" asChild>
              <Pressable style={styles.drawerItem} onPress={closeDrawer}>
                <Ionicons name="person-outline" size={20} color={colors.strong} />
                <Text style={styles.drawerText}>Perfil</Text>
              </Pressable>
            </Link>
            <Link href="/settings" asChild>
              <Pressable style={styles.drawerItem} onPress={closeDrawer}>
                <Ionicons name="settings-outline" size={20} color={colors.strong} />
                <Text style={styles.drawerText}>Configuración</Text>
              </Pressable>
            </Link>
            <Link href="/detail" asChild>
              <Pressable style={styles.drawerItem} onPress={closeDrawer}>
                <Ionicons name="document-text-outline" size={20} color={colors.strong} />
                <Text style={styles.drawerText}>Detalle</Text>
              </Pressable>
            </Link>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const createStyles = (colors, topInset, bottomInset, drawerWidth) =>
  StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: topInset,
  },
  content: {
    gap: 16,
    padding: 20,
    paddingTop: 16,
    paddingBottom: 36,
  },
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
  title: {
    color: colors.strong,
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
  },
  section: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: 12,
    padding: 16,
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
  message: {
    color: colors.text,
    fontSize: 15,
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: 8,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  primaryButtonText: {
    color: colors.primaryButtonText,
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: colors.accentSoft,
    borderRadius: 8,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  secondaryButtonText: {
    color: colors.secondaryButtonText,
    fontSize: 15,
    fontWeight: '800',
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
  inputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    backgroundColor: colors.field,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.strong,
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    minHeight: 48,
    paddingHorizontal: 12,
  },
  operationGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  operationButton: {
    alignItems: 'center',
    backgroundColor: colors.strong,
    borderRadius: 8,
    flex: 1,
    height: 44,
    justifyContent: 'center',
  },
  operationText: {
    color: colors.background,
    fontSize: 20,
    fontWeight: '900',
  },
  result: {
    color: colors.strong,
    fontSize: 16,
    fontWeight: '800',
  },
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
  loader: {
    paddingVertical: 10,
  },
  loadingFooter: {
    alignItems: 'center',
    gap: 10,
    paddingBottom: 8,
    paddingTop: 18,
  },
  loadingText: {
    color: colors.muted,
    fontSize: 14,
    textAlign: 'center',
  },
  endText: {
    color: colors.muted,
    fontSize: 13,
    paddingTop: 8,
    textAlign: 'center',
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
  listDescription: {
    color: colors.muted,
    fontSize: 13,
  },
  modalOverlay: {
    alignItems: 'center',
    backgroundColor: 'rgba(23, 32, 42, 0.45)',
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  modalBox: {
    backgroundColor: colors.card,
    borderRadius: 8,
    gap: 14,
    maxWidth: 420,
    padding: 20,
    width: '100%',
  },
  modalTitle: {
    color: colors.strong,
    fontSize: 20,
    fontWeight: '900',
  },
  modalText: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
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
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  drawerOverlay: {
    backgroundColor: 'rgba(23, 32, 42, 0.38)',
    flex: 1,
  },
  drawerBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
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
  drawerHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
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
  drawerTitle: {
    color: colors.strong,
    fontSize: 22,
    fontWeight: '900',
  },
  drawerItem: {
    alignItems: 'center',
    borderRadius: 8,
    flexDirection: 'row',
    gap: 12,
    minHeight: 48,
    paddingHorizontal: 10,
  },
  drawerText: {
    color: colors.strong,
    fontSize: 16,
    fontWeight: '800',
  },
});
