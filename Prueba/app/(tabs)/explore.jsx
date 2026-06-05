import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '@/hooks/use-app-theme';

const concepts = [
  {
    icon: 'radio-button-on-outline',
    title: 'onPress',
    text: 'Permite ejecutar acciones cuando el usuario toca un botón.',
  },
  {
    icon: 'browsers-outline',
    title: 'Modal/Dialog',
    text: 'Muestra información encima de la pantalla actual y se puede cerrar con estado.',
  },
  {
    icon: 'chevron-down-circle-outline',
    title: 'Dropdown',
    text: 'Presenta opciones y guarda el valor seleccionado de forma compatible con Android e iOS.',
  },
  {
    icon: 'calculator-outline',
    title: 'Calculadora',
    text: 'Usa entradas controladas, validación básica y operaciones aritméticas.',
  },
  {
    icon: 'list-outline',
    title: 'ScrollView y FlatList',
    text: 'Permiten mostrar contenido largo y listas con desplazamiento vertical.',
  },
  {
    icon: 'navigate-outline',
    title: 'React Navigation',
    text: 'Expo Router usa navegación basada en archivos sobre React Navigation.',
  },
];

export default function EvidenceScreen() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const styles = createStyles(colors, insets.top);

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Evidencia de conocimiento</Text>
        <Text style={styles.title}>Conceptos implementados</Text>
      </View>

      <View style={styles.grid}>
        {concepts.map((concept) => (
          <View key={concept.title} style={styles.item}>
            <Ionicons name={concept.icon} size={26} color={colors.accent} />
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>{concept.title}</Text>
              <Text style={styles.itemDescription}>{concept.text}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const createStyles = (colors, topInset) =>
  StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
    flex: 1,
    gap: 18,
    padding: 20,
    paddingTop: topInset + 20,
  },
  header: {
    gap: 4,
  },
  eyebrow: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  title: {
    color: colors.strong,
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 34,
  },
  grid: {
    gap: 12,
  },
  item: {
    alignItems: 'flex-start',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    padding: 14,
  },
  itemText: {
    flex: 1,
    gap: 4,
  },
  itemTitle: {
    color: colors.strong,
    fontSize: 16,
    fontWeight: '900',
  },
  itemDescription: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
});
