# PureProfile Booking

A production-ready multi-platform mobile app (iOS, Android, Web) for professional coaching and appointment booking, built with **Expo SDK 54**, **React Native**, and **NativeWind (Tailwind CSS)**.

---

## Features

### User-Facing
- **Onboarding** — 3-step illustrated intro for first-time users
- **Authentication** — Sign in, Sign up, Forgot password (local session with AsyncStorage)
- **Home** — Editorial hero, quick actions (PDF links, Contact), upcoming event highlights
- **Program Calendar** — Monthly calendar with event dots, category filter (Workshop, Seminar, Webinar, Consultation), event detail view
- **Book a Time** — 3-step flow: Date → Time Slot → Details form, with double-booking guard and success confirmation
- **My Appointments** — Tabbed view: Upcoming, Pending, Past, Canceled; cancel booking with confirmation
- **Documents** — PDF library with in-app WebView reader
- **Notifications** — In-app notification feed with unread indicators and mark-all-read
- **Account** — Edit profile (name, phone), navigation to all app sections
- **Settings** — Dark mode toggle, notification preferences, Privacy Policy link, Terms of Service link
- **About** — Coach profile with bio, qualifications, services, and social links
- **Contact** — Tappable phone, email, WhatsApp, address (maps), website, and working hours

### Admin-Only (accessible from Account → Admin Dashboard)
- **Bookings** — Approve, reject (with note), or cancel (with note) any booking
- **Slots** — Create time slots with custom date/time, delete individual slots, block entire dates
- **Events** — Create, edit, and delete program events
- **Profile** — Edit coach bio, title, qualifications, and services
- **PDFs** — Edit document titles, descriptions, and file URLs
- **Contact** — Edit all contact details (phone, email, WhatsApp, address, website, map URL)
- **Notifications** — Compose and broadcast in-app notifications to all users

---

## Quick Start

```bash
# Install dependencies
pnpm install

# Start development server (web + API)
pnpm dev

# iOS only
pnpm ios

# Android only
pnpm android
```

### Demo Accounts

| Role  | Email                    | Password |
|-------|--------------------------|----------|
| Admin | admin@pureprofile.com    | any 6+ chars |
| User  | james@example.com        | any 6+ chars |
| User  | amelia@example.com       | any 6+ chars |

---

## Project Structure

```
app/
  (auth)/          ← Sign in, Sign up, Forgot password
  (tabs)/          ← Main tab navigation (Home, Calendar, Book, Documents, Account)
  admin.tsx        ← Admin dashboard (7 sections)
  about.tsx        ← Coach profile
  contact.tsx      ← Contact details
  booking/[id].tsx ← Booking detail
  event/[id].tsx   ← Event detail
  my-appointments.tsx
  notifications.tsx
  settings.tsx
  pdf-viewer.tsx
  onboarding.tsx
components/
  ui/              ← Design system components
lib/
  store.ts         ← Zustand stores (auth + app data)
  seed-data.ts     ← Mock data
types/
  index.ts         ← TypeScript interfaces
constants/
  config.ts        ← Booking business rules
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Expo SDK 54, React Native 0.81 |
| Navigation | Expo Router 6 |
| Styling | NativeWind 4 (Tailwind CSS) |
| State | Zustand + AsyncStorage |
| Language | TypeScript 5.9 |
| Date handling | Day.js |
| PDF viewing | react-native-webview |
| Platforms | iOS, Android, Web |

---

## Environment Variables

See `.env.example` for required variables. Copy to `.env` and fill in values.

---

## Deployment

Click the **Publish** button in the Manus UI to build and generate APK/IPA files.
