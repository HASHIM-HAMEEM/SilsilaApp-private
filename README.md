# Silsila

Android-first Expo app for Silsila bookings, events, documents, notifications, and account management. The app now uses Firebase Auth and Firestore as the client source of truth.

## Setup

```bash
pnpm install
cp .env.example .env
```

Fill `.env` with the Firebase client values and one Firebase Admin credential source:

- `GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/to/service-account.json`, or
- `FIREBASE_ADMIN_CREDENTIALS_JSON=...`, or
- `FIREBASE_ADMIN_PROJECT_ID` + `FIREBASE_ADMIN_CLIENT_EMAIL` + `FIREBASE_ADMIN_PRIVATE_KEY`

## Development

```bash
pnpm dev
```

Useful commands:

```bash
pnpm android
pnpm test
pnpm check
```

## Firebase Notes

- Android package name is `com.silsila`.
- `google-services.json` is committed because it contains client config, not admin credentials.
- Firebase Admin credentials must stay outside git.
- Email/password auth is the supported Android sign-in path.
- Google sign-in remains web-only until a native flow is added.

## Maintenance Scripts

```bash
npx tsx scripts/create-admin-user.ts
npx tsx scripts/seed-firestore.ts
```

Both scripts use the same Firebase Admin env configuration as `server/firebase-admin.ts`.
