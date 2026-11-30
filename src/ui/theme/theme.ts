export interface ThemeColors {
  background: string;
  surface: string;
  surfaceVariant: string;
  text: string;
  textSecondary: string;
  border: string;
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  expense: string;
  income: string;
  transfer: string;
  success: string;
  warning: string;
  danger: string;
  onDanger: string;
  scrim: string;
  skeleton: string;
  chartTrack: string;
}

export interface Theme {
  dark: boolean;
  colors: ThemeColors;
  spacing: (n: number) => number;
  radius: { sm: number; md: number; lg: number; pill: number };
  /** Minimum touch target in dp (WCAG 2.5.5 / Material guidance). */
  touchTarget: number;
}

/** Neutral greys with one accent each for money out and money in; text pairs meet WCAG AA. */
const light: ThemeColors = {
  background: '#FAFAFA',
  surface: '#FFFFFF',
  surfaceVariant: '#F0F0F0',
  text: '#111111',
  textSecondary: '#5F5F5F',
  border: '#E0E0E0',
  primary: '#111111',
  onPrimary: '#FFFFFF',
  primaryContainer: '#EBEBEB',
  onPrimaryContainer: '#111111',
  expense: '#B3261E',
  income: '#2E7D32',
  transfer: '#5F5F5F',
  success: '#2E7D32',
  warning: '#8A5A00',
  danger: '#B3261E',
  onDanger: '#FFFFFF',
  scrim: 'rgba(0,0,0,0.4)',
  skeleton: '#EBEBEB',
  chartTrack: '#EEEEEE',
};

const dark: ThemeColors = {
  background: '#121212',
  surface: '#1C1C1C',
  surfaceVariant: '#2A2A2A',
  text: '#F2F2F2',
  textSecondary: '#A8A8A8',
  border: '#333333',
  primary: '#F2F2F2',
  onPrimary: '#111111',
  primaryContainer: '#2A2A2A',
  onPrimaryContainer: '#F2F2F2',
  expense: '#E57373',
  income: '#81C784',
  transfer: '#A8A8A8',
  success: '#81C784',
  warning: '#E0B060',
  danger: '#E57373',
  onDanger: '#1A0000',
  scrim: 'rgba(0,0,0,0.6)',
  skeleton: '#2A2A2A',
  chartTrack: '#2A2A2A',
};

const base = {
  spacing: (n: number) => n * 4,
  radius: { sm: 8, md: 12, lg: 20, pill: 999 },
  touchTarget: 48,
};

export const lightTheme: Theme = { dark: false, colors: light, ...base };
export const darkTheme: Theme = { dark: true, colors: dark, ...base };

export { PALETTE } from '@/domain/palette';

/** Icons offered by the icon picker (MaterialCommunityIcons names). */
export const ICON_CHOICES: readonly string[] = [
  'cart',
  'silverware-fork-knife',
  'coffee',
  'food-apple',
  'receipt',
  'home',
  'lightning-bolt',
  'water',
  'wifi',
  'cellphone',
  'bus',
  'car',
  'gas-station',
  'taxi',
  'train',
  'airplane',
  'bike',
  'tshirt-crew',
  'shoe-sneaker',
  'hospital-box',
  'pill',
  'tooth',
  'movie-open',
  'gamepad-variant',
  'music',
  'book-open-variant',
  'school',
  'gift',
  'gift-outline',
  'basketball',
  'dumbbell',
  'paw',
  'baby-carriage',
  'lotion-outline',
  'hair-dryer',
  'tools',
  'shield-check',
  'bank',
  'briefcase',
  'piggy-bank',
  'cash',
  'credit-card',
  'wallet',
  'chart-line',
  'hand-heart',
  'beach',
  'party-popper',
  'cigar',
  'glass-cocktail',
  'dots-horizontal',
];
