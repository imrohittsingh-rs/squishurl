<div align="center">

![SquishURL Preview](./public/images/preview.png)

# SquishURL

**Simple, fast, and secure URL shortener with click analytics.**

Create clean short links, generate customizable QR codes, edit destination URLs,
and understand where your clicks come from in one focused dashboard.

Live demo: https://squishurl.vercel.app/

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-059669?style=for-the-badge)](https://github.com/imrohittsingh-rs/squishurl/pulls)

![GitHub Stars](https://img.shields.io/github/stars/imrohittsingh-rs/squishurl?style=social)
![GitHub Forks](https://img.shields.io/github/forks/imrohittsingh-rs/squishurl?style=social)
![GitHub Issues](https://img.shields.io/github/issues/imrohittsingh-rs/squishurl)

[Live Demo](https://squishurl.vercel.app/) · [Report Bug](https://github.com/imrohittsingh-rs/squishurl/issues) · [Request Feature](https://github.com/imrohittsingh-rs/squishurl/issues)

</div>

---

## Features

| Feature | Description |
| --- | --- |
| **Link shortening** | Create 8-character short links with instant copy and redirect handling |
| **Temporary guest links** | Unauthenticated visitors can create one active link per IP that expires after 15 minutes |
| **QR codes** | Customize colors, toggle the centered SquishURL logo, and download 512x512 PNG QR codes |
| **Click analytics** | Recharts area (linear) and bar charts tracking clicks and unique IPs across `24h`, `7d`, `30d`, and all time |
| **Geo insights** | Automatic country, city, and continent tracking via Vercel (`x-vercel-ip-*`) and Cloudflare (`cf-ip*`) edge headers |
| **Breakdown cards & filters** | View short links, destinations, locations, devices, browsers, OS, referrers, and target domains with a searchable drill-down filter menu (`F` shortcut) |
| **Link management** | Search, sort, edit destination URLs, delete links, and view per-link visit logs from one dashboard |
| **CSV export** | Export filtered analytics visits including timestamps, IPs, locations, referrers, and user agents |
| **Authentication** | Email and password auth powered by Better Auth, with server-side redirect from `/`, `/login`, and `/signup` to `/dashboard` when signed in |

---

## Tech Stack

<div align="center">

![Tech Icons](https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,mongodb,vercel,github)

</div>

| Category | Tool |
| --- | --- |
| Framework | ![Next.js](https://img.shields.io/badge/Next.js_16.5.1-000000?logo=nextdotjs&logoColor=white) (App Router, Turbopack, Cache Components) |
| UI Library | ![React](https://img.shields.io/badge/React_19.3.1-20232A?logo=react&logoColor=61DAFB) |
| Language | ![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?logo=typescript&logoColor=white) |
| Styling | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?logo=tailwindcss&logoColor=white) (`@tailwindcss/turbopack`) |
| Auth | ![Better Auth](https://img.shields.io/badge/Better_Auth_1.7-000000) (`@better-auth/mongo-adapter`) |
| Database | ![MongoDB](https://img.shields.io/badge/MongoDB_7-47A248?logo=mongodb&logoColor=white) |
| Charts | ![Recharts](https://img.shields.io/badge/Recharts_3-2563EB) |
| Animation | ![Motion](https://img.shields.io/badge/Motion_15-111827) |
| QR Codes | `qrcode.react` 4 |
| Icons & Toasts | `react-icons` 5, `react-hot-toast` 2 |
| Linting | ESLint 10 with `eslint-config-next` 16.5.1 |
| Hosting | ![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white) |

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- A MongoDB database ([MongoDB Atlas](https://www.mongodb.com/atlas) or local MongoDB)

### 1. Clone and install

```bash
git clone https://github.com/imrohittsingh-rs/squishurl.git
cd squishurl
npm install
```

### 2. Configure environment variables

```bash
cp .env.sample .env
```

Fill in `.env`:

```env
BETTER_AUTH_SECRET=your-better-auth-secret
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
MONGODB_URI=your-mongodb-uri
NODE_ENV=development
```

> Do not set `NODE_ENV` manually in Vercel Environment Variables. Vercel manages it automatically at build and runtime.

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> Note: Geolocation headers (`x-vercel-ip-*` and `cf-ip*`) are only added by an edge/CDN proxy in production, so clicks made on `localhost` will not populate country, city, or continent fields.

### Useful scripts

```bash
npm run dev    # start development server
npm run build  # create production build with Turbopack
npm run start  # start production server
npm run lint   # run ESLint
```

---

## API Routes

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET`, `POST` | `/api/auth/[...all]` | Public | Better Auth authentication endpoints |
| `GET` | `/api/urls` | Required | List all links created by the signed-in user |
| `POST` | `/api/urls` | Optional | Create a short link (guest users limited to 1 active 15-minute link per IP) |
| `PATCH` | `/api/urls/[id]` | Required | Update a link's destination URL (owner only) |
| `DELETE` | `/api/urls/[id]` | Required | Delete a link (owner only) |
| `GET` | `/api/urls/analytics/[shortId]` | Required | Fetch full `visitedHistory` and total clicks (owner only) |
| `GET` | `/[shortId]` | Public | Record click metadata (IP, user agent, referer, geo headers) and redirect (`302`) |

---

## Project Structure

```text
public/
  images/         # Landing preview image, feature SVG illustrations, and default user avatar
  hero-bg.svg     # Landing hero background SVG
  hero-bg-grid.svg# Alternate hero grid background SVG
  logo.svg        # Vector brand logo and favicon
  radial-glow.svg # Auth and footer glow SVG
src/
  app/            # Next.js App Router pages, redirects, and API routes
    (main)/       # Landing, features, about, create-url, profile, privacy, terms
    [shortId]/    # Short link redirect and click/geo tracking handler
    api/          # Better Auth and URL CRUD/analytics endpoints
    dashboard/    # Authenticated dashboard with URL-synced tabs
    login/        # Login page
    signup/       # Sign-up page
  components/
    auth/         # AuthForm, LogoutButton
    dashboard/    # Sidebar, links, profile, and analytics/ subcomponents
    features/     # Landing feature grid and preview chart
    ui/           # Navbar, Footer, Hero, Button, Loader, modals
    urls/         # UrlCard, UrlStats, QRCodeModal, AnalyticsModal, CreateUrlForm
  lib/            # Auth, MongoDB singleton, geo extractor, validation, motion & hooks
  services/       # Frontend API client for URL and analytics requests
  types/          # Shared TypeScript types
```

---

## Contributing

Contributions are welcome. To contribute:

1. Fork the repository
2. Create a branch: `git checkout -b feat/my-change`
3. Make sure ESLint and the build pass: `npm run lint && npm run build`
4. Commit and push your branch
5. Open a pull request against `main`

---

## Connect

[![Live Demo](https://img.shields.io/badge/squishurl.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://squishurl.vercel.app/)
[![GitHub](https://img.shields.io/badge/imrohittsingh--rs/squishurl-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/imrohittsingh-rs/squishurl)

<div align="center">

Built by Rohit Singh

</div>
