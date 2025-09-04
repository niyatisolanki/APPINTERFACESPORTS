import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import { Picker } from '@react-native-picker/picker';
import { useUser } from '../context/UserContext';
import { COLORS, BORDER_RADIUS, sportsOptions } from '../constants';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContainer: { flexGrow: 1, paddingVertical: 24, paddingHorizontal: 16 },
  
  // Role selection styles
  roleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: 12,
  },
  roleButtonSelected: {
    borderColor: COLORS.primary.default,
    backgroundColor: 'rgba(29,78,216,0.05)',
  },
  roleIcon: {
    fontSize: 24,
    color: COLORS.primary.default,
    marginRight: 12,
  },
  roleTextContainer: { flex: 1 },
  roleTitle: { fontWeight: '600', color: COLORS.foreground, fontSize: 16 },
  roleDescription: { fontSize: 12, color: COLORS.muted.foreground },

  // Header styles
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  backText: { fontSize: 20, color: COLORS.primary.default },
  logo: { fontSize: 32, marginLeft: 12, color: COLORS.accent.default },
  stepCounter: { fontSize: 14, color: COLORS.muted.foreground },

  // Progress bar styles
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressLabelText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.foreground,
  },
  progressLabelInactive: {
    color: COLORS.muted.foreground,
  },
  progressBarBackground: {
    width: '100%',
    height: 8,
    backgroundColor: COLORS.muted.default,
    borderRadius: 100,
    marginBottom: 24,
  },
  progressBarFill: {
    height: 8,
    backgroundColor: COLORS.primary.default,
    borderRadius: 100,
  },

  // Form styles
  cardContainer: {
    backgroundColor: COLORS.card.default,
    borderRadius: BORDER_RADIUS.lg,
    padding: 24,
    borderColor: COLORS.border,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.foreground,
  },
  input: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.input,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.card.default,
    fontSize: 16,
    color: COLORS.foreground,
    marginBottom: 16,
  },
  textarea: {
    height: 100,
    textAlignVertical: 'top',
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: COLORS.input,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.card.default,
    marginBottom: 16,
  },
  
  // Sports selection styles
  sportOption: {
    width: '48%',
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  sportOptionSelected: {
    borderColor: COLORS.primary.default,
    backgroundColor: 'rgba(29,78,216,0.1)',
  },
  sportIcon: {
    fontSize: 30,
    marginBottom: 8,
    color: COLORS.accent.default,
  },
  sportText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.foreground,
  },

  // Button styles
  buttonPrimary: {
    backgroundColor: COLORS.primary.default,
    paddingVertical: 14,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  buttonPrimaryText: {
    color: COLORS.primary.foreground,
    fontWeight: '600',
    fontSize: 16,
  },
  buttonSecondary: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 14,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  buttonSecondaryText: {
    color: COLORS.foreground,
    fontWeight: '600',
    fontSize: 16,
  },

  // Achievement styles
  achievementItem: {
    backgroundColor: 'rgba(210,210,210,0.5)',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent.default,
    borderRadius: BORDER_RADIUS.md,
    padding: 16,
    marginBottom: 12,
  },
  achievementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  achievementTitle: {
    fontWeight: '700',
    color: COLORS.foreground,
    fontSize: 16,
  },
  achievementDesc: {
    color: COLORS.muted.foreground,
  },
  deleteButton: {
    marginLeft: 12,
  },
  deleteButtonText: {
    color: COLORS.destructive.default,
    fontWeight: 'bold',
    fontSize: 16,
  },

  // Success modal styles
  successModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  successModalContent: {
    width: 320,
    backgroundColor: COLORS.card.default,
    borderRadius: BORDER_RADIUS.lg,
    padding: 24,
    alignItems: 'center',
  },
  successIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  successIcon: {
    fontSize: 32,
    color: '#22C55E',
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.foreground,
    marginBottom: 8,
    textAlign: 'center',
  },
  successDescription: {
    fontSize: 14,
    color: COLORS.muted.foreground,
    marginBottom: 24,
    textAlign: 'center',
  },
});

const LoginRegistration = ({ navigation }) => {
  const { login } = useUser();
  
  // Screen control
  const [showLogin, setShowLogin] = useState(true);
  const [selectedRole, setSelectedRole] = useState(null);

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Registration multi-step state
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1: Basic Info
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [address, setAddress] = useState('');
  const [selectedSports, setSelectedSports] = useState([]);
  const [bio, setBio] = useState('');

  // Step 2: Achievements
  const [achievements, setAchievements] = useState([
    {
      id: '1',
      title: 'State Level Basketball Championship',
      description: 'Gold Medal - Under 18 Category',
      date: 'March 2024',
      organization: 'Maharashtra State Sports Council',
      level: 'Gold',
    },
  ]);
  const [experience, setExperience] = useState('');
  const [level, setLevel] = useState('');

  // Step 3: Document Verification
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [aadhaarFiles, setAadhaarFiles] = useState([]);
  const [certificateFiles, setCertificateFiles] = useState([]);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);

  // Toggle sport selection
  const toggleSport = (sportValue) => {
    if (selectedSports.includes(sportValue)) {
      setSelectedSports(selectedSports.filter((v) => v !== sportValue));
    } else {
      setSelectedSports([...selectedSports, sportValue]);
    }
  };

  // Add achievement
  const addAchievement = () => {
    const newId = (achievements.length + 1).toString();
    setAchievements([
      ...achievements,
      {
        id: newId,
        title: '',
        description: '',
        date: '',
        organization: '',
        level: '',
      },
    ]);
  };

  // Remove achievement
  const removeAchievement = (id) => {
    setAchievements(achievements.filter((a) => a.id !== id));
  };

  // File picker handlers
  const pickFiles = async (setter) => {
    try {
      const results = await DocumentPicker.pickMultiple({
        type: [DocumentPicker.types.images, DocumentPicker.types.pdf],
      });
      setter((files) => [...files, ...results]);
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        // canceled
      } else {
        console.error(err);
      }
    }
  };

  const removeFile = (setter, index) => {
    setter((files) => files.filter((_, i) => i !== index));
  };

  // Role select handler
  const onRoleSelect = (role) => {
    setSelectedRole(role);
    if (role === 'athlete') {
      setShowLogin(false);
      setCurrentStep(1);
    }
  };

  // Validate and go next step
  const onNextStep = () => {
    if (currentStep === 1) {
      if (!fullName || !dob || !gender || !address || selectedSports.length === 0) {
        alert('Please fill all required fields in Basic Info and select at least one sport.');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!experience || !level) {
        alert('Please select your experience and current level.');
        return;
      }
      setCurrentStep(3);
    }
  };

  // Go back previous step
  const onPrevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
    else setShowLogin(true);
  };

  // Submit registration
  const onSubmitRegistration = () => {
    if (!aadhaarNumber || !phone || aadhaarFiles.length === 0 || !agreeTerms) {
      alert('Please complete all verification fields and upload Aadhaar card, and agree to terms.');
      return;
    }
    
    setModalVisible(true);
  };

  // Handle login
  const handleLogin = () => {
    if (!selectedRole) {
      alert('Please select your role first');
      return;
    }
    
    login({
      role: selectedRole,
      profile: {
        name: 'Test User',
        email: email,
        sport: 'Basketball',
        location: 'Mumbai, Maharashtra',
      }
    });
    navigation.replace('Feed');
  };

  // Handle successful registration
  const handleRegistrationSuccess = () => {
    const registrationData = {
      fullName,
      dob,
      gender,
      height,
      weight,
      address,
      selectedSports,
      bio,
      achievements,
      experience,
      level,
      aadhaarNumber,
      phone,
      aadhaarFiles,
      certificateFiles,
    };

    login({
      role: 'athlete',
      profile: {
        name: fullName,
        email: email,
        sport: selectedSports.join(', '),
        location: address,
        bio: bio,
      }
    });

    setModalVisible(false);
    navigation.replace('Feed');
  };

  if (showLogin) {
    // Login Screen with Role Selection
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={{ marginBottom: 20, alignItems: 'center' }}>
            <Text style={{ fontSize: 40, color: COLORS.accent.default, marginBottom: 8 }}>🏆</Text>
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: COLORS.foreground }}>SportsTalent</Text>
            <Text style={{ color: COLORS.muted.foreground }}>Identify. Track. Excel.</Text>
          </View>

          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: COLORS.foreground, marginBottom: 12 }}>
              Choose Your Role
            </Text>
            <TouchableOpacity
              style={[styles.roleButton, selectedRole === 'athlete' && styles.roleButtonSelected]}
              onPress={() => onRoleSelect('athlete')}
            >
              <Text style={styles.roleIcon}>🏃‍♂️</Text>
              <View style={styles.roleTextContainer}>
                <Text style={styles.roleTitle}>Athlete</Text>
                <Text style={styles.roleDescription}>Track your progress and showcase talent</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.roleButton, selectedRole === 'coach' && styles.roleButtonSelected]}
              onPress={() => onRoleSelect('coach')}
            >
              <Text style={styles.roleIcon}>📣</Text>
              <View style={styles.roleTextContainer}>
                <Text style={styles.roleTitle}>Coach</Text>
                <Text style={styles.roleDescription}>Guide and develop athletes</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.roleButton, selectedRole === 'authority' && styles.roleButtonSelected]}
              onPress={() => onRoleSelect('authority')}
            >
              <Text style={styles.roleIcon}>🏢</Text>
              <View style={styles.roleTextContainer}>
                <Text style={styles.roleTitle}>Authority</Text>
                <Text style={styles.roleDescription}>Organize events and discover talent</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Login Form */}
          <View>
            <Text style={styles.label}>Email or Phone</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter email or phone number"
              style={styles.input}
              keyboardType="email-address"
            />

            <Text style={styles.label}>Password</Text>
            <View style={{ position: 'relative', marginBottom: 12 }}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter password"
                secureTextEntry={!showPassword}
                style={styles.input}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: 10, top: '25%' }}
              >
                <Text style={{ color: COLORS.muted.foreground }}>{showPassword ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity style={styles.buttonPrimary} onPress={handleLogin}>
              <Text style={styles.buttonPrimaryText}>Sign In</Text>
            </TouchableOpacity>

            <View style={{ marginTop: 16, alignItems: 'center' }}>
              <Text style={{ color: COLORS.muted.foreground }}>
                Don't have an account?{' '}
                <TouchableOpacity
                  onPress={() => {
                    setSelectedRole('athlete');
                    setShowLogin(false);
                    setCurrentStep(1);
                  }}
                >
                  <Text style={{ color: COLORS.primary.default, fontWeight: '600' }}>Register as Athlete</Text>
                </TouchableOpacity>
              </Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Registration Steps
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={onPrevStep}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.logo}>🏆</Text>
          <Text style={styles.stepCounter}>{`Step ${currentStep} of 3`}</Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressLabels}>
          <Text style={[styles.progressLabelText, currentStep !== 1 && styles.progressLabelInactive]}>
            Basic Info
          </Text>
          <Text style={[styles.progressLabelText, currentStep !== 2 && styles.progressLabelInactive]}>
            Achievements
          </Text>
          <Text style={[styles.progressLabelText, currentStep !== 3 && styles.progressLabelInactive]}>
            Verification
          </Text>
        </View>
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: `${(currentStep / 3) * 100}%` }]} />
        </View>

        <View style={styles.cardContainer}>
          {currentStep === 1 && (
            <>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: COLORS.foreground, marginBottom: 24 }}>
                Create Your Athlete Profile
              </Text>
              
              <Text style={styles.label}>Full Name *</Text>
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="Enter your full name"
                style={styles.input}
                autoCapitalize="words"
              />
              
              <Text style={styles.label}>Date of Birth *</Text>
              <TextInput
                value={dob}
                onChangeText={setDob}
                placeholder="YYYY-MM-DD"
                style={styles.input}
                keyboardType="numeric"
              />
              
              <Text style={styles.label}>Gender *</Text>
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={gender}
                  onValueChange={(itemValue) => setGender(itemValue)}
                  mode="dropdown"
                  style={{ color: gender ? COLORS.foreground : COLORS.muted.foreground }}
                >
                  <Picker.Item label="Select Gender" value="" />
                  <Picker.Item label="Male" value="male" />
                  <Picker.Item label="Female" value="female" />
                  <Picker.Item label="Other" value="other" />
                </Picker>
              </View>

              <Text style={styles.label}>Height (cm)</Text>
              <TextInput
                value={height}
                onChangeText={setHeight}
                placeholder="170"
                style={styles.input}
                keyboardType="numeric"
              />

              <Text style={styles.label}>Weight (kg)</Text>
              <TextInput
                value={weight}
                onChangeText={setWeight}
                placeholder="65"
                style={styles.input}
                keyboardType="numeric"
              />

              <Text style={styles.label}>Address *</Text>
              <TextInput
                value={address}
                onChangeText={setAddress}
                placeholder="Enter your complete address"
                style={[styles.input, styles.textarea]}
                multiline
                numberOfLines={4}
              />

              <Text style={styles.label}>Primary Sports *</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 16 }}>
                {sportsOptions.map(({ label, value, icon }) => {
                  const selected = selectedSports.includes(value);
                  return (
                    <TouchableOpacity
                      key={value}
                      onPress={() => toggleSport(value)}
                      style={[styles.sportOption, selected && styles.sportOptionSelected]}
                    >
                      <Text style={styles.sportIcon}>{icon}</Text>
                      <Text style={styles.sportText}>{label}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.label}>Bio</Text>
              <TextInput
                value={bio}
                onChangeText={setBio}
                placeholder="Tell us about your sports journey, goals, and aspirations..."
                style={[styles.input, styles.textarea]}
                multiline
                numberOfLines={4}
              />

              <TouchableOpacity style={styles.buttonPrimary} onPress={onNextStep}>
                <Text style={styles.buttonPrimaryText}>Continue to Achievements</Text>
              </TouchableOpacity>
            </>
          )}

          {currentStep === 2 && (
            <>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: COLORS.foreground, marginBottom: 24 }}>
                Showcase Your Achievements
              </Text>

              <View style={{ marginBottom: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontWeight: '700', color: COLORS.foreground, fontSize: 18 }}>Medals & Awards</Text>
                <TouchableOpacity onPress={addAchievement} style={{ backgroundColor: COLORS.accent.default, paddingHorizontal: 16, paddingVertical: 8, borderRadius: BORDER_RADIUS.md }}>
                  <Text style={{ color: COLORS.accent.foreground, fontWeight: '600' }}>+ Add Achievement</Text>
                </TouchableOpacity>
              </View>

              {achievements.map((a) => (
                <View key={a.id} style={styles.achievementItem}>
                  <View style={styles.achievementHeader}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.achievementTitle}>{a.title || 'Untitled'}</Text>
                      <Text style={styles.achievementDesc}>{a.description}</Text>
                      <Text style={[styles.achievementDesc, { fontSize: 12 }]}>{a.date} • {a.organization}</Text>
                    </View>
                    <TouchableOpacity style={styles.deleteButton} onPress={() => removeAchievement(a.id)}>
                      <Text style={styles.deleteButtonText}>×</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}

              <Text style={styles.label}>Years of Experience</Text>
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={experience}
                  onValueChange={(v) => setExperience(v)}
                  mode="dropdown"
                  style={{ color: experience ? COLORS.foreground : COLORS.muted.foreground }}
                >
                  <Picker.Item label="Select Experience" value="" />
                  <Picker.Item label="Beginner (0-1 years)" value="0-1" />
                  <Picker.Item label="Intermediate (2-5 years)" value="2-5" />
                  <Picker.Item label="Advanced (6-10 years)" value="6-10" />
                  <Picker.Item label="Expert (10+ years)" value="10+" />
                </Picker>
              </View>

              <Text style={styles.label}>Current Level</Text>
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={level}
                  onValueChange={(v) => setLevel(v)}
                  mode="dropdown"
                  style={{ color: level ? COLORS.foreground : COLORS.muted.foreground }}
                >
                  <Picker.Item label="Select Level" value="" />
                  <Picker.Item label="School Level" value="school" />
                  <Picker.Item label="District Level" value="district" />
                  <Picker.Item label="State Level" value="state" />
                  <Picker.Item label="National Level" value="national" />
                  <Picker.Item label="International Level" value="international" />
                </Picker>
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 24 }}>
                <TouchableOpacity style={styles.buttonSecondary} onPress={onPrevStep}>
                  <Text style={styles.buttonSecondaryText}>Back</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.buttonPrimary, { flex: 1, marginLeft: 12 }]} onPress={onNextStep}>
                  <Text style={styles.buttonPrimaryText}>Continue to Verification</Text>
                </TouchableOpacity>
              </View>
            </>
          )}

          {currentStep === 3 && (
            <>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: COLORS.foreground, marginBottom: 24 }}>
                Document Verification
              </Text>

              <Text style={styles.label}>Aadhaar Number</Text>
              <TextInput
                value={aadhaarNumber}
                onChangeText={setAadhaarNumber}
                placeholder="XXXX-XXXX-XXXX"
                style={styles.input}
                maxLength={14}
                keyboardType="numeric"
              />

              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="+91 9876543210"
                style={styles.input}
                keyboardType="phone-pad"
              />

              <Text style={styles.label}>Upload Aadhaar Card (Front & Back) *</Text>
              <TouchableOpacity
                style={{
                  borderWidth: 2,
                  borderStyle: 'dashed',
                  borderColor: COLORS.border,
                  borderRadius: BORDER_RADIUS.md,
                  padding: 24,
                  alignItems: 'center',
                  backgroundColor: 'rgba(210,210,210,0.3)',
                  marginBottom: 12,
                }}
                onPress={() => pickFiles(setAadhaarFiles)}
              >
                <Text style={{ fontSize: 36, marginBottom: 12 }}>📁</Text>
                <Text style={{ fontWeight: '600', color: COLORS.foreground, marginBottom: 4 }}>
                  Tap to upload Aadhaar card
                </Text>
                <Text style={{ color: COLORS.muted.foreground }}>
                  jpg, jpeg, png, pdf (multiple files allowed)
                </Text>
              </TouchableOpacity>

              {aadhaarFiles.length > 0 && (
                <View style={{ marginBottom: 16 }}>
                  {aadhaarFiles.map((file, idx) => (
                    <View
                      key={idx}
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingVertical: 8,
                        borderBottomWidth: 1,
                        borderBottomColor: COLORS.border,
                      }}
                    >
                      <Text style={{ color: COLORS.foreground }}>{file.name}</Text>
                      <TouchableOpacity onPress={() => removeFile(setAadhaarFiles, idx)}>
                        <Text style={{ color: COLORS.destructive.default, fontWeight: 'bold' }}>✕</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}

              <Text style={styles.label}>Upload Sports Certificates (Optional)</Text>
              <TouchableOpacity
                style={{
                  borderWidth: 2,
                  borderStyle: 'dashed',
                  borderColor: COLORS.border,
                  borderRadius: BORDER_RADIUS.md,
                  padding: 24,
                  alignItems: 'center',
                  backgroundColor: 'rgba(210,210,210,0.3)',
                  marginBottom: 12,
                }}
                onPress={() => pickFiles(setCertificateFiles)}
              >
                <Text style={{ fontSize: 36, marginBottom: 12 }}>📜</Text>
                <Text style={{ fontWeight: '600', color: COLORS.foreground, marginBottom: 4 }}>
                  Tap to upload certificates
                </Text>
                <Text style={{ color: COLORS.muted.foreground }}>
                  jpg, jpeg, png, pdf (multiple files allowed)
                </Text>
              </TouchableOpacity>

              {certificateFiles.length > 0 && (
                <View style={{ marginBottom: 16 }}>
                  {certificateFiles.map((file, idx) => (
                    <View
                      key={idx}
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingVertical: 8,
                        borderBottomWidth: 1,
                        borderBottomColor: COLORS.border,
                      }}
                    >
                      <Text style={{ color: COLORS.foreground }}>{file.name}</Text>
                      <TouchableOpacity onPress={() => removeFile(setCertificateFiles, idx)}>
                        <Text style={{ color: COLORS.destructive.default, fontWeight: 'bold' }}>✕</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}

              {/* Terms Checkbox */}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: 'rgba(210,210,210,0.3)',
                  borderRadius: BORDER_RADIUS.md,
                  padding: 12,
                  marginBottom: 24,
                }}
              >
                <TouchableOpacity
                  onPress={() => setAgreeTerms(!agreeTerms)}
                  style={{
                    height: 24,
                    width: 24,
                    borderRadius: 4,
                    borderWidth: 1,
                    borderColor: COLORS.border,
                    backgroundColor: agreeTerms ? COLORS.primary.default : 'transparent',
                    marginRight: 12,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  {agreeTerms && <Text style={{ color: COLORS.primary.foreground }}>✓</Text>}
                </TouchableOpacity>
                <Text style={{ flex: 1, color: COLORS.foreground, fontSize: 14 }}>
                  I agree to the{' '}
                  <Text style={{ color: COLORS.primary.default, fontWeight: '600' }}>Terms of Service</Text> and{' '}
                  <Text style={{ color: COLORS.primary.default, fontWeight: '600' }}>Privacy Policy</Text>
                </Text>
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <TouchableOpacity style={styles.buttonSecondary} onPress={onPrevStep}>
                  <Text style={styles.buttonSecondaryText}>Back</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.buttonPrimary, { flex: 1, marginLeft: 12 }]} onPress={onSubmitRegistration}>
                  <Text style={styles.buttonPrimaryText}>Complete Registration</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </ScrollView>

      {/* Success Modal */}
      <Modal transparent visible={modalVisible} animationType="fade" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.successModalBackdrop}>
          <View style={styles.successModalContent}>
            <View style={styles.successIconContainer}>
              <Text style={styles.successIcon}>✔️</Text>
            </View>
            <Text style={styles.successTitle}>Registration Successful!</Text>
            <Text style={styles.successDescription}>
              Welcome to SportsTalent! Your profile is now being reviewed. You'll receive a confirmation email shortly.
            </Text>
            <TouchableOpacity style={styles.buttonPrimary} onPress={handleRegistrationSuccess}>
              <Text style={styles.buttonPrimaryText}>Start Exploring</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default LoginRegistration;
