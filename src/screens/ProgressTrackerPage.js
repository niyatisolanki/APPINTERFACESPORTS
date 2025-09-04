// src/screens/ProgressTrackerPage.js

import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useUser } from '../context/UserContext';
import { COLORS, BORDER_RADIUS, commonStyles } from '../constants';
import MobileBottomNav from '../components/MobileBottomNav';

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.foreground,
  },
  card: {
    backgroundColor: COLORS.card.default,
    borderRadius: BORDER_RADIUS.lg,
    padding: 16,
    marginBottom: 16,
    borderColor: COLORS.border,
    borderWidth: 1,
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 18,
    color: COLORS.foreground,
    marginBottom: 12,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statLabel: {
    color: COLORS.muted.foreground,
    fontSize: 14,
  },
  statValue: {
    fontWeight: '700',
    color: COLORS.primary.default,
    fontSize: 16,
  },
  chartPlaceholder: {
    height: 180,
    backgroundColor: COLORS.muted.default,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartText: {
    color: COLORS.muted.foreground,
    fontSize: 14,
  },
  button: {
    backgroundColor: COLORS.primary.default,
    paddingVertical: 12,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    color: COLORS.primary.foreground,
    fontWeight: '600',
    fontSize: 16,
  },
});

export default function ProgressTrackerPage({ navigation }) {
  const { user } = useUser();

  const trainingStats = {
    totalHours: 150,
    weeklyHours: 8,
    avgReactionTime: '14ms',
    accuracyPercent: 91,
  };

  const handleNavigate = (page) => {
    navigation.navigate(page);
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScrollView
        contentContainerStyle={[
          commonStyles.scrollContainer,
          { marginBottom: 80 },
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Progress Tracker</Text>
        </View>

        {/* Training Summary */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Training Summary</Text>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Total Training Hours</Text>
            <Text style={styles.statValue}>
              {trainingStats.totalHours} hrs
            </Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Weekly Training Hours</Text>
            <Text style={styles.statValue}>
              {trainingStats.weeklyHours} hrs
            </Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Average Reaction Time</Text>
            <Text style={styles.statValue}>
              {trainingStats.avgReactionTime}
            </Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Shooting Accuracy</Text>
            <Text style={styles.statValue}>
              {trainingStats.accuracyPercent}%
            </Text>
          </View>
        </View>

        {/* Performance Trend Chart */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Performance Trend</Text>
          <View style={styles.chartPlaceholder}>
            <Text style={styles.chartText}>(Chart placeholder)</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Competition')}
        >
          <Text style={styles.buttonText}>View Competitions</Text>
        </TouchableOpacity>
      </ScrollView>

      <MobileBottomNav
        currentPage="Progress"
        onNavigate={handleNavigate}
      />
    </SafeAreaView>
  );
}

