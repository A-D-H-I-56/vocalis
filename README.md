# Vocalis - AI Voice Cloning Studio 🎙️

Vocalis is a production-ready, highly responsive frontend application built for AI voice cloning and text-to-speech generation. It provides a premium, "Dribbble-like" Red & Black UI with full Light/Dark mode support.

## 🚀 Features

- **Secure Authentication**: JWT-based Login and Signup screens with protected routing.
- **Voice Vault**: Upload `.wav` or `.mp3` samples to clone and save custom voice profiles.
- **Text-to-Speech Studio**: Select your cloned voices, type any text, and generate high-quality, downloadable audio.
- **Premium UI/UX**:
  - Designed with **Tailwind CSS v4**.
  - Advanced **Light / Dark Mode** transition managed seamlessly via **Zustand**.
  - Dynamic layouts (Grid / Flexbox) that are 100% mobile responsive.
  - Interactive states with elegant transitions and custom scrollbars.
- **Performance Optimized**: Code splitting with `React.lazy` and `<Suspense>` ensures pages load incredibly fast.
- **Form Handling & Feedback**: Integrated `react-toastify` for real-time success & error interactive alerts.

## 🛠️ Technology Stack

- **Framework**: React.js (via Vite)
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand (Theme Store)
- **Routing**: React Router v6
- **Network Requests**: Axios (with centralized JWT interceptors)
- **Icons**: Lucide React
- **UI Feedback**: React Toastify

## ⚙️ Local Development Setup

### 1. Prerequisites

Ensure you have [Node.js](https://nodejs.org) (v18+ recommended) installed.

### 2. Installation

Clone the repository and install the required dependencies:

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory and specify your backend API URL (optional, it falls back to a hosted HuggingFace space by default):

```env
VITE_API_URL=http://localhost:8000
```

### 4. Start the Dev Server

Run the Vite development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Building for Production

To create an optimized production build, run:

```bash
npm run build
```

This will output minified, code-split assets into the `dist` folder, which can be easily deployed to Vercel, Netlify, or any static hosting service.

## 🎨 Theme Customization

The app uses an explicit `dark:` class variant configured for Tailwind CSS v4 in `src/index.css`. The global state for the theme (Light/Dark preferences stored in `localStorage`) is efficiently managed in `src/store/themeStore.js`. The primary brand colors utilize Tailwind's standard `red-600` and `zinc-900` palettes.
