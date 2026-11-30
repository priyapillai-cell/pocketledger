import { makeTransaction } from '@/test/factories';

import { aggregateByCategory, groupByDay, sumByType } from '../aggregation';

const txs = [
  makeTransaction({
    type: 'expense',
    amount: 3000,
    categoryId: 'food',
    date: '2026-03-01T10:00:00.000Z',
  }),
  makeTransaction({
    type: 'expense',
    amount: 1000,
    categoryId: 'food',
    date: '2026-03-02T10:00:00.000Z',
  }),
  makeTransaction({
    type: 'expense',
    amount: 6000,
    categoryId: 'rent',
    date: '2026-03-02T11:00:00.000Z',
  }),
  makeTransaction({
    type: 'income',
    amount: 50000,
    categoryId: 'salary',
    date: '2026-03-05T10:00:00.000Z',
  }),
  makeTransaction({
    type: 'transfer',
    amount: 2000,
    toAmount: 2000,
    accountId: 'acc',
    toAccountId: 'savings',
    date: '2026-03-05T12:00:00.000Z',
  }),
];

describe('aggregateByCategory', () => {
  it('sums per category with shares, largest first, excluding transfers', () => {
    expect(aggregateByCategory(txs, 'expense')).toEqual([
      { categoryId: 'rent', total: 6000, count: 1, share: 0.6 },
      { categoryId: 'food', total: 4000, count: 2, share: 0.4 },
    ]);
    expect(aggregateByCategory(txs, 'income')).toEqual([
      { categoryId: 'salary', total: 50000, count: 1, share: 1 },
    ]);
  });

  it('handles empty input', () => {
    expect(aggregateByCategory([], 'expense')).toEqual([]);
  });
});

it('sums by type', () => {
  expect(sumByType(txs)).toEqual({ income: 50000, expense: 10000 });
});

it('groups by local day with daily totals, preserving order', () => {
  const sorted = [...txs].sort((a, b) => b.date.localeCompare(a.date));
  const groups = groupByDay(sorted);
  expect(groups.map((g) => [g.key, g.items.length, g.income, g.expense])).toEqual([
    ['2026-03-05', 2, 50000, 0],
    ['2026-03-02', 2, 0, 7000],
    ['2026-03-01', 1, 0, 3000],
  ]);
});
