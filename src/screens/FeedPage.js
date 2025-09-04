import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useUser } from '../context/UserContext';
import { COLORS, BORDER_RADIUS } from '../constants';
import MobileBottomNav from '../components/MobileBottomNav';
import Icon from '../components/Icon';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContainer: { paddingVertical: 16, paddingHorizontal: 12, marginBottom: 80 },
  
  // Navigation bar styles
  navBar: {
    backgroundColor: COLORS.card.default,
    borderBottomColor: COLORS.border,
    borderBottomWidth: 1,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    justifyContent: 'space-between',
  },
  navLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  navLogo: { fontSize: 24, color: COLORS.accent.default, marginRight: 6 },
  navTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.foreground },
  navSearchContainer: { flex: 1, marginLeft: 16, position: 'relative' },
  navSearchInput: {
    backgroundColor: COLORS.card.default,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: 8,
    paddingHorizontal: 36,
    fontSize: 14,
    color: COLORS.foreground,
  },
  navSearchIcon: {
    position: 'absolute',
    left: 12,
    top: '50%',
    marginTop: -9,
    fontSize: 18,
    color: COLORS.muted.foreground,
  },
  navLinksContainer: { flexDirection: 'row', flex: 1, justifyContent: 'flex-end' },
  navLinkActive: {
    color: COLORS.primary.default,
    fontWeight: '600',
    borderBottomColor: COLORS.primary.default,
    borderBottomWidth: 2,
    paddingBottom: 8,
    marginRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  navLink: {
    color: COLORS.muted.foreground,
    marginRight: 16,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  navLinkText: { fontSize: 14, marginLeft: 4 },
  navUserMenu: { flexDirection: 'row', alignItems: 'center' },
  navNotificationBtn: {
    padding: 8,
    marginRight: 12,
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: COLORS.accent.default,
    color: COLORS.card.default,
    borderRadius: 10,
    width: 18,
    height: 18,
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 18,
    fontWeight: '700',
  },
  navProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.card.default,
  },
  profileImg: { width: 32, height: 32, borderRadius: 16, marginRight: 8 },
  profileName: { color: COLORS.foreground, fontSize: 14, fontWeight: '600', marginRight: 4 },

  // Feed layout styles
  feedMain: { maxWidth: 960, alignSelf: 'center', flexDirection: 'row', paddingVertical: 12 },
  sidebar: { width: 240, marginRight: 12 },
  card: {
    backgroundColor: COLORS.card.default,
    borderRadius: BORDER_RADIUS.lg,
    padding: 16,
    borderColor: COLORS.border,
    borderWidth: 1,
    marginBottom: 16,
  },
  
  // Left sidebar styles
  sidebarProfileImg: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    borderWidth: 4, 
    borderColor: COLORS.primary.default, 
    marginBottom: 12, 
    alignSelf: 'center' 
  },
  sidebarName: { fontWeight: '700', fontSize: 18, color: COLORS.foreground, textAlign: 'center' },
  sidebarSport: { fontSize: 14, color: COLORS.muted.foreground, textAlign: 'center' },
  sidebarLocation: { fontSize: 12, color: COLORS.muted.foreground, marginTop: 2, textAlign: 'center' },
  sidebarStatRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 4 },
  sidebarStatLabel: { color: COLORS.muted.foreground, fontSize: 14 },
  sidebarStatValue: { color: COLORS.accent.default, fontWeight: '700', fontSize: 14 },
  btnFullWidth: {
    width: '100%',
    backgroundColor: COLORS.primary.default,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: 10,
    marginTop: 12,
  },
  btnTextCentered: {
    textAlign: 'center',
    fontWeight: '600',
    color: COLORS.primary.foreground,
    fontSize: 16,
  },

  // Main content styles
  mainContent: { flex: 1 },
  
  // Post creator styles
  postCreator: {
    backgroundColor: COLORS.card.default,
    borderRadius: BORDER_RADIUS.lg,
    padding: 16,
    borderColor: COLORS.border,
    borderWidth: 1,
    marginBottom: 16,
  },
  postCreatorTop: { flexDirection: 'row', marginBottom: 12 },
  postCreatorProfileImg: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  postCreatorTextArea: {
    flex: 1,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.md,
    padding: 8,
    fontSize: 14,
    minHeight: 72,
    color: COLORS.foreground,
    textAlignVertical: 'top',
  },
  postCreatorFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  postCreatorBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, paddingHorizontal: 10 },
  postCreatorBtnText: { color: COLORS.muted.foreground, fontSize: 13, marginLeft: 4 },

  // Feed post styles
  feedPost: {
    backgroundColor: COLORS.card.default,
    borderRadius: BORDER_RADIUS.lg,
    borderColor: COLORS.border,
    borderWidth: 1,
    marginBottom: 16,
    overflow: 'hidden',
  },
  feedPostHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 12 },
  feedPostAuthor: { flexDirection: 'row', alignItems: 'center' },
  feedPostAuthorImg: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
  feedPostAuthorName: { fontWeight: '700', color: COLORS.foreground },
  feedPostTimestamp: { fontSize: 12, color: COLORS.muted.foreground },
  feedPostContent: { paddingHorizontal: 12, paddingBottom: 12 },
  feedPostText: { fontSize: 14, color: COLORS.foreground, marginBottom: 8 },
  feedPostImage: { width: '100%', height: 160, borderRadius: BORDER_RADIUS.md, marginBottom: 8 },
  
  // Post stats and training stats
  trainingStatsContainer: {
    backgroundColor: COLORS.muted.default,
    borderRadius: BORDER_RADIUS.md,
    padding: 12,
    marginBottom: 12,
  },
  trainingStatsTitle: { fontWeight: '600', color: COLORS.foreground, marginBottom: 6 },
  trainingStatsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  trainingStatItem: { alignItems: 'center' },
  trainingStatValue: { fontSize: 20, fontWeight: 'bold', color: COLORS.primary.default },
  trainingStatLabel: { fontSize: 12, color: COLORS.muted.foreground },

  // Event details card
  eventDetailsCard: {
    backgroundColor: 'rgba(29, 78, 216, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(29, 78, 216, 0.2)',
    borderRadius: BORDER_RADIUS.md,
    padding: 16,
    marginBottom: 12,
  },
  eventDetailsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  eventDetailLabel: { color: COLORS.muted.foreground, fontSize: 12 },
  eventDetailValue: { fontWeight: '600', color: COLORS.foreground, fontSize: 14 },

  // Performance chart placeholder
  performanceChart: {
    backgroundColor: COLORS.muted.default,
    borderRadius: BORDER_RADIUS.md,
    padding: 12,
    marginBottom: 12,
  },
  chartTitle: { fontWeight: '600', color: COLORS.foreground, marginBottom: 6 },
  chartBars: { flexDirection: 'row', justifyContent: 'space-around', height: 80, alignItems: 'flex-end' },
  chartBar: { width: 20, borderRadius: 4 },

  // Tips list
  tipsList: { marginTop: 8 },
  tipsTitle: { fontWeight: '700', color: COLORS.foreground, marginBottom: 8 },
  tipItem: { marginLeft: 12, color: COLORS.foreground, marginBottom: 4 },

  // Post actions bar
  postStatsBar: { 
    backgroundColor: 'rgba(210,210,210,0.3)', 
    borderTopColor: COLORS.border, 
    borderTopWidth: 1, 
    paddingHorizontal: 12, 
    paddingVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postStatsBtns: { flexDirection: 'row', alignItems: 'center' },
  postStatsBtn: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  postStatsBtnText: { fontSize: 12, color: COLORS.muted.foreground, marginLeft: 4 },
  postStatsBtnTextPrimary: { fontSize: 12, color: COLORS.primary.default, fontWeight: '600', marginLeft: 4 },

  // Right sidebar styles
  sidebarSectionTitle: { fontWeight: '700', fontSize: 18, marginBottom: 12, color: COLORS.foreground },
  suggestedUser: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  suggestedUserInfo: { flexDirection: 'row', alignItems: 'center' },
  suggestedUserImg: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
  suggestedUserName: { fontWeight: '600', fontSize: 14, color: COLORS.foreground },
  suggestedUserSubtext: { fontSize: 12, color: COLORS.muted.foreground },
  btnSmallPrimary: { backgroundColor: COLORS.primary.default, paddingHorizontal: 12, paddingVertical: 6, borderRadius: BORDER_RADIUS.md },
  btnSmallPrimaryText: { color: COLORS.primary.foreground, fontSize: 12, fontWeight: '600' },

  // Upcoming events styles
  upcomingEventsCard: { 
    backgroundColor: COLORS.card.default, 
    borderRadius: BORDER_RADIUS.lg, 
    borderColor: COLORS.border, 
    borderWidth: 1, 
    padding: 16 
  },
  eventItem: { borderLeftWidth: 4, paddingLeft: 12, marginBottom: 12 },
  eventItemAccent: { borderLeftColor: COLORS.accent.default },
  eventItemPrimary: { borderLeftColor: COLORS.primary.default },
  eventItemGreen: { borderLeftColor: 'green' },
  eventTitle: { fontWeight: '600', fontSize: 14, color: COLORS.foreground },
  eventDate: { color: COLORS.muted.foreground, fontSize: 12 },
  eventLocation: { color: COLORS.muted.foreground, fontSize: 12 },
});

const FeedPage = ({ navigation }) => {
  const { user } = useUser();
  const [postText, setPostText] = useState('');

  const handleNavigate = (page) => {
    navigation.navigate(page);
  };

  // Mock user data for display
  const currentUser = {
    name: user.profile.name || 'Rahul Sharma',
    sport: user.profile.sport || 'Basketball Player',
    location: user.profile.location || 'Mumbai, Maharashtra',
    trainingDays: 24,
    achievementsCount: 5,
    connections: 127,
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
  };

  // Suggested connections data
  const suggestions = [
    {
      id: '1',
      name: 'Sneha Reddy',
      subtext: 'Basketball • Mumbai',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b607?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100',
      actionText: 'Connect',
    },
    {
      id: '2',
      name: 'Coach Sharma',
      subtext: 'Tennis Coach • Delhi',
      image: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100',
      actionText: 'Follow',
    },
    {
      id: '3',
      name: 'Vikram Singh',
      subtext: 'Swimming • Bangalore',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100',
      actionText: 'Connect',
    },
  ];

  // Upcoming events data
  const events = [
    { 
      id: '1', 
      title: 'State Badminton Trials', 
      date: 'March 10, 2024', 
      location: 'Mumbai Sports Complex', 
      style: styles.eventItemAccent 
    },
    { 
      id: '2', 
      title: 'Football Training Camp', 
      date: 'March 20-25, 2024', 
      location: 'Pune Football Academy', 
      style: styles.eventItemPrimary 
    },
    { 
      id: '3', 
      title: 'Athletics Meet', 
      date: 'April 5, 2024', 
      location: 'Delhi Sports Authority', 
      style: styles.eventItemGreen 
    },
  ];

  // Feed posts data
  const posts = [
    {
      id: 'post1',
      authorName: 'Priya Singh',
      authorSport: 'Badminton Player',
      authorImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b607?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100',
      timeAgo: '2 hours ago',
      content: 'Just completed my morning training session! 🏸 Improved my reaction time by 15ms and accuracy by 8%. The new drill routine Coach recommended is really paying off. Next goal: State championship preparation! 💪',
      trainingStats: {
        hours: 2.5,
        reactionTime: '15ms',
        accuracy: '92%',
      },
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      likes: 24,
      comments: 8,
      isLiked: false,
      isBookmarked: false,
    },
    {
      id: 'post2',
      authorName: 'SAI Mumbai',
      authorSport: 'Sports Authority',
      authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100',
      timeAgo: '4 hours ago',
      contentTitle: '🏀 Mumbai Basketball Championship 2024',
      content: 'Registration now open for the annual Mumbai Basketball Championship! Open to all age categories. Winners get direct entry to State Championships plus coaching scholarships.',
      eventDetails: {
        date: 'March 15-17, 2024',
        regDeadline: 'March 5, 2024',
        venue: 'Shivaji Park Sports Complex',
        entryFee: '₹500',
      },
      likes: 156,
      comments: 42,
      isLiked: false,
      isBookmarked: false,
    },
    {
      id: 'post3',
      authorName: 'Arjun Patel',
      authorSport: 'Athletics',
      authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100',
      timeAgo: '6 hours ago',
      content: '🎉 Personal Record Alert! Just broke my 100m sprint record with 10.85 seconds! The AI analysis shows significant improvement in my stride frequency. Thanks to coach @MikeTraining for the technique refinement!',
      performanceChart: true,
      likes: 89,
      comments: 23,
      isLiked: true,
      isBookmarked: true,
    },
    {
      id: 'post4',
      authorName: 'Coach Rajesh Kumar',
      authorSport: 'Football Coach',
      authorImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100',
      timeAgo: '1 day ago',
      contentTitle: '⚽ 5 Essential Ball Control Drills for Young Players',
      content: 'Every aspiring footballer should master these fundamental ball control techniques. Practice these daily for 15-20 minutes to see rapid improvement in your first touch and ball handling skills.',
      tipsList: [
        'Juggling with alternating feet',
        'Cone weaving with ball control',
        'Wall passing for first touch',
      ],
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300',
      likes: 67,
      comments: 15,
      isLiked: false,
      isBookmarked: false,
    },
  ];

  const handleCreatePost = () => {
    if (!postText.trim()) {
      alert('Please write something to post!');
      return;
    }
    alert(`Post created: ${postText}`);
    setPostText('');
  };

  const handleLike = (postId) => {
    alert(`Liked post: ${postId}`);
  };

  const handleComment = (postId) => {
    alert(`Comment on post: ${postId}`);
  };

  const handleShare = (postId) => {
    alert(`Share post: ${postId}`);
  };

  const handleBookmark = (postId) => {
    alert(`Bookmark post: ${postId}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Navigation Bar */}
      <View style={styles.navBar}>
        <View style={styles.navLeft}>
          <Icon name="trophy" style={styles.navLogo} />
          <Text style={styles.navTitle}>SportsTalent</Text>

          <View style={styles.navSearchContainer}>
            <Text style={styles.navSearchIcon}>🔍</Text>
            <TextInput
              style={styles.navSearchInput}
              placeholder="Search athletes, coaches, events..."
              placeholderTextColor={COLORS.muted.foreground}
            />
          </View>
        </View>

        <View style={styles.navLinksContainer}>
          <View style={styles.navLinkActive}>
            <Icon name="home" />
            <Text style={styles.navLinkText}>Feed</Text>
          </View>
          <TouchableOpacity style={styles.navLink} onPress={() => navigation.navigate('Progress')}>
            <Icon name="progress" />
            <Text style={styles.navLinkText}>Progress</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navLink} onPress={() => navigation.navigate('Competition')}>
            <Icon name="calendar" />
            <Text style={styles.navLinkText}>Events</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navLink}>
            <Icon name="users" />
            <Text style={styles.navLinkText}>Network</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.navUserMenu}>
          <TouchableOpacity style={styles.navNotificationBtn}>
            <Icon name="bell" />
            <Text style={styles.notifBadge}>3</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navProfileBtn} onPress={() => navigation.navigate('Profile')}>
            <Image source={{ uri: currentUser.profileImage }} style={styles.profileImg} />
            <Text style={styles.profileName}>{currentUser.name}</Text>
            <Text style={{ color: COLORS.muted.foreground, fontSize: 12 }}>▼</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.feedMain}>
          {/* Left Sidebar */}
          <View style={styles.sidebar}>
            <View style={styles.card}>
              <Image source={{ uri: currentUser.profileImage }} style={styles.sidebarProfileImg} />
              <Text style={styles.sidebarName}>{currentUser.name}</Text>
              <Text style={styles.sidebarSport}>{currentUser.sport}</Text>
              <Text style={styles.sidebarLocation}>{currentUser.location}</Text>

              <View style={{ marginTop: 12 }}>
                <View style={styles.sidebarStatRow}>
                  <Text style={styles.sidebarStatLabel}>Training Days</Text>
                  <Text style={styles.sidebarStatValue}>{currentUser.trainingDays}</Text>
                </View>
                <View style={styles.sidebarStatRow}>
                  <Text style={styles.sidebarStatLabel}>Achievements</Text>
                  <Text style={styles.sidebarStatValue}>{currentUser.achievementsCount}</Text>
                </View>
                <View style={styles.sidebarStatRow}>
                  <Text style={styles.sidebarStatLabel}>Network</Text>
                  <Text style={styles.sidebarStatValue}>{currentUser.connections}</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.btnFullWidth} onPress={() => navigation.navigate('Profile')}>
                <Text style={styles.btnTextCentered}>View Full Profile</Text>
              </TouchableOpacity>
            </View>

            {/* Suggested Connections */}
            <View style={styles.card}>
              <Text style={styles.sidebarSectionTitle}>Suggested for You</Text>
              {suggestions.map((s) => (
                <View key={s.id} style={styles.suggestedUser}>
                  <View style={styles.suggestedUserInfo}>
                    <Image source={{ uri: s.image }} style={styles.suggestedUserImg} />
                    <View>
                      <Text style={styles.suggestedUserName}>{s.name}</Text>
                      <Text style={styles.suggestedUserSubtext}>{s.subtext}</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.btnSmallPrimary}>
                    <Text style={styles.btnSmallPrimaryText}>{s.actionText}</Text>
                  </TouchableOpacity>
                </View>
              ))}
              <TouchableOpacity>
                <Text style={{ color: COLORS.primary.default, fontWeight: '600', textAlign: 'center', marginTop: 12 }}>
                  View All Suggestions
                </Text>
              </TouchableOpacity>
            </View>

            {/* Upcoming Events */}
            <View style={styles.upcomingEventsCard}>
              <Text style={styles.sidebarSectionTitle}>Upcoming Events</Text>
              {events.map((e) => (
                <View key={e.id} style={[styles.eventItem, e.style]}>
                  <Text style={styles.eventTitle}>{e.title}</Text>
                  <Text style={styles.eventDate}>{e.date}</Text>
                  <Text style={styles.eventLocation}>{e.location}</Text>
                </View>
              ))}
              <TouchableOpacity>
                <Text style={{ color: COLORS.primary.default, fontWeight: '600', textAlign: 'center', marginTop: 12 }}>
                  View All Events
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Main Content */}
          <View style={styles.mainContent}>
            {/* Post Creator */}
            <View style={styles.postCreator}>
              <View style={styles.postCreatorTop}>
                <Image source={{ uri: currentUser.profileImage }} style={styles.postCreatorProfileImg} />
                <TextInput
                  style={styles.postCreatorTextArea}
                  placeholder="Share your training updates, achievements, or sports insights..."
                  multiline
                  numberOfLines={3}
                  onChangeText={setPostText}
                  value={postText}
                />
              </View>
              <View style={styles.postCreatorFooter}>
                <TouchableOpacity style={styles.postCreatorBtn}>
                  <Icon name="image" />
                  <Text style={styles.postCreatorBtnText}>Photo</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.postCreatorBtn}>
                  <Icon name="video" />
                  <Text style={styles.postCreatorBtnText}>Video</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.postCreatorBtn}>
                  <Icon name="chart" />
                  <Text style={styles.postCreatorBtnText}>Stats</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.postCreatorBtn, { backgroundColor: COLORS.primary.default, borderRadius: BORDER_RADIUS.md, paddingHorizontal: 16 }]}
                  onPress={handleCreatePost}
                >
                  <Text style={{ color: COLORS.primary.foreground, fontWeight: '600' }}>Post</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Feed Posts */}
            {posts.map((post) => (
              <View key={post.id} style={styles.feedPost}>
                {/* Post Header */}
                <View style={styles.feedPostHeader}>
                  <View style={styles.feedPostAuthor}>
                    <Image source={{ uri: post.authorImage }} style={styles.feedPostAuthorImg} />
                    <View>
                      <Text style={styles.feedPostAuthorName}>{post.authorName}</Text>
                      <Text style={styles.feedPostTimestamp}>
                        {post.authorSport} • {post.timeAgo}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity>
                    <Icon name="ellipsis" />
                  </TouchableOpacity>
                </View>

                {/* Post Content */}
                <View style={styles.feedPostContent}>
                  {post.contentTitle && (
                    <Text style={[styles.feedPostText, { fontWeight: 'bold', fontSize: 16, marginBottom: 4 }]}>
                      {post.contentTitle}
                    </Text>
                  )}
                  <Text style={styles.feedPostText}>{post.content}</Text>

                  {/* Training Stats */}
                  {post.trainingStats && (
                    <View style={styles.trainingStatsContainer}>
                      <Text style={styles.trainingStatsTitle}>Training Session Stats</Text>
                      <View style={styles.trainingStatsRow}>
                        <View style={styles.trainingStatItem}>
                          <Text style={styles.trainingStatValue}>{post.trainingStats.hours}</Text>
                          <Text style={styles.trainingStatLabel}>Hours</Text>
                        </View>
                        <View style={styles.trainingStatItem}>
                          <Text style={[styles.trainingStatValue, { color: COLORS.accent.default }]}>
                            {post.trainingStats.reactionTime}
                          </Text>
                          <Text style={styles.trainingStatLabel}>Reaction Time</Text>
                        </View>
                        <View style={styles.trainingStatItem}>
                          <Text style={[styles.trainingStatValue, { color: 'green' }]}>
                            {post.trainingStats.accuracy}
                          </Text>
                          <Text style={styles.trainingStatLabel}>Accuracy</Text>
                        </View>
                      </View>
                    </View>
                  )}

                  {/* Event Details */}
                  {post.eventDetails && (
                    <View style={styles.eventDetailsCard}>
                      <View style={styles.eventDetailsRow}>
                        <View>
                          <Text style={styles.eventDetailLabel}>Date</Text>
                          <Text style={styles.eventDetailValue}>{post.eventDetails.date}</Text>
                        </View>
                        <View>
                          <Text style={styles.eventDetailLabel}>Registration Deadline</Text>
                          <Text style={styles.eventDetailValue}>{post.eventDetails.regDeadline}</Text>
                        </View>
                      </View>
                      <View style={styles.eventDetailsRow}>
                        <View>
                          <Text style={styles.eventDetailLabel}>Venue</Text>
                          <Text style={styles.eventDetailValue}>{post.eventDetails.venue}</Text>
                        </View>
                        <View>
                          <Text style={styles.eventDetailLabel}>Entry Fee</Text>
                          <Text style={styles.eventDetailValue}>{post.eventDetails.entryFee}</Text>
                        </View>
                      </View>
                      <TouchableOpacity
                        style={[styles.btnFullWidth, { marginTop: 8 }]}
                        onPress={() => alert(`Register for ${post.contentTitle}`)}
                      >
                        <Text style={styles.btnTextCentered}>Register Now</Text>
                      </TouchableOpacity>
                    </View>
                  )}

                  {/* Performance Chart */}
                  {post.performanceChart && (
                    <View style={styles.performanceChart}>
                      <Text style={styles.chartTitle}>Performance Trend</Text>
                      <View style={styles.chartBars}>
                        <View style={[styles.chartBar, { height: 40, backgroundColor: COLORS.muted.default }]} />
                        <View style={[styles.chartBar, { height: 55, backgroundColor: COLORS.muted.default }]} />
                        <View style={[styles.chartBar, { height: 70, backgroundColor: COLORS.muted.default }]} />
                        <View style={[styles.chartBar, { height: 80, backgroundColor: COLORS.primary.default }]} />
                      </View>
                      <Text style={{ fontSize: 12, color: COLORS.muted.foreground, textAlign: 'center', marginTop: 4 }}>
                        100m Sprint Times (seconds)
                      </Text>
                    </View>
                  )}

                  {/* Tips List */}
                  {post.tipsList && (
                    <View style={styles.tipsList}>
                      <Text style={styles.tipsTitle}>Tips:</Text>
                      {post.tipsList.map((tip, idx) => (
                        <Text key={idx} style={styles.tipItem}>• {tip}</Text>
                      ))}
                    </View>
                  )}

                  {/* Post Image */}
                  {post.image && <Image source={{ uri: post.image }} style={styles.feedPostImage} />}
                </View>

                {/* Post Actions */}
                <View style={styles.postStatsBar}>
                  <View style={styles.postStatsBtns}>
                    <TouchableOpacity style={styles.postStatsBtn} onPress={() => handleLike(post.id)}>
                      <Icon name="heart" />
                      <Text style={post.isLiked ? styles.postStatsBtnTextPrimary : styles.postStatsBtnText}>
                        {post.likes}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.postStatsBtn} onPress={() => handleComment(post.id)}>
                      <Icon name="comment" />
                      <Text style={styles.postStatsBtnText}>{post.comments}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.postStatsBtn} onPress={() => handleShare(post.id)}>
                      <Icon name="share" />
                      <Text style={styles.postStatsBtnText}>Share</Text>
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity onPress={() => handleBookmark(post.id)}>
                    <Icon name="bookmark" style={{ color: post.isBookmarked ? COLORS.primary.default : COLORS.muted.foreground }} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <MobileBottomNav currentPage="Feed" onNavigate={handleNavigate} />
    </SafeAreaView>
  );
};

export default FeedPage;
