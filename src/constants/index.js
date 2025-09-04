import { StyleSheet } from 'react-native';

export const COLORS = {
  background: 'hsl(0, 0%, 98%)',
  foreground: 'hsl(222, 15%, 15%)',
  card: { default: 'hsl(0, 0%, 100%)', foreground: 'hsl(222, 15%, 15%)' },
  primary: { default: 'hsl(217, 91%, 40%)', foreground: 'hsl(0, 0%, 98%)' },
  muted: { default: 'hsl(210, 40%, 96%)', foreground: 'hsl(215, 16%, 47%)' },
  accent: { default: 'hsl(24, 95%, 53%)', foreground: 'hsl(0, 0%, 98%)' },
  destructive: { default: 'hsl(0, 84%, 60%)', foreground: 'hsl(0, 0%, 98%)' },
  border: 'hsl(214, 32%, 91%)',
  input: 'hsl(214, 32%, 91%)',
};

export const BORDER_RADIUS = { lg: 8, md: 6, sm: 4 };

export const sportsOptions = [
  { label: 'Basketball', value: 'basketball', icon: '🏀' },
  { label: 'Football', value: 'football', icon: '⚽' },
  { label: 'Badminton', value: 'badminton', icon: '🎾' },
  { label: 'Athletics', value: 'athletics', icon: '🏅' },
];

export const commonStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  input: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.input,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.card.default,
    fontSize: 16,
    color: COLORS.foreground,
  },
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
});
