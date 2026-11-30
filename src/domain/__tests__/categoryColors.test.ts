import { makeCategory } from '@/test/factories';

import {
  alternatingColor,
  CATEGORY_GREEN,
  CATEGORY_RED,
  withAlternatingColors,
} from '../categoryColors';

const R = CATEGORY_RED;
const G = CATEGORY_GREEN;

it('alternates red and green by position', () => {
  expect([0, 1, 2, 3].map(alternatingColor)).toEqual([R, G, R, G]);
});

it('restarts the pattern for each type and keeps the input order', () => {
  const categories = [
    makeCategory({ id: 'e1', type: 'expense', color: '#123456' }),
    makeCategory({ id: 'e2', type: 'expense' }),
    makeCategory({ id: 'e3', type: 'expense' }),
    makeCategory({ id: 'i1', type: 'income' }),
    makeCategory({ id: 'i2', type: 'income' }),
  ];
  expect(withAlternatingColors(categories).map((c) => [c.id, c.color])).toEqual([
    ['e1', R],
    ['e2', G],
    ['e3', R],
    ['i1', R],
    ['i2', G],
  ]);
});

it('skips archived categories so the visible ones still alternate', () => {
  const categories = [
    makeCategory({ id: 'a', type: 'expense' }),
    makeCategory({ id: 'old', type: 'expense', isArchived: true }),
    makeCategory({ id: 'b', type: 'expense' }),
  ];
  const colors = Object.fromEntries(withAlternatingColors(categories).map((c) => [c.id, c.color]));
  expect(colors).toEqual({ a: R, b: G, old: R });
});
