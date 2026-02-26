# Setveni Koledar – Landing Page

A modern, responsive landing page for the **Setveni Koledar** (Sowing Calendar) mobile app, built with React and Vite.

## Overview

This site introduces the Setveni Koledar app, provides a link to the App Store, and hosts the Privacy Policy page (required for app submission). Content is available in **Slovenian** and **English** via a language toggle on both the landing and privacy pages.

## Features

- **Design**: Dark green theme with cream text and green accents, aligned with the app icon (calendar and sprout).
- **Responsive layout**: Works on desktop, tablet, and mobile.
- **Two routes**:
  - Landing page (`/`)
  - Privacy Policy (`/privacy`)
- **Bilingual (SL/EN)**: Landing copy and full privacy policy in Slovenian and English.
- **React Router**: Client-side routing.
- **CSS**: Gradients, flexbox, grid, and light animations.

## Tech Stack

- **React 19.1.1** – UI
- **React Router DOM** – Routing
- **Vite 7.1.2** – Build and dev server
- **CSS3** – Styling (gradients, flexbox, grid)

## Getting Started

### Prerequisites

- Node.js (v20 or higher recommended)
- npm

### Installation

1. Clone the repo and go to the project folder:
   ```bash
   cd Setveni_Koledar_landing_page
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.

### Build for Production

```bash
npm run build
```

Output is in the `dist` directory.

### Deploy (GitHub Pages)

The project is set up for GitHub Pages with `gh-pages`. After configuring the repo remote and `homepage` in `package.json` if needed:

```bash
npm run deploy
```

## Project Structure

```
src/
├── assets/
│   └── app-icon.png          # App icon (also in public/ for favicon)
├── components/
│   ├── LandingPage.jsx       # Landing page
│   ├── LandingPage.css
│   ├── PrivacyPolicy.jsx     # Privacy policy (SL + EN)
│   └── PrivacyPolicy.css
├── App.jsx                   # App and routes
├── App.css
├── index.css                 # Global styles
└── main.jsx                  # Entry point
public/
└── app-icon.png              # Favicon
```

## Customization

- **App icon**: Replace `src/assets/app-icon.png` and `public/app-icon.png` to change the hero icon and favicon.
- **Colours**: Edit the green/cream palette in `LandingPage.css` and `PrivacyPolicy.css`.
- **Privacy policy**: Update the text in `PrivacyPolicy.jsx` (both `sl` and `en` in the `content` object).
- **App Store link**: Set the `href` on the App Store button in `LandingPage.jsx` when the app is live.

## App Information

**Setveni Koledar** – *"Ugodni časi za setev – na dlani!"* / *"Favourable sowing times – at your fingertips!"*

Lunar sowing calendar app:

- Favourable days for sowing, planting, and pruning (based on the lunar calendar)
- Lunar calendar for gardening and farming
- Reminders for favourable sowing times

## Developer

Enej Licina

## License

This project is private and proprietary.
