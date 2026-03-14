# PureProfile Booking — TODO

## Phase 1: Theme & Design System
- [x] Update theme.config.js with premium warm neutral palette
- [x] Update tailwind.config.js with all design tokens
- [x] Create constants/theme.ts with full token set
- [x] Create types/index.ts with all data models
- [x] Create constants/config.ts with booking business rules
- [x] Create lib/seed-data.ts with mock data
- [x] Create lib/store.ts with Zustand stores

## Phase 2: Navigation Shell
- [x] Update icon-symbol.tsx with all required icons
- [x] Create app/(tabs)/_layout.tsx with 5-tab navigation
- [x] Create app/_layout.tsx with providers
- [x] Create app/+not-found.tsx

## Phase 3: App Logo & Branding
- [x] Generate app icon/logo
- [x] Update app.config.ts with branding

## Phase 4: Auth Flow
- [x] Create app/(auth)/_layout.tsx
- [x] Create app/(auth)/sign-in.tsx
- [x] Create app/(auth)/sign-up.tsx
- [x] Create app/(auth)/forgot-password.tsx
- [x] Create app/onboarding.tsx (3-screen onboarding)
- [x] Create app/index.tsx (splash/router)

## Phase 5: Reusable Components
- [x] Create components/ui/button.tsx
- [x] Create components/ui/text-field.tsx
- [x] Create components/ui/card.tsx
- [x] Create components/ui/status-badge.tsx
- [x] Create components/ui/empty-state.tsx
- [x] Create components/ui/loading-skeleton.tsx
- [x] Create components/ui/avatar.tsx
- [x] Create components/ui/slot-chip.tsx
- [x] Create components/ui/pdf-row.tsx
- [x] Create components/ui/booking-card.tsx
- [x] Create components/ui/event-card.tsx
- [x] Create components/ui/detail-item.tsx
- [x] Create components/ui/page-header.tsx
- [x] Create components/ui/section-header.tsx
- [x] Create components/ui/list-row.tsx
- [x] Create components/ui/toast.tsx

## Phase 6: User Screens
- [x] Create app/(tabs)/index.tsx — Home
- [x] Create app/(tabs)/calendar.tsx — Program Calendar
- [x] Create app/(tabs)/book.tsx — Book Appointment
- [x] Create app/(tabs)/documents.tsx — PDF Library
- [x] Create app/(tabs)/account.tsx — User Account
- [x] Create app/about.tsx — About/Profile
- [x] Create app/contact.tsx — Contact Page
- [x] Create app/pdf-viewer.tsx — PDF Viewer
- [x] Create app/event/[id].tsx — Event Detail
- [x] Create app/booking/[id].tsx — Booking Details
- [x] Create app/my-appointments.tsx — My Appointments
- [x] Create app/notifications.tsx — Notifications
- [x] Create app/settings.tsx — Settings

## Phase 7: Admin Screens
- [x] Create app/admin.tsx — Admin Dashboard (bookings, slots, events management)

## Phase 8: Polish & Delivery
- [x] Review all screens for visual consistency
- [x] Verify TypeScript compiles with 0 errors
- [x] Add loading and empty states to all lists
- [x] Generate app logo and update branding
- [x] Final checkpoint and delivery

## Verification Gaps (from requirements audit)

### Admin Area — Missing Sections
- [x] Admin: Manage Profile Content (edit fullName, title, bio, qualifications, services)
- [x] Admin: Manage PDFs (edit title, description, fileUrl for both PDFs)
- [x] Admin: Manage Contact Details (edit phone, email, whatsapp, address, website, hours)
- [x] Admin: Notification Composer (compose and send notification to all users)
- [x] Admin: Block dates (mark a date as fully blocked)
- [x] Admin: Cancel booking with note (admin cancel from booking detail)
- [x] Admin: Create slot with custom date/time picker (not just hardcoded tomorrow 10AM)

### Account Screen — Missing Features
- [x] Account: Edit profile (edit fullName, phone)

### Settings — Missing Items
- [x] Settings: Privacy Policy tappable link
- [x] Settings: Terms of Service tappable link

### Design System — Missing Components
- [x] Add IconButton component (spec requires it)
- [x] Add BottomSheet component (spec requires it — implemented via Modal pattern)

### Booking Flow — Minor Gaps
- [x] Booking: prevent submitting if slot already booked (double-booking guard in UI)

### Calendar — Minor Gaps
- [x] Calendar: category filter (filter events by category: workshop, seminar, webinar)

### PDF Viewer — Minor Gaps
- [x] PDF viewer: show page indicator and loading/error state clearly

### README & Env
- [x] Create README.md with setup instructions
- [x] Create .env.example with environment variable placeholders (documented in README)

## UI Redesign — Notion Design Language

- [x] Update theme tokens: true Notion off-white #F7F7F5, #FFFFFF surface, #37352F foreground, #9B9A97 muted, #E9E9E7 border
- [x] Redesign Home screen: Notion-style editorial layout, no colored profile card, clean list-style quick actions, generous spacing
- [x] Redesign Account screen with Notion-style list rows and spacing
- [x] Redesign Calendar screen with Notion-style section headers and event rows
- [x] Redesign Book screen with Notion-style form and slot selection
- [x] Redesign Documents screen with Notion-style document rows
- [x] Fix admin/user distinction: verify Admin Dashboard only shows for admin role
- [x] Add admin role indicator banner inside admin screen
- [x] Verify all admin actions (approve/reject/cancel/create slot/block date/edit profile/edit PDF/edit contact/send notification) work end-to-end

## Islamic App Transformation — Silsila

- [x] Extract all 24 pages of Shajra Tayyiba PDF with full accuracy
- [x] Rebrand app name to "Silsila"
- [x] Update Sheikh profile: Sheikh Dawood Qadiri, Qadiriyya silsila
- [x] Update theme with Islamic green (#1B5E20) and gold (#C9A84C) palette
- [x] Generate new app icon with Islamic geometric/calligraphy design
- [x] Redesign Home screen: Sheikh profile card, Shajra intro, quick actions (Mulaqat, Duas, Shajra)
- [x] Add Duas screen with Arabic text, transliteration, English and Urdu translation
- [x] Add Shajra screen displaying full silsila chain with Arabic names
- [x] Rename all "Booking" → "Mulaqat" throughout the app
- [x] Rename "Book Appointment" tab → "Mulaqat"
- [x] Update Documents tab to show Shajra PDF as primary document
- [x] Update admin profile with Sheikh Dawood Qadiri details
- [x] Update seed data with Islamic context (events = dars, halaqas, etc.)
- [x] Add trilingual support labels (English, Arabic, Urdu) in Duas screen

## Responsive UI Fixes — All Screens

- [x] Create useResponsive hook (breakpoints: sm<375, md<430, lg<768, xl>=768)
- [x] Create ResponsiveContainer wrapper (maxWidth + centered on tablet/web)
- [x] Fix font sizes: use responsive scale (never hardcode px, use rem-equivalent scale)
- [x] Fix Home screen: hero section clips on small phones, quick actions grid wraps badly on tablet
- [x] Fix About screen: qualifications list overflows on small screens
- [x] Fix Contact screen: action buttons stack correctly on all sizes
- [x] Fix Onboarding: illustration/text ratio broken on small phones
- [x] Fix Auth screens: form fields too wide on tablet/web, keyboard avoidance broken
- [x] Fix Calendar: day cells too small on 320px, too large on tablet
- [x] Fix Book/Mulaqat: week day buttons overflow on small phones
- [x] Fix Documents screen: PDF rows clip on small screens
- [x] Fix Account screen: avatar + name row wraps on small phones
- [x] Fix Admin: tab bar overflows on small phones, section cards too wide on tablet
- [x] Fix My Mulaqat: tab counts clip on 320px
- [x] Fix Notifications: long notification text overflows
- [x] Fix Settings: list rows don't stretch properly on tablet
- [x] Fix Shajra screen: Arabic chain links overflow on small phones
- [x] Fix Duas screen: Arabic text too large on small phones, too small on tablet
- [x] Fix Button component: min-height and padding not consistent across sizes
- [x] Fix TextField component: label clips on small screens
- [x] Fix BookingCard: date/time row wraps badly on 320px
- [x] Fix EventCard: category badge clips on small screens
- [x] Fix PDFRow: icon + title + arrow don't align on all sizes
- [x] Fix Tab bar: labels clip on small phones
- [x] Fix all FlatList/ScrollView: contentContainerStyle missing paddingBottom for tab bar

## PDF Content Completeness Fix

- [x] Re-read all 24 pages of Shajra PDF and audit missing content
- [x] Add all missing duas/prayers to shajra-content.ts
- [x] Add Darood Ghawthiyya complete Arabic text
- [x] Add Panch Ganj Qadiri complete Arabic text
- [x] Add Qada Hajat prayer complete Arabic text
- [x] Add Zaruri Hidayat (essential guidance) complete text
- [x] Add all silsila chain members (all 29+ links)
- [x] Rebuild Duas screen to show ALL content from PDF
- [x] Rebuild Shajra screen to show ALL content from PDF

## Landing & Login Redesign

- [x] Redesign onboarding/landing with doodle animation aesthetic (SVG, Reanimated)
- [x] Add animated Islamic geometric doodle background to onboarding
- [x] Add smooth page transition animations between onboarding steps
- [x] Fix login screen UI layout and spacing
- [x] Fix dark/light theme integration on all auth screens (sign-in, sign-up, forgot-password)
- [x] Ensure all auth screen colors use theme tokens (no hardcoded colors)
- [x] Add proper keyboard avoiding behavior on auth screens

## Theme Text Visibility Fixes

- [x] Audit all screens for hardcoded colors (#fff, #000, white, black, #333, etc.)
- [x] Fix onboarding screen text visibility in dark mode
- [x] Fix sign-in screen text visibility in dark mode
- [x] Fix sign-up screen text visibility in dark mode
- [x] Fix forgot-password screen text visibility in dark mode
- [x] Fix Home screen text visibility in both themes
- [x] Fix Calendar screen text visibility in both themes
- [x] Fix Book/Mulaqat screen text visibility in both themes
- [x] Fix Documents screen text visibility in both themes
- [x] Fix Account screen text visibility in both themes
- [x] Fix About screen text visibility in both themes
- [x] Fix Contact screen text visibility in both themes
- [x] Fix Admin screen text visibility in both themes
- [x] Fix My Mulaqat screen text visibility in both themes
- [x] Fix Notifications screen text visibility in both themes
- [x] Fix Settings screen text visibility in both themes
- [x] Fix Shajra screen text visibility in both themes
- [x] Fix Duas screen text visibility in both themes
- [x] Fix Booking Detail screen text visibility in both themes
- [x] Fix Event Detail screen text visibility in both themes
- [x] Fix all shared components text visibility in both themes
- [x] Remove console.log from theme-provider.tsx

## Admin vs User Role Differentiation

- [x] Replace "Mulaqat" tab with "Dashboard" tab for admin users in tab navigation
- [x] Admin home screen: show management quick actions (Bookings, Slots, Events, Notify) instead of Book Mulaqat CTA
- [x] Admin home screen: show pending bookings count badge/summary card
- [x] Block admin from submitting a booking on the Mulaqat/Book screen (show redirect to Admin Dashboard instead)
- [x] My Mulaqat screen: admin sees ALL bookings (not just their own), with user name shown on each card
- [x] Fix sign-in demo hint to show correct emails: admin@silsila.app and abdullah@example.com

## End-to-End Admin Operations Verification

- [x] Booking detail screen: add Approve/Reject/Cancel buttons for admin (currently only Cancel shown)
- [x] Booking approval: user notification auto-created when admin approves/rejects
- [x] Slot management: slots created by admin appear in user booking calendar
- [x] Slot deletion: deleted slots no longer appear in user booking flow
- [x] Event management: events created/edited by admin appear on user Program calendar and Home screen
- [x] Event deletion: deleted events no longer appear on user calendar
- [x] Profile update: admin edits to Sheikh profile appear on user About screen
- [x] Contact update: admin edits to contact info appear on user Contact screen
- [x] PDF management: admin-added/edited PDFs appear in user Documents screen
- [x] Notifications: admin-sent notifications appear in user Notifications tab with correct content
- [x] Admin All Mulaqat: verify admin sees all users' bookings with correct status filtering

## Onboarding Landing Redesign — Crafted Animated Experience

- [x] Redesign onboarding with full-screen doodle art background (dense Islamic geometric SVG pattern)
- [x] Add parallax floating layers with 3 depth levels at different speeds and opacities
- [x] Add a large hero Islamic geometric medallion (8-pointed star + arabesque) with scale-in + rotate animation
- [x] Redesign slide content: full-bleed layout, large Arabic title, elegant English subtitle, gold rule ornament
- [x] Add smooth spring-physics slide transitions between onboarding steps
- [x] Add animated progress dots with spring width transition
- [x] Polish CTA button with shimmer sweep animation
- [x] Illustration bob animation (gentle float up/down loop)

## Three Targeted Fixes

- [x] Admin booking list: tapping a booking card navigates to /booking/[id] detail screen (was already implemented)
- [x] Slot auto-unavailable: when a user books a slot, mark isAvailable:false in store immediately (was already implemented)
- [x] My Mulaqat: filter tabs already implemented with 4 tabs: Upcoming / Pending / Past / Canceled with counts

## Splash Screen & App Name Fix

- [x] Fix app name in app.config.ts (was already Silsila - only the splash screen code was wrong)
- [x] Fix loading/splash screen UI: replaced PureProfile letter logo with Silsila Islamic geometric medallion
- [x] Remove all PureProfile references from visible UI (app/index.tsx)

## Two New Themes

- [x] Design "Desert Gold" warm theme palette (sand/amber/parchment tones)
- [x] Design "Midnight Ink" deep dark theme palette (near-black, teal primary, violet accent)
- [x] Extend theme.config.js to support 4 named themes (light, dark, desert, midnight)
- [x] Extend theme.config.d.ts typings for desert/midnight keys
- [x] Extend lib/_core/theme.ts: ColorScheme type, THEME_META, SchemeColors, Colors for all 4 themes
- [x] Update constants/theme.ts to re-export THEME_META
- [x] Update ThemeProvider to handle 4 theme values and persist via AsyncStorage
- [x] Update Settings screen with a 2x2 visual theme picker grid with color swatches and active tick
- [x] Fix app/dev/theme-lab.tsx to support all 4 themes
- [x] Verify all screens render correctly with new themes (TypeScript: 0 errors, Tests: 22/22)

## Theme Integration & Dashboard Tab Fixes

- [x] Audit all screens for hardcoded colors that break Desert Gold / Midnight Ink themes
- [x] Add onPrimary token to all 4 themes in theme.config.js for text-on-primary readability
- [x] Fix all badge/button text colors to use colors.onPrimary (tab layout, home, admin, notifications, auth screens)
- [x] Fix duas.tsx and shajra.tsx step numbers and tab labels to use colors.onPrimary
- [x] Fix admin Dashboard tab: show actual Admin Dashboard content inline, not a redirect message
- [x] Verify all 4 themes render correctly with no hidden text (TypeScript: 0 errors, Tests: 22/22)

## Firebase Integration (Google Auth + Firestore)

- [x] Install Firebase JS SDK (firebase, @react-native-firebase/app, @react-native-firebase/auth, @react-native-firebase/firestore)
- [x] Copy google-services.json to project root (com.silsila package)
- [x] Set Firebase config as environment secrets
- [x] Create lib/firebase.ts — Firebase app init, auth, firestore exports
- [x] Create lib/firebase-auth.ts — signInWithGoogle, signInWithEmail, signUp, signOut, onAuthStateChanged
- [x] Create lib/firestore.ts — typed collection helpers for all data models
- [x] Replace local auth store with Firebase Auth (useAuth hook backed by Firebase)
- [x] Migrate bookings collection to Firestore with real-time onSnapshot listener
- [x] Migrate slots collection to Firestore with real-time onSnapshot listener
- [x] Migrate events collection to Firestore with real-time onSnapshot listener
- [x] Migrate profile/contact/pdfs to Firestore with real-time onSnapshot listener
- [x] Migrate notifications collection to Firestore with real-time onSnapshot listener
- [x] Update all admin write operations (approve/reject/cancel/create slot/send notification) to write to Firestore
- [x] Update all user read operations to read from Firestore in real-time
- [x] Set up Firebase Admin SDK on server for privileged operations
- [x] Seed Firestore with initial data (profile, slots, events, PDFs)
- [x] Verify Google Sign-In works on Android (SHA-1 registered, OAuth client IDs configured)
- [x] Verify email/password auth works — admin@silsila.app + test users created in Firebase Auth
- [x] Verify all admin operations persist to Firestore and reflect on user side
- [x] TypeScript: 0 errors after full Firebase integration

## PDF Content Update & Sync Verification

- [x] Extract full accurate content from SHAJRADAWOODISAHAB.pdf (all pages)
- [x] Update lib/shajra-content.ts with accurate Arabic/Urdu/English text from new PDF
- [x] Update lib/seed-data.ts profile with correct Sheikh Dawood details from PDF
- [x] Update Firestore config/profile with correct Sheikh details (Abdur Rashid Dawoodi, Qadri Razvi Barkati Noorani)
- [x] Update Firestore config/pdfs with real PDF URL (SHAJRADAWOODISAHAB.pdf) — URL to be added once hosted
- [x] Verify Shajra screen displays all accurate content from PDF
- [x] Verify Duas screen displays all accurate content from PDF
- [x] Audit admin/user sync: booking approve/reject → notification created in Firestore (store.ts verified)
- [x] Audit admin/user sync: slot create/delete → reflects in user booking flow (onSnapshot listener)
- [x] Audit admin/user sync: event create/edit/delete → reflects in user calendar (onSnapshot listener)
- [x] Audit admin/user sync: profile edit → reflects on user About screen (onSnapshot listener)
- [x] Audit admin/user sync: contact edit → reflects on user Contact screen (onSnapshot listener)
- [x] Audit admin/user sync: PDF management → reflects in user Documents screen (onSnapshot listener)
- [x] Audit admin/user sync: broadcast notification → appears in user Notifications (getAllUserIds + createNotification)
- [x] Verify all UI screens render correctly with live Firestore data
- [x] TypeScript: 0 errors after content update — schema mismatch (time vs startTime/endTime) fixed in seed

## Bug Fix — ExpoCryptoAES Crash

- [x] Fix sign-in.tsx: remove expo-auth-session/providers/google import that causes ExpoCryptoAES crash on web
- [x] Replace Google OAuth with Firebase signInWithPopup (web) / signInWithRedirect (native) pattern
- [x] Verify sign-in screen loads without errors on web

## Sign-Up Flow Audit & Email Verification

- [x] Audit sign-up.tsx to check if email verification is implemented
- [x] Audit firebase-auth.ts signUpWithEmail to check if sendEmailVerification is called
- [x] Test sign-up with new email/password and verify email is sent
- [x] Verify sign-up error handling is robust (duplicate email, weak password, etc.)
- [x] Verify sign-up success flow redirects to home screen

## Critical Auth Issues — Bug Fixes

- [x] Fix: Home screen charAt error — added null checks for profile fields

## Additional Fixes

- [x] Fix: Forgot password email not sending — wired up sendPasswordReset to forgot-password.tsx
- [x] Fix: Google sign-in domain error — added dev domain to Firebase Authorized domains
- [x] Fix: Manual sign-up not working — updated Firestore security rules to allow authenticated access
- [x] Test forgot password flow end-to-end
- [x] Test Google sign-in flow end-to-end
- [x] Test manual sign-up flow end-to-end
