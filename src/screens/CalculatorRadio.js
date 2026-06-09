import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView
} from 'react-native';
import { COLORS, SPACING, SHADOWS } from '../styles/theme';

export default function CalculatorRadio() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [operation, setOperation] = useState(null);
  const [result, setResult] = useState('');
  const [isError, setIsError] = useState(false);

  // Focus states
  const [focusA, setFocusA] = useState(false);
  const [focusB, setFocusB] = useState(false);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  const triggerAnimation = () => {
    fadeAnim.setValue(0);
    slideAnim.setValue(20);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const parseNumbers = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      setResult('Vui lòng nhập đúng số!');
      setIsError(true);
      triggerAnimation();
      return null;
    }

    return { numA, numB };
  };

  const handleCalculate = () => {
    Keyboard.dismiss();
    const values = parseNumbers();
    if (!values) return;

    if (!operation) {
      setResult('Vui lòng chọn một phép toán!');
      setIsError(true);
      triggerAnimation();
      return;
    }

    const { numA, numB } = values;
    let output = '';
    let hasError = false;

    switch (operation) {
      case 'add':
        output = `Tổng: ${numA} + ${numB} = ${numA + numB}`;
        break;
      case 'subtract':
        output = `Hiệu: ${numA} - ${numB} = ${numA - numB}`;
        break;
      case 'multiply':
        output = `Tích: ${numA} × ${numB} = ${numA * numB}`;
        break;
      case 'divide':
        if (numB === 0) {
          output = 'Lỗi: Không thể chia cho 0!';
          hasError = true;
        } else {
          output = `Thương: ${numA} ÷ ${numB} = ${parseFloat((numA / numB).toFixed(4))}`;
        }
        break;
      case 'compare':
        output =
          numA > numB
            ? `So sánh: ${numA} > ${numB} (Số lớn hơn là ${numA})`
            : numA < numB
            ? `So sánh: ${numA} < ${numB} (Số lớn hơn là ${numB})`
            : `So sánh: ${numA} = ${numB} (Hai số bằng nhau)`;
        break;
      default:
        output = 'Phép toán không hợp lệ';
        hasError = true;
    }
    
    setResult(output);
    setIsError(hasError);
    triggerAnimation();
  };

  const operations = [
    { label: 'Cộng (+)', value: 'add' },
    { label: 'Trừ (-)', value: 'subtract' },
    { label: 'Nhân (×)', value: 'multiply' },
    { label: 'Chia (÷)', value: 'divide' },
    { label: 'So sánh (≓)', value: 'compare' },
  ];

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Phép tính & So sánh (Radio Options)</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Số a</Text>
            <TextInput
              style={[
                styles.input,
                focusA && styles.inputFocused
              ]}
              placeholder="Nhập giá trị a"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="numeric"
              value={a}
              onChangeText={setA}
              onFocus={() => setFocusA(true)}
              onBlur={() => setFocusA(false)}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Số b</Text>
            <TextInput
              style={[
                styles.input,
                focusB && styles.inputFocused
              ]}
              placeholder="Nhập giá trị b"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="numeric"
              value={b}
              onChangeText={setB}
              onFocus={() => setFocusB(true)}
              onBlur={() => setFocusB(false)}
            />
          </View>
        </View>

        <Text style={styles.label}>Chọn phép toán:</Text>
        <View style={styles.radioGroup}>
          {operations.map((op) => {
            const isSelected = operation === op.value;
            return (
              <TouchableOpacity
                key={op.value}
                style={[
                  styles.radioItem,
                  isSelected && styles.radioItemActive
                ]}
                onPress={() => setOperation(op.value)}
                activeOpacity={0.7}
              >
                <View style={[
                  styles.radioCircle,
                  isSelected && styles.radioCircleActive
                ]}>
                  {isSelected && <View style={styles.radioDot} />}
                </View>
                <Text style={[
                  styles.radioLabel,
                  isSelected && styles.radioLabelActive
                ]}>
                  {op.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity 
          style={[
            styles.calcButton, 
            !operation && styles.calcButtonDisabled
          ]} 
          onPress={handleCalculate}
          activeOpacity={0.8}
        >
          <Text style={styles.calcButtonText}>Tính toán kết quả</Text>
        </TouchableOpacity>

        {result ? (
          <Animated.View
            style={[
              styles.resultCard,
              isError ? styles.resultError : styles.resultSuccess,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
                marginTop: SPACING.md,
              }
            ]}
          >
            <Text style={[
              styles.resultTitle,
              isError ? { color: COLORS.danger } : { color: COLORS.success }
            ]}>
              {isError ? 'Lỗi / Cảnh báo' : 'Kết quả phép tính'}
            </Text>
            <Text style={styles.resultText}>{result}</Text>
          </Animated.View>
        ) : (
          <View style={[styles.placeholderCard, { marginTop: SPACING.md }]}>
            <Text style={styles.placeholderText}>
              Nhập hai số, chọn phép toán và bấm nút để xem kết quả.
            </Text>
          </View>
        )}
      </ScrollView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.md,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    ...SHADOWS.card,
    marginBottom: SPACING.md,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: SPACING.sm,
  },
  inputLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  input: {
    backgroundColor: COLORS.inputBg,
    borderColor: COLORS.inputBorderInactive,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    color: COLORS.text,
    fontSize: 16,
  },
  inputFocused: {
    borderColor: COLORS.inputBorderActive,
    ...SHADOWS.glow,
  },
  label: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  radioGroup: {
    marginBottom: SPACING.md,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 12,
    padding: SPACING.md - 2,
    marginBottom: SPACING.sm,
    ...SHADOWS.card,
  },
  radioItemActive: {
    borderColor: COLORS.primary,
    backgroundColor: '#1E2540',
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  radioCircleActive: {
    borderColor: COLORS.primary,
  },
  radioDot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  radioLabel: {
    fontSize: 15,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  radioLabelActive: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  calcButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.glow,
    marginTop: SPACING.xs,
  },
  calcButtonDisabled: {
    backgroundColor: COLORS.cardBorder,
    opacity: 0.6,
  },
  calcButtonText: {
    color: COLORS.text,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultCard: {
    borderRadius: 16,
    padding: SPACING.md,
    borderWidth: 1,
    ...SHADOWS.card,
  },
  resultSuccess: {
    backgroundColor: COLORS.successBg,
    borderColor: COLORS.success,
  },
  resultError: {
    backgroundColor: COLORS.dangerBg,
    borderColor: COLORS.danger,
  },
  resultTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  resultText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  placeholderCard: {
    borderRadius: 16,
    padding: SPACING.md,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: COLORS.textMuted,
    textAlign: 'center',
    fontSize: 13,
  },
});
