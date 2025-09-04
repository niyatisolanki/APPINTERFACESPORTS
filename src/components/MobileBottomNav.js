import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS, BORDER_RADIUS } from '../constants';
import Icon from './Icon';

const MobileBottomNav = ({ currentPage, onNavigate }) => {
  const navItems = [
    { key: 'Feed', label: 'Feed', icon: 'home' },
    { key: 'Progress', label: 'Progress', icon: 'progress' },
    { key: 'Competition', label: 'Events', icon: 'calendar' },
    { key: 'Profile', label: 'Profile', icon: 'profile' },
  ];

  return (
    <View style={styles.container}>
      {navItems.map(({ key, label, icon }) => {
        const isActive = currentPage === key;
        return (
          <TouchableOpacity
            key={key}
            style={styles.navButton}
            onPress={() => onNavigate(key)}
          >
            <Icon 
              name={icon} 
              style={[
                styles.navIcon, 
                isActive ? styles.activeText : styles.inactiveText
              ]} 
            />
            <Text 
              style={[
                styles.navText, 
                isActive ? styles.activeText : styles.inactiveText
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.card.default,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  navButton: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  navIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  navText: {
    fontSize: 10,
  },
  activeText: {
    color: COLORS.primary.default,
    fontWeight: '600',
  },
  inactiveText: {
    color: COLORS.muted.foreground,
  },
});

export default MobileBottomNav;
