import glyphMap from '@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/MaterialCommunityIcons.json';

import { DEFAULT_CATEGORIES } from '@/db/seed';
import { alternatingColor, CATEGORY_GREEN, CATEGORY_RED } from '@/domain/categoryColors';

import { darkTheme, ICON_CHOICES, lightTheme, PALETTE } from '../theme';

it('only offers icons that exist in the icon font', () => {
  const missing = [...ICON_CHOICES, ...DEFAULT_CATEGORIES.map((c) => c.icon)].filter(
    (name) => !(name in glyphMap),
  );
  expect(missing).toEqual([]);
});

it('uses unique, well-formed palette colours', () => {
  expect(new Set(PALETTE).size).toBe(PALETTE.length);
  expect(PALETTE.every((c) => /^#[0-9A-F]{6}$/i.test(c))).toBe(true);
});

it('seeds each type with alternating red and green categories', () => {
  for (const type of ['expense', 'income'] as const) {
    const seeded = DEFAULT_CATEGORIES.filter((c) => c.type === type).map((c) => c.color);
    expect(seeded).toEqual(seeded.map((_, i) => alternatingColor(i)));
  }
  expect(PALETTE).toEqual(expect.arrayContaining([CATEGORY_RED, CATEGORY_GREEN]));
});

it('defines the same colour roles for light and dark themes', () => {
  expect(Object.keys(darkTheme.colors).sort()).toEqual(Object.keys(lightTheme.colors).sort());
});
