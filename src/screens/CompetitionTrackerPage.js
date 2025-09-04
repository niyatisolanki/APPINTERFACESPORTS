// src/screens/CompetitionTrackerPage.js

import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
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
    backgroundColor: COLORS.card.default,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.foreground,
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.muted.foreground,
    marginTop: 4,
  },
  
  // Filter tabs
  filterTabs: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.card.default,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterTabActive: {
    backgroundColor: COLORS.primary.default,
    borderColor: COLORS.primary.default,
  },
  filterTabText: {
    fontSize: 14,
    color: COLORS.muted.foreground,
    fontWeight: '600',
  },
  filterTabTextActive: {
    color: COLORS.primary.foreground,
  },

  // Competition cards
  card: {
    backgroundColor: COLORS.card.default,
    borderRadius: BORDER_RADIUS.lg,
    borderColor: COLORS.border,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
    marginHorizontal: 16,
  },
  eventBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: COLORS.accent.default,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  eventBadgeText: {
    color: COLORS.accent.foreground,
    fontSize: 10,
    fontWeight: '700',
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
    color: COLORS.foreground,
    paddingRight: 60, // Space for badge
  },
  eventDescription: {
    color: COLORS.foreground,
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
  eventDetailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  eventDetailColumn: {
    flex: 1,
    marginRight: 12,
  },
  detailLabel: {
    color: COLORS.muted.foreground,
    fontSize: 12,
    marginBottom: 2,
    fontWeight: '600',
  },
  detailValue: {
    fontWeight: '600',
    color: COLORS.foreground,
    fontSize: 14,
  },
  
  // Registration section
  registrationSection: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
    marginTop: 12,
  },
  registrationStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusOpen: {
    backgroundColor: '#22C55E', // green
  },
  statusClosing: {
    backgroundColor: '#F59E0B', // amber
  },
  statusClosed: {
    backgroundColor: '#EF4444', // red
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statusTextOpen: {
    color: '#22C55E',
  },
  statusTextClosing: {
    color: '#F59E0B',
  },
  statusTextClosed: {
    color: '#EF4444',
  },
  
  // Buttons
  registerButton: {
    backgroundColor: COLORS.primary.default,
    paddingVertical: 12,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    marginTop: 8,
  },
  registerButtonDisabled: {
    backgroundColor: COLORS.muted.default,
  },
  registerButtonText: {
    color: COLORS.primary.foreground,
    fontWeight: '700',
    fontSize: 16,
  },
  registerButtonTextDisabled: {
    color: COLORS.muted.foreground,
  },
  viewDetailsButton: {
    borderWidth: 1,
    borderColor: COLORS.primary.default,
    paddingVertical: 12,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    marginTop: 8,
  },
  viewDetailsButtonText: {
    color: COLORS.primary.default,
    fontWeight: '600',
    fontSize: 16,
  },

  // Registration modal
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: 320,
    backgroundColor: COLORS.card.default,
    borderRadius: BORDER_RADIUS.lg,
    padding: 24,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.foreground,
    marginBottom: 12,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 14,
    color: COLORS.muted.foreground,
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 20,
  },
  modalButtonRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  modalButtonPrimary: {
    backgroundColor: COLORS.primary.default,
  },
  modalButtonSecondary: {
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modalButtonPrimaryText: {
    color: COLORS.primary.foreground,
    fontWeight: '600',
  },
  modalButtonSecondaryText: {
    color: COLORS.foreground,
    fontWeight: '600',
  },

  // Statistics section
  statsCard: {
    backgroundColor: COLORS.primary.default,
    borderRadius: BORDER_RADIUS.lg,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  statsTitle: {
    color: COLORS.primary.foreground,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: COLORS.primary.foreground,
    fontSize: 24,
    fontWeight: '700',
  },
  statLabel: {
    color: COLORS.primary.foreground,
    fontSize: 12,
    opacity: 0.8,
    marginTop: 4,
  },
});

export default function CompetitionTrackerPage({ navigation }) {
  const { user } = useUser();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedCompetition, setSelectedCompetition] = useState(null);
  const [registrationModal, setRegistrationModal] = useState(false);

  const handleNavigate = (page) => {
    navigation.navigate(page);
  };

  // Mock user statistics
  const userStats = {
    registered: 3,
    completed: 7,
    medals: 2,
  };

  const competitions = [
    {
      id: '1',
      name: 'Mumbai Basketball Championship 2024',
      description: 'Annual championship open to all age categories. Winners get direct entry to State Championships plus coaching scholarships worth ₹50,000.',
      date: 'March 15-17, 2024',
      regDeadline: 'March 5, 2024',
      venue: 'Shivaji Park Sports Complex',
      entryFee: '₹500',
      sport: 'Basketball',
      level: 'State',
      status: 'open',
      participants: 156,
      maxParticipants: 200,
      prizes: '₹1,00,000 total prize pool',
      organizer: 'Maharashtra Basketball Association',
      contact: '+91 9876543210',
      isRegistered: false,
    },
    {
      id: '2',
      name: 'State Badminton Trials',
      description: 'Important qualifying trials for upcoming national badminton championships. Top 10 players advance to nationals.',
      date: 'March 10, 2024',
      regDeadline: 'March 1, 2024',
      venue: 'Mumbai Sports Complex',
      entryFee: '₹300',
      sport: 'Badminton',
      level: 'State',
      status: 'closing',
      participants: 89,
      maxParticipants: 100,
      prizes: 'National championship qualification',
      organizer: 'Mumbai Badminton Association',
      contact: '+91 9876543211',
      isRegistered: true,
    },
    {
      id: '3',
      name: 'Football Training Camp',
      description: 'Intensive 5-day training camp for regional football teams. Includes coaching from national team players.',
      date: 'March 20-25, 2024',
      regDeadline: 'March 10, 2024',
      venue: 'Pune Football Academy',
      entryFee: '₹700',
      sport: 'Football',
      level: 'Regional',
      status: 'open',
      participants: 45,
      maxParticipants: 60,
      prizes: 'Training certificates',
      organizer: 'All India Football Federation',
      contact: '+91 9876543212',
      isRegistered: false,
    },
    {
      id: '4',
      name: 'District Athletics Meet',
      description: 'Annual district-level athletics competition featuring track and field events for all age groups.',
      date: 'February 28, 2024',
      regDeadline: 'February 20, 2024',
      venue: 'District Sports Stadium',
      entryFee: '₹200',
      sport: 'Athletics',
      level: 'District',
      status: 'closed',
      participants: 120,
      maxParticipants: 120,
      prizes: 'Medals and certificates',
      organizer: 'District Sports Authority',
      contact: '+91 9876543213',
      isRegistered: false,
    },
  ];

  const filteredCompetitions = competitions.filter(comp => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'open') return comp.status === 'open';
    if (activeFilter === 'registered') return comp.isRegistered;
    if (activeFilter === 'completed') return comp.status === 'closed';
    return true;
  });

  const getStatusInfo = (status) => {
    switch (status) {
      case 'open':
        return {
          text: 'Registration Open',
          style: styles.statusOpen,
          textStyle: styles.statusTextOpen,
        };
      case 'closing':
        return {
          text: 'Registration Closing Soon',
          style: styles.statusClosing,
          textStyle: styles.statusTextClosing,
        };
      case 'closed':
        return {
          text: 'Registration Closed',
          style: styles.statusClosed,
          textStyle: styles.statusTextClosed,
        };
      default:
        return {
          text: 'Unknown Status',
          style: styles.statusOpen,
          textStyle: styles.statusTextOpen,
        };
    }
  };

  const handleRegister = (competition) => {
    if (competition.status === 'closed') {
      alert('Registration is closed for this competition.');
      return;
    }
    setSelectedCompetition(competition);
    setRegistrationModal(true);
  };

  const confirmRegistration = () => {
    alert(`Successfully registered for ${selectedCompetition.name}!`);
    setRegistrationModal(false);
    setSelectedCompetition(null);
  };

  const cancelRegistration = () => {
    setRegistrationModal(false);
    setSelectedCompetition(null);
  };

  const viewCompetitionDetails = (competition) => {
    alert(`Viewing details for: ${competition.name}`);
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Competition Tracker</Text>
        <Text style={styles.headerSubtitle}>
          Discover and register for sports competitions
        </Text>
      </View>

      {/* User Statistics */}
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>Your Competition Stats</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userStats.registered}</Text>
            <Text style={styles.statLabel}>Registered</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userStats.completed}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userStats.medals}</Text>
            <Text style={styles.statLabel}>Medals Won</Text>
          </View>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        {[
          { key: 'all', label: 'All' },
          { key: 'open', label: 'Open' },
          { key: 'registered', label: 'Registered' },
          { key: 'completed', label: 'Completed' },
        ].map(filter => (
          <TouchableOpacity
            key={filter.key}
            style={[
              styles.filterTab,
              activeFilter === filter.key && styles.filterTabActive
            ]}
            onPress={() => setActiveFilter(filter.key)}
          >
            <Text style={[
              styles.filterTabText,
              activeFilter === filter.key && styles.filterTabTextActive
            ]}>
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingVertical: 16,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {filteredCompetitions.map((comp) => {
          const statusInfo = getStatusInfo(comp.status);
          
          return (
            <View key={comp.id} style={styles.card}>
              {/* Event Badge */}
              <View style={styles.eventBadge}>
                <Text style={styles.eventBadgeText}>{comp.sport.toUpperCase()}</Text>
              </View>

              <Text style={styles.eventTitle}>{comp.name}</Text>
              <Text style={styles.eventDescription}>{comp.description}</Text>

              {/* Event Details Grid */}
              <View style={styles.eventDetailsGrid}>
                <View style={styles.eventDetailColumn}>
                  <Text style={styles.detailLabel}>Date</Text>
                  <Text style={styles.detailValue}>{comp.date}</Text>
                </View>
                <View style={styles.eventDetailColumn}>
                  <Text style={styles.detailLabel}>Deadline</Text>
                  <Text style={styles.detailValue}>{comp.regDeadline}</Text>
                </View>
              </View>

              <View style={styles.eventDetailsGrid}>
                <View style={styles.eventDetailColumn}>
                  <Text style={styles.detailLabel}>Venue</Text>
                  <Text style={styles.detailValue}>{comp.venue}</Text>
                </View>
                <View style={styles.eventDetailColumn}>
                  <Text style={styles.detailLabel}>Entry Fee</Text>
                  <Text style={styles.detailValue}>{comp.entryFee}</Text>
                </View>
              </View>

              <View style={styles.eventDetailsGrid}>
                <View style={styles.eventDetailColumn}>
                  <Text style={styles.detailLabel}>Level</Text>
                  <Text style={styles.detailValue}>{comp.level}</Text>
                </View>
                <View style={styles.eventDetailColumn}>
                  <Text style={styles.detailLabel}>Participants</Text>
                  <Text style={styles.detailValue}>
                    {comp.participants}/{comp.maxParticipants}
                  </Text>
                </View>
              </View>

              {/* Registration Section */}
              <View style={styles.registrationSection}>
                <View style={styles.registrationStatus}>
                  <View style={[styles.statusIndicator, statusInfo.style]} />
                  <Text style={[styles.statusText, statusInfo.textStyle]}>
                    {statusInfo.text}
                  </Text>
                </View>

                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <TouchableOpacity
                    style={styles.viewDetailsButton}
                    onPress={() => viewCompetitionDetails(comp)}
                  >
                    <Text style={styles.viewDetailsButtonText}>View Details</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.registerButton,
                      (comp.status === 'closed' || comp.isRegistered) && styles.registerButtonDisabled,
                    ]}
                    onPress={() => handleRegister(comp)}
                    disabled={comp.status === 'closed' || comp.isRegistered}
                  >
                    <Text style={[
                      styles.registerButtonText,
                      (comp.status === 'closed' || comp.isRegistered) && styles.registerButtonTextDisabled,
                    ]}>
                      {comp.isRegistered ? 'Registered' : 
                       comp.status === 'closed' ? 'Closed' : 'Register'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        })}

        {filteredCompetitions.length === 0 && (
          <View style={{ alignItems: 'center', padding: 32 }}>
            <Text style={{ color: COLORS.muted.foreground, fontSize: 16 }}>
              No competitions found for this filter.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Registration Confirmation Modal */}
      <Modal
        transparent
        visible={registrationModal}
        animationType="fade"
        onRequestClose={cancelRegistration}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirm Registration</Text>
            <Text style={styles.modalText}>
              Are you sure you want to register for{' '}
              <Text style={{ fontWeight: '600' }}>
                {selectedCompetition?.name}
              </Text>?
              {'\n\n'}
              Entry Fee: {selectedCompetition?.entryFee}
            </Text>
            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonSecondary]}
                onPress={cancelRegistration}
              >
                <Text style={styles.modalButtonSecondaryText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={confirmRegistration}
              >
                <Text style={styles.modalButtonPrimaryText}>Register</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <MobileBottomNav currentPage="Competition" onNavigate={handleNavigate} />
    </SafeAreaView>
  );
}
