# 💖 RakhiSurprise — Digital Celebration Portal

> A premium, personalized digital experience portal designed to celebrate the beautiful bond of Raksha Bandhan (Rakhi) between brothers and sisters. Share letters, photos, and virtual interactive gifts wrapped in cinematic vector animations.

---

## ✨ Features

- **🪄 Step-by-Step Surprise Wizard**: A highly polished multi-step creation stepper where users can preview their creation dynamically.
- **🎨 5 Cinematic Vector Rakhi Styles**:
  - `Classic`: Warm traditional tones with elegant threads.
  - `Golden`: Shimmering luxury vector layout with metallic accents.
  - `Floral`: Natural, soft petals and spring vibes.
  - `Fun`: Playful, modern emojis and bright shapes.
  - `Magical`: Cosmic swirls and sparkling details.
- **🎁 Virtual Gift Unwrapping**: Interactively unwrap items like flowers, chocolates, sister/brother awards, crowns, mystery boxes, or wish stars.
- **📸 Polaroid Memory Album**: Dynamic polaroid card stack animating through personal memories and shared photos.
- **💌 Serif Personal Letters**: Authentic physical-envelope simulation with sliding letter reveal animations.
- **⚙️ Configurable Storage Backend**: Supports standard local file uploads with an automatic fallback mechanism to Cloudinary for cloud deployments.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [Next.js 16.3.2 (App Router)](https://nextjs.org/) (built with React 19)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with a curated warm design system palette.
- **Database**: [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/) for reliable document persistence.
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for micro-interactions, spring layouts, and transition animations.
- **Effects**: [Canvas Confetti](https://github.com/catdad/canvas-confetti) for celebration moments.
- **Validations**: [Zod](https://zod.dev/) schemas protecting both client wizard states and API routes.

---

## 🗺️ User Experience Flow

```mermaid
graph TD
    A[Homepage] -->|Start Creating| B(1. Choose Sibling Type)
    B --> C(2. Creator & Recipient Names)
    C --> D(3. Personal Message / Letter)
    D --> E(4. Choose Rakhi Style)
    E --> F(5. Pick Virtual Gift)
    F --> G(6. Upload Memories / Photo Stack)
    G --> H(7. Preview / Verify & Publish)
    H -->|Saves to MongoDB| I[Unique Shareable URL]
    I -->|WhatsApp / SMS| J[Recipient Journey]
    J --> K[1. Animated Envelope Opening]
    K --> L[2. Letter Read-through]
    L --> M[3. Rakhi Reveal Animation]
    M --> N[4. Interactive Gift Unboxing]
    N --> O[5. Polaroid Album Slideshow]
```

---

## 📂 Project Structure

```text
rakhi/
├── public/                 # Static assets and local upload storage
│   └── uploads/            # Default destination for local file uploads
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── surprises/  # MongoDB GET, POST, and PUBLISH endpoints
│   │   │   └── upload/     # Media handler (Cloudinary/Local)
│   │   ├── create/         # Step-by-step Wizard creator interface
│   │   ├── surprise/       # The personalized Recipient Journey page
│   │   ├── globals.css     # Tailwind v4 configuration & base styles
│   │   └── layout.tsx      # Root styling & fonts configuration
│   ├── components/
│   │   ├── animations/     # Vector Rakhi design component modules
│   │   ├── gifts/          # Virtual Gift wrapping/unboxing elements
│   │   ├── memories/       # Polaroid Memory Stack logic
│   │   ├── surprise/       # Envelope & letter reveal wrapper
│   │   └── ui/             # Reusable interactive components
│   ├── lib/
│   │   ├── mongodb.ts      # Mongoose connector utility
│   │   ├── slug.ts         # URL-safe unique slug generation logic
│   │   ├── upload-service.ts # Configurable media upload strategies
│   │   └── validations.ts  # Zod schema definitions
│   └── models/
│       └── Surprise.ts     # Mongoose schema for surprises database model
└── next.config.ts          # Next.js configurations
```

---

## 🎨 Theme & Palette Reference

The visual identity is based on a **warm, celebratory palette** defined in `src/app/globals.css`:

| Token | Color | Value | Description |
| :--- | :---: | :--- | :--- |
| `--color-primary-red` | 🔴 | `#C1121F` | Primary interactive brand red |
| `--color-deep-crimson` | 🍷 | `#780000` | Deep contrast red for hover/active states |
| `--color-wine-red` | 🍇 | `#5C0011` | Dark typography header color |
| `--color-soft-rose` | 🌸 | `#FFE5E8` | Light pink background badge alerts |
| `--color-warm-ivory` | 🍦 | `#FFF9F6` | Default app background color |
| `--color-gold` | 🌟 | `#D4AF37` | Rakhi accents and shimmer animations |

---

## 🚀 Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/nittinbhagaaat/rakhi.git
cd rakhi
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup environment variables
Create a `.env` file in the root directory (based on `.env.example`):
```ini
# MongoDB Connection URI
MONGODB_URI=mongodb://localhost:27017/rakhi-surprise

# Base URL for sharing links
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Media Upload Configuration
# Options: 'local' or 'cloudinary'
UPLOAD_PROVIDER=local

# Required if using Cloudinary
UPLOAD_PROVIDER_CLOUD_NAME=your_cloud_name
UPLOAD_API_KEY=your_cloudinary_api_key
UPLOAD_API_SECRET=your_cloudinary_api_secret
```

### 4. Running the application
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (or the port specified by the terminal) to view the portal.

### 5. Production Build
```bash
npm run build
npm start
```

---

## 🛡️ License

This project is private and proprietary. All rights reserved.
