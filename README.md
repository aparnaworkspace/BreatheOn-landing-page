# BreatheOn

A mindful breathing companion landing page with a calm, spacious aesthetic.

## Features

- Soft gradients and minimal UI design
- Breathing animations that feel natural and calming
- Poetic, centered text sections
- Smooth fade-in and floating animations
- Responsive design

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up Supabase:
   - Create a Supabase project at [supabase.com](https://supabase.com)
   - Create a table named `waitlist` with the following columns:
     - `id` (uuid, primary key, auto-generated)
     - `name` (text)
     - `email` (text)
     - `message` (text, nullable)
     - `created_at` (timestamp, auto-generated)
   - Copy your project URL and anon key
   - Create a `.env` file in the root directory:
     ```
     VITE_SUPABASE_URL=your_supabase_project_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Supabase (for waitlist form)
- Custom breathing animations

