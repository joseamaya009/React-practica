import { Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { SectionCard } from './SectionCard';

export function CalculatorCard({
  colors,
  firstValue,
  onCalculate,
  onFirstValueChange,
  onSecondValueChange,
  result,
  secondValue,
}) {
  const styles = createStyles(colors);

  return (
    <SectionCard colors={colors}>
      <Text style={styles.sectionTitle}>Calculadora básica</Text>
      <View style={styles.inputRow}>
        <TextInput
          cursorColor={colors.accent}
          keyboardType="numeric"
          onChangeText={onFirstValueChange}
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
          onChangeText={onSecondValueChange}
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
        <Pressable style={styles.operationButton} onPress={() => onCalculate('sum')}>
          <Text style={styles.operationText}>+</Text>
        </Pressable>
        <Pressable style={styles.operationButton} onPress={() => onCalculate('subtract')}>
          <Text style={styles.operationText}>-</Text>
        </Pressable>
        <Pressable style={styles.operationButton} onPress={() => onCalculate('multiply')}>
          <Text style={styles.operationText}>x</Text>
        </Pressable>
        <Pressable style={styles.operationButton} onPress={() => onCalculate('divide')}>
          <Text style={styles.operationText}>/</Text>
        </Pressable>
      </View>
      <Text style={styles.result}>{result}</Text>
    </SectionCard>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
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
    inputRow: {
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
    operationGrid: {
      flexDirection: 'row',
      gap: 10,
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
    sectionTitle: {
      color: colors.strong,
      fontSize: 18,
      fontWeight: '800',
    },
  });
