# Pocket ledger

A fast, offline-first personal expense tracker. Everything is stored on the device in SQLite: no
sign-up, no backend server, no ads and no analytics.

- Overview donut chart by category with a period selector (day, week, month, year, all, custom)
- Quick add in three taps or fewer, with a calculator keypad and Undo
- Transactions list for 10k+ rows (FlashList) with search, filters and swipe-to-delete
- Accounts with multiple currencies, transfers between them (with a manual exchange rate),
  archive and reorder
- Categories with icon and colour pickers, reorder and archive (history is kept)
- Monthly budgets (overall and per category) with progress bars and local alerts at 80% and 100%
- Recurring income and expenses, generated on app open and by a background task, with reminders

The default currency is the US dollar. The theme follows the device's light or dark mode.

## Requirements

- Node.js 20 or newer and npm
- For iOS: macOS with Xcode 26+ and CocoaPods, or an EAS account for cloud builds
- For Android: Android Studio with an SDK and an emulator or a device, or an EAS account

The app uses native modules that are not all included in Expo Go (background tasks,
notifications), so it runs in a **development build**.

## Setup

```bash
npm install
```

## Run

```bash
# Build and launch a development build (generates ios/ and android/ via prebuild)
npm run ios        # npx expo run:ios
npm run android    # npx expo run:android

# Afterwards, start just the dev server for the installed dev build
npm start
```

Without local toolchains, build a development client in the cloud:

```bash
npx eas-cli@latest build --profile development --platform ios|android
```

### Web preview

For a quick check without Xcode or Android Studio, run the app in a browser:

```bash
npm run web        # opens http://localhost:8081
```

On web, data is stored in the browser, and notifications and background tasks are unavailable.
Use a device build to validate those. The web build uses SQLite in the browser, which needs the
page to be served with `Cross-Origin-Opener-Policy: same-origin` and
`Cross-Origin-Embedder-Policy: require-corp` headers.

## Test and lint

```bash
npm test            # Jest unit tests (domain, repositories and services against in-memory SQLite)
npm run typecheck   # tsc --noEmit (strict, no `any`)
npm run lint        # ESLint (expo config + React Compiler rules + Prettier compatibility)
npm run format      # Prettier
npm run verify      # all of the above
npm run doctor      # expo-doctor dependency/config checks
```

Repository and service tests run against real SQLite through `better-sqlite3` behind the same
driver interface the app uses, so SQL, constraints and transactions are exercised without a
device.

## Production builds

```bash
npx eas-cli@latest build --profile production --platform all
```

Set `ios.bundleIdentifier` and `android.package` in `app.json` (currently
`com.example.pocketledger`) to your own identifier first.

## Project structure

```
index.ts                    Entry: registers the background task, then expo-router
src/
  app/                      Routes only (expo-router)
    _layout.tsx             Providers, root stack, startup gate, toasts
    (drawer)/               Overview, Transactions, Accounts, Categories, Budgets,
                            Recurring, Settings
    transaction.tsx …       Modal routes: quick add/edit, transfer, filters, editors
  domain/                   Pure TypeScript: types, money, calculator, periods, aggregation,
                            balances, budgets, recurrence, validation
  db/                       SQLite driver, migrations, seed data, repositories (SQL only)
  services/                 Use cases: saving, recurring generation, budgets/alerts,
                            reminders, notifications
  state/                    Zustand stores (cached settings/accounts/categories, UI state)
  i18n/                     English strings and locale-aware money/date formatting
  ui/                       Theme, reusable components, hooks and screens
  test/                     Test database and factories
```

Dependencies point one way: `ui → state/services → db → domain`. The domain layer has no
React Native imports and is fully unit-tested.

## Data model

All amounts are **integers in minor units** of the account currency (cents, yen, fils…); the
calculator uses exact rational arithmetic, so there is no floating-point drift. Dates are
ISO-8601 UTC strings and are bucketed in the device's local time zone.

| Entity          | Notes                                                                                                                                         |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `Account`       | name, ISO currency, initial balance, colour, icon, include in total, archived, sort order. Balance = initial + income − expenses ± transfers. |
| `Category`      | name, expense/income, icon, colour, sort order, archived (archived categories keep their history).                                            |
| `Transaction`   | expense/income/transfer, amount, account, destination account and received amount for transfers, category, note, date, recurring rule link.   |
| `RecurringRule` | transaction template plus frequency, interval, start/end date, generation watermark, reminder days, active flag.                              |
| `Budget`        | monthly limit for all expenses (`categoryId = null`) or one category, in one currency.                                                        |
| `Settings`      | default currency, first day of week/month, theme, language.                                                                                   |

Indexes cover transaction date, account, destination account and category. Every multi-step
write (transfers, reorders, recurring generation) runs in one database transaction.

Design decisions worth knowing:

- **Transfers are one row** with `amount` (sent) and `toAmount` (received), so a transfer can
  never be half-written. Cross-currency transfers store both amounts; the exchange rate is
  only an input aid.
- **Currencies are never summed together.** "All accounts" covers accounts in the default
  currency; totals elsewhere are shown per currency.
- **Recurring generation is idempotent**: a unique `(rule, occurrence)` index plus a per-rule
  watermark updated in the same transaction. Running it twice, concurrently, or after an edit
  never duplicates a payment, and a deleted generated payment is not recreated.

## Seed data

On first launch the app creates a **Cash** account in US dollars and default categories:

- Expense: Food, Eating out, Bills, House, Transport, Car, Clothes, Health, Entertainment,
  Communications, Gifts, Pets, Toiletry, Sports
- Income: Salary, Deposits, Savings, Other income

## Known limitations

- Only English strings ship today, although all text goes through `src/i18n` and formatting
  follows the device locale.
- No automatic exchange rates: cross-currency transfers use the rate you enter, and totals are
  per currency.
- Background generation relies on the OS scheduler (`expo-background-task`), which may run
  rarely or not at all on some devices; due payments are always caught up on the next app open.
- Budgets are monthly only and count expenses in accounts matching the budget's currency.
- Data lives only on the device, so uninstalling the app or clearing browser data removes it.
- Reorder uses up/down buttons rather than drag and drop.
- Recurring rules support expenses and income; recurring transfers are modelled but not exposed
  in the UI.
