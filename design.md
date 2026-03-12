# PureProfile Booking — Design Plan

## Brand Identity

**App Name:** PureProfile Booking  
**Tagline:** Book with clarity.  
**Personality:** Calm, premium, professional, trustworthy  
**Inspired by:** Notion mobile — content-first, quiet, readable

---

## Color Palette

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `background` | `#FAFAF8` | `#111110` | Screen backgrounds |
| `surface` | `#FFFFFF` | `#1C1C1A` | Cards, sheets |
| `surface2` | `#F4F3F0` | `#242422` | Subtle sections |
| `foreground` | `#1A1A18` | `#EFEFED` | Primary text |
| `muted` | `#787672` | `#8A8A85` | Secondary text, labels |
| `border` | `#E8E7E3` | `#2E2E2B` | Dividers, subtle borders |
| `primary` | `#2D6A4F` | `#52B788` | Accent, CTA buttons |
| `primaryMuted` | `#E8F5EE` | `#1A3329` | Pill backgrounds, highlights |
| `success` | `#2D6A4F` | `#52B788` | Approved status |
| `warning` | `#B45309` | `#F59E0B` | Pending status |
| `error` | `#B91C1C` | `#EF4444` | Rejected, error states |
| `info` | `#1D4ED8` | `#60A5FA` | Info states |

---

## Typography Scale

| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Large Title | 28px | 700 | 34px |
| Title | 22px | 600 | 28px |
| Headline | 17px | 600 | 22px |
| Body | 15px | 400 | 22px |
| Callout | 14px | 500 | 20px |
| Caption | 12px | 400 | 16px |
| Micro | 11px | 500 | 14px |

Font: System (SF Pro on iOS, Roboto on Android, system-ui on Web)

---

## Spacing System (8pt grid)

`4, 8, 12, 16, 20, 24, 32, 40, 48, 64`

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `sm` | 6px | Tags, chips |
| `md` | 10px | Inputs, small cards |
| `lg` | 14px | Cards, sheets |
| `xl` | 20px | Bottom sheets, modals |
| `full` | 9999px | Pills, avatars |

---

## Screen List

1. **Splash** — Logo + app name, fade animation, auto-routes based on auth state
2. **Onboarding (×3)** — Minimal illustration + headline + skip/continue
3. **Sign In** — Email/password + Google, clean form
4. **Sign Up** — Full name, email, phone, password
5. **Forgot Password** — Email input, confirmation message
6. **Home** — Editorial layout: greeting, profile card, quick actions, upcoming highlights
7. **About / Profile** — Scrollable: photo, name, title, bio, qualifications, services, social links
8. **PDF Library** — Two elegant document rows with title, description, date, size
9. **PDF Viewer** — In-app PDF with scroll, zoom, page indicator
10. **Program Calendar** — Monthly calendar + event list below, event detail sheet
11. **Book Appointment** — Date picker → slot selector → booking form → confirmation
12. **Booking Details** — Full booking info, status badge, cancel button
13. **My Appointments** — Tabbed list: Upcoming / Pending / Past / Canceled
14. **Contact** — Tappable phone, email, WhatsApp, address, map link, social
15. **User Account** — Profile info, edit, my appointments, notification prefs, logout
16. **Notifications** — In-app notification feed, read/unread states
17. **Settings** — Notifications toggle, dark mode, privacy, terms, version
18. **Admin Dashboard** — Overview stats: pending bookings, today's slots, recent activity
19. **Admin: Manage Slots** — Create/edit/delete time slots, block dates
20. **Admin: Manage Bookings** — List with approve/reject/cancel actions + note
21. **Admin: Manage Profile** — Edit profile content, upload photo
22. **Admin: Manage PDFs** — Upload/replace two PDFs
23. **Admin: Manage Events** — Create/edit/delete calendar events
24. **Admin: Manage Contact** — Edit contact details
25. **Admin: Notifications Composer** — Send push/in-app notifications

---

## Key User Flows

### Booking Flow
Home → Book Appointment → Select Date → Select Slot → Fill Form → Submit → Confirmation → My Appointments (Pending tab)

### Admin Approval Flow
Admin Dashboard → Manage Bookings → Booking Detail → Approve/Reject with note → User receives notification

### PDF Flow
Home (Quick Action) → PDF Library → Tap PDF → PDF Viewer

### Calendar Flow
Home (Quick Action) → Program Calendar → Select Date → View Events → Event Detail

---

## Navigation Structure

### Bottom Tabs (User)
- Home (house.fill)
- Calendar (calendar)
- Book (plus.circle.fill)
- Documents (doc.fill)
- Account (person.fill)

### Stack Navigation
- Auth screens (modal stack)
- Booking flow (push stack)
- PDF viewer (modal)
- Event detail (push)
- Admin area (separate stack, role-gated)

---

## Component Library

- `Screen` — ScreenContainer wrapper
- `PageHeader` — Title + optional back button + optional action
- `SectionHeader` — Muted label + optional "See all"
- `Button` — Primary, secondary, ghost, destructive variants
- `IconButton` — Circular icon tap target
- `TextField` — Label + input + error state
- `TextArea` — Multi-line text input
- `Card` — Surface container with subtle shadow
- `ListRow` — Icon + title + subtitle + chevron
- `StatusBadge` — Colored pill for booking statuses
- `EmptyState` — Icon + title + description + optional CTA
- `LoadingSkeleton` — Animated shimmer placeholder
- `Avatar` — Circular image with fallback initials
- `CalendarDayCell` — Day cell with event dot indicator
- `SlotChip` — Time slot selection chip
- `PDFRow` — Document row with icon, title, metadata
- `BookingCard` — Compact booking summary card
- `EventCard` — Calendar event card
- `DetailItem` — Label + value row for detail screens
- `BottomSheet` — Slide-up modal sheet
- `Toast` — Transient feedback message

---

## Motion Guidelines

- Fade in: 200ms ease-out (screen transitions)
- Soft slide: 250ms ease-out (bottom sheets)
- Press scale: 0.97, 80ms (primary buttons)
- Skeleton shimmer: 1200ms loop
- Tab transitions: default Expo Router transitions
