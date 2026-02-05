# Mazaber - Ethiopian Digital Solutions

A modern Next.js website for Mazaber (mazaber.et), an Ethiopian digital solutions company.

## Features

- Modern, responsive design built with Next.js 14 and Tailwind CSS
- Server-side rendering for optimal SEO
- Mobile-first responsive layout
- Clean, professional UI with Ethiopian identity

## Pages

- **Home** - Hero section, services overview, stats, and call-to-action
- **About** - Company mission, vision, values, and team information
- **Services** - Detailed service offerings with features
- **Contact** - Contact form and company information

## Tech Stack

- [Next.js 14](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Lucide React](https://lucide.dev/) - Icons

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout with header/footer
│   ├── page.tsx         # Homepage
│   ├── about/
│   │   └── page.tsx     # About page
│   ├── services/
│   │   └── page.tsx     # Services page
│   └── contact/
│       └── page.tsx     # Contact page
├── components/
│   ├── Header.tsx       # Navigation header
│   └── Footer.tsx       # Site footer
├── public/              # Static assets
└── ...config files
```

## Contact

- Website: [mazaber.et](https://mazaber.et)
- Email: info@mazaber.et
- Location: Addis Ababa, Ethiopia
