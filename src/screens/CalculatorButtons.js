import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Keyboard,
  TouchableWithoutFeedback
} from 'react-native';
import { COLORS, SPACING, SHADOWS } from '../styles/theme';

export default function CalculatorButtons() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState('');
  const [isError, setIsError] = useState(false);
  
  // Focus states for input styling
  const [focusA, setFocusA] = useState(false);
  const [focusB, setFocusB] = useState(false);

  // Animated values for result fade-in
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

  const handleOperation = (op) => {
    Keyboard.dismiss();
    const values = parseNumbers();
    if (!values) return;

    const { numA, numB } = values;
    let output = '';
    let hasError = false;

    switch (op) {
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

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Phép tính & So sánh (Buttons)</Text>
          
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

        <Text style={styles.sectionTitle}>Chọn phép toán để tính:</Text>

        <View style={styles.grid}>
          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: COLORS.primary }]}
              onPress={() => handleOperation('add')}
              activeOpacity={0.8}
            >
              <Text style={styles.btnText}>Cộng (+)</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: COLORS.primary }]}
              onPress={() => handleOperation('subtract')}
              activeOpacity={0.8}
            >
              <Text style={styles.btnText}>Trừ (-)</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: COLORS.primary }]}
              onPress={() => handleOperation('multiply')}
              activeOpacity={0.8}
            >
              <Text style={styles.btnText}>Nhân (×)</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btn, { backgroundColor: COLORS.primary }]}
              onPress={() => handleOperation('divide')}
              activeOpacity={0.8}
            >
              <Text style={styles.btnText}>Chia (÷)</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.fullBtn, { backgroundColor: COLORS.primaryLight }]}
            onPress={() => handleOperation('compare')}
            activeOpacity={0.8}
          >
            <Text style={styles.btnText}>So sánh (≓)</Text>
          </TouchableOpacity>
        </View>

        {result ? (
          <Animated.View
            style={[
              styles.resultCard,
              isError ? styles.resultError : styles.resultSuccess,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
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
          <View style={styles.placeholderCard}>
            <Text style={styles.placeholderText}>Nhập số và chọn phép tính phía trên để xem kết quả.</Text>
          </View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.md,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    ...SHADOWS.card,
    marginBottom: SPACING.lg,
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
  sectionTitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  grid: {
    marginBottom: SPACING.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  btn: {
    flex: 0.48,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.card,
  },
  fullBtn: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    ...SHADOWS.card,
  },
  btnText: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: 15,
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
