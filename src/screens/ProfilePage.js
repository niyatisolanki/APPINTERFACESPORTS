// src/screens/ProfilePage.js

import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { useUser } from '../context/UserContext';
import { COLORS, BORDER_RADIUS, commonStyles } from '../constants';
import MobileBottomNav from '../components/MobileBottomNav';

const styles = StyleSheet.create({
  header: { marginBottom: 24, paddingHorizontal: 16 },
  headerTitle: { fontSize: 28, fontWeight: '700', color: COLORS.foreground },
  profilePicContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 24 },
  profilePic: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: COLORS.primary.default,
    marginBottom: 12,
  },
  btnEditPic: {
    alignSelf: 'center',
    backgroundColor: COLORS.primary.default,
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: 24,
  },
  btnEditPicText: { color: COLORS.primary.foreground, fontWeight: '600' },
  inputGroup: { marginBottom: 16, paddingHorizontal: 16 },
  label: { marginBottom: 8, fontWeight: '600', color: COLORS.foreground },
  input: {
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: COLORS.card.default,
    color: COLORS.foreground,
    fontSize: 16,
  },
  bioInput: { minHeight: 100, textAlignVertical: 'top' },
  activityLogTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    color: COLORS.foreground,
    paddingHorizontal: 16,
  },
  activityItem: {
    backgroundColor: COLORS.card.default,
    padding: 12,
    marginBottom: 12,
    borderRadius: BORDER_RADIUS.md,
    borderColor: COLORS.border,
    borderWidth: 1,
    paddingHorizontal: 16,
  },
  activityText: { color: COLORS.foreground, fontSize: 14 },
});

export default function ProfilePage({ navigation }) {
  const { user, updateProfile, logout } = useUser();

  const [name, setName] = useState(user.profile.name);
  const [email, setEmail] = useState(user.profile.email);
  const [bio, setBio] = useState(user.profile.bio);
  const [location, setLocation] = useState(user.profile.location);

  const activities = [
    'Completed 5km run in 20 minutes.',
    'Scored 30 points in the last basketball game.',
    'Attended coaching session on dribbling techniques.',
    'Won Gold medal at State Basketball Championship.',
  ];

  const handleSaveProfile = () => {
    updateProfile({ name, email, bio, location });
    alert('Profile updated successfully!');
  };

  const handleLogout = () => {
    logout();
    navigation.replace('LoginRegistration');
  };

  const handleNavigate = (page) => {
    navigation.navigate(page);
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScrollView contentContainerStyle={[commonStyles.scrollContainer, { marginBottom: 80 }]}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Profile</Text>
        </View>

        <View style={styles.profilePicContainer}>
          <Image
            source={{ uri: user.profile.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d8b' }}
            style={styles.profilePic}
          />
        </View>
        <TouchableOpacity style={styles.btnEditPic} onPress={() => alert('Edit profile picture')}>
          <Text style={styles.btnEditPicText}>Edit Profile Picture</Text>
        </TouchableOpacity>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput value={name} onChangeText={setName} style={styles.input} />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Bio</Text>
          <TextInput
            value={bio}
            onChangeText={setBio}
            multiline
            numberOfLines={4}
            style={[styles.input, styles.bioInput]}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Location</Text>
          <TextInput value={location} onChangeText={setLocation} style={styles.input} />
        </View>

        <TouchableOpacity
          style={[commonStyles.buttonPrimary, { marginBottom: 24, paddingHorizontal: 24 }]}
          onPress={handleSaveProfile}
        >
          <Text style={commonStyles.buttonPrimaryText}>Save Changes</Text>
        </TouchableOpacity>

        <Text style={styles.activityLogTitle}>Recent Activity</Text>
        {activities.map((item, idx) => (
          <View key={idx} style={styles.activityItem}>
            <Text style={styles.activityText}>• {item}</Text>
          </View>
        ))}

        <TouchableOpacity
          style={[commonStyles.buttonPrimary, { backgroundColor: COLORS.destructive.default, marginTop: 24, paddingHorizontal: 24 }]}
          onPress={handleLogout}
        >
          <Text style={commonStyles.buttonPrimaryText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>

      <MobileBottomNav currentPage="Profile" onNavigate={handleNavigate} />
    </SafeAreaView>
  );
}
