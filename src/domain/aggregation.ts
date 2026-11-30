import { startOfDay } from 'date-fns';

import { dayKey } from './periods';
import type { CategoryType, MinorUnits, Transaction } from './types';

export type AggregatableTransaction = Pick<
  Transaction,
  'type' | 'amount' | 'toAmount' | 'accountId' | 'toAccountId' | 'categoryId' | 'date'
>;

export interface CategoryTotal {
  categoryId: string | null;
  total: MinorUnits;
  count: number;
  /** Fraction of the grand total in [0, 1]. */
  share: number;
}

/** Totals per category for one side (expense or income); transfers are excluded. */
export function aggregateByCategory(
  transactions: readonly AggregatableTransaction[],
  type: CategoryType,
): CategoryTotal[] {
  const totals = new Map<string | null, { total: number; count: number }>();
  let grand = 0;
  for (const tx of transactions) {
    if (tx.type !== type) continue;
    const entry = totals.get(tx.categoryId) ?? { total: 0, count: 0 };
    entry.total += tx.amount;
    entry.count += 1;
    totals.set(tx.categoryId, entry);
    grand += tx.amount;
  }
  return [...totals.entries()]
    .map(([categoryId, { total, count }]) => ({
      categoryId,
      total,
      count,
      share: grand === 0 ? 0 : total / grand,
    }))
    .sort((a, b) => b.total - a.total);
}

export interface TypeTotals {
  income: MinorUnits;
  expense: MinorUnits;
}

export function sumByType(
  transactions: readonly Pick<Transaction, 'type' | 'amount'>[],
): TypeTotals {
  const totals: TypeTotals = { income: 0, expense: 0 };
  for (const tx of transactions) {
    if (tx.type === 'income') totals.income += tx.amount;
    else if (tx.type === 'expense') totals.expense += tx.amount;
  }
  return totals;
}

export interface DayGroup<T> {
  key: string;
  date: Date;
  income: MinorUnits;
  expense: MinorUnits;
  items: T[];
}

/** Groups transactions (already sorted newest first) by local calendar day. */
export function groupByDay<T extends Pick<Transaction, 'type' | 'amount' | 'date'>>(
  transactions: readonly T[],
): DayGroup<T>[] {
  const groups: DayGroup<T>[] = [];
  const byKey = new Map<string, DayGroup<T>>();
  for (const tx of transactions) {
    const date = new Date(tx.date);
    if (Number.isNaN(date.getTime())) continue;
    const key = dayKey(date);
    let group = byKey.get(key);
    if (!group) {
      group = { key, date: startOfDay(date), income: 0, expense: 0, items: [] };
      byKey.set(key, group);
      groups.push(group);
    }
    group.items.push(tx);
    if (tx.type === 'income') group.income += tx.amount;
    else if (tx.type === 'expense') group.expense += tx.amount;
  }
  return groups;
}
