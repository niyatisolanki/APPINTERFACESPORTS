import React from 'react';
import { Text } from 'react-native';

const Icon = ({ name, style }) => {
  const icons = {
    trophy: '🏆',
    search: '🔍',
    home: '🏠',
    progress: '📈',
    calendar: '📅',
    users: '👥',
    profile: '👤',
    bell: '🔔',
    ellipsis: '⋯',
    heart: '♥️',
    comment: '💬',
    share: '🔄',
    bookmark: '🔖',
    image: '🖼️',
    video: '📹',
    chart: '📊',
  };

  return <Text style={[style, { fontSize: style?.fontSize || 16 }]}>
    {icons[name] || '❔'}
  </Text>;
};

export default Icon;
