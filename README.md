# Avery Stone Realty

A premium, responsive lead-generation landing page for a fictional Austin luxury real estate advisor. Built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- Full-screen luxury hero with strong viewing and property-detail CTAs
- Detailed featured residence presentation and editorial image gallery
- Property specifications, neighborhood highlights, and location context
- Agent introduction, service differentiators, and social proof
- Responsive client testimonials and accessible FAQ accordion
- Buyer/seller lead form with name, email, phone, budget, and message fields
- Client-side form confirmation state for a polished demo experience
- Sticky responsive navigation, mobile menu, smooth scrolling, and hover effects
- SEO-ready metadata and optimized responsive images via `next/image`
- Fully responsive layouts for mobile, tablet, and desktop

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Production Build

```bash
npm run build
npm start
```

## Project Structure

```text
app/
  globals.css       Global styles and Tailwind component utilities
  layout.tsx        Site metadata and shared layout
  page.tsx          One-page real estate landing page
components/
  Footer.tsx        Site footer
  Header.tsx        Sticky responsive navigation
  Icons.tsx         Lightweight reusable SVG icons
  LeadForm.tsx      Interactive buyer/seller inquiry form
```

## Notes

The property, agent, statistics, testimonials, contact details, and license number are fictional and included for demonstration. Photography is loaded from Unsplash. For a production launch, connect the inquiry form to a CRM, form service, or server action and replace the placeholder business details with the client's verified information.
