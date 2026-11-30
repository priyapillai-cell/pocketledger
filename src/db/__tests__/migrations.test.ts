import { PALETTE } from '@/domain/palette';
import { makeAccount, makeCategory } from '@/test/factories';
import { createNodeDriver } from '@/test/nodeDatabase';

import { MIGRATIONS, migrate, SCHEMA_VERSION } from '../migrations';
import { insertAccount, listAccounts } from '../repositories/accountRepository';
import { insertCategory, listCategories } from '../repositories/categoryRepository';
import { createSqlDatabase } from '../sqlDatabase';

it('moves categories and accounts from the old bright colours to the muted palette', async () => {
  const db = createSqlDatabase(createNodeDriver());
  await db.exec(MIGRATIONS[0] as string);
  await db.exec('PRAGMA user_version = 1');
  await insertCategory(db, makeCategory({ id: 'food', color: '#43A047' }));
  await insertCategory(db, makeCategory({ id: 'bills', color: '#e53935' }));
  await insertCategory(db, makeCategory({ id: 'custom', color: '#123456' }));
  await insertAccount(db, makeAccount({ id: 'cash', color: '#00897B' }));

  expect(await migrate(db)).toBe(SCHEMA_VERSION);

  const colors = Object.fromEntries((await listCategories(db)).map((c) => [c.id, c.color]));
  expect(colors).toEqual({ food: '#5B8C5A', bills: '#C0504D', custom: '#123456' });
  expect(PALETTE).toContain(colors.food);
  expect((await listAccounts(db))[0]?.color).toBe('#3E8582');
  await db.close();
});
