import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, SHADOWS } from '../styles/theme';

export default function TabSelector({ activeTab, setActiveTab }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.tab,
          activeTab === 'button' && styles.activeTab
        ]}
        onPress={() => setActiveTab('button')}
        activeOpacity={0.75}
      >
        <Text
          style={[
            styles.tabText,
            activeTab === 'button' && styles.activeTabText
          ]}
        >
          Dạng Button (BT 1)
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.tab,
          activeTab === 'radio' && styles.activeTab
        ]}
        onPress={() => setActiveTab('radio')}
        activeOpacity={0.75}
      >
        <Text
          style={[
            styles.tabText,
            activeTab === 'radio' && styles.activeTabText
          ]}
        >
          Dạng Radio (BT 2)
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.inputBg,
    borderRadius: 30,
    padding: 6,
    marginHorizontal: SPACING.lg,
    marginVertical: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 24,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
    ...SHADOWS.glow,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  activeTabText: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
});
