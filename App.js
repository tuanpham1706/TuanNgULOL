import React, { useState } from 'react';
import { StyleSheet, View, Text, SafeAreaView, Platform, StatusBar as RNStatusBar } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { COLORS, SPACING } from './src/styles/theme';
import TabSelector from './src/components/TabSelector';
import CalculatorButtons from './src/screens/CalculatorButtons';
import CalculatorRadio from './src/screens/CalculatorRadio';

export default function App() {
  const [activeTab, setActiveTab] = useState('button'); // 'button' or 'radio'

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" backgroundColor={COLORS.background} />
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Premium Calculator</Text>
          <Text style={styles.headerSubtitle}>React Native Mobile Application</Text>
        </View>

        {/* Custom Tab Segment Switcher */}
        <TabSelector activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Screen Content */}
        <View style={styles.content}>
          {activeTab === 'button' ? (
            <CalculatorButtons />
          ) : (
            <CalculatorRadio />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  content: {
    flex: 1,
    marginTop: SPACING.sm,
  },
});
