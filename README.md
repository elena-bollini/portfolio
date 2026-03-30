# Portfolio Website

A modern portfolio website built with Next.js, TypeScript, and Tailwind CSS for showcasing web development projects and skills.

## Features

- **Responsive Design**: Optimized for all devices using Tailwind CSS
- **TypeScript**: Type-safe development
- **Next.js App Router**: Modern React framework with server-side rendering
- **Personal Introduction**: Section for CV-based bio
- **Projects Gallery**: Showcase of development projects
- **SEO Optimized**: Built-in Next.js SEO features

## Getting Started

### Prerequisites

- Node.js 18.18.0 or later
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Home page with intro and gallery
│   └── globals.css   # Global styles
public/               # Static assets
```

## Customization

- Update personal information in `src/app/page.tsx`
- Add project details in the `projects` array
- Replace placeholder images in `public/`
- Modify styles in `src/app/globals.css`

## Build

```bash
npm run build
```

## Deployment

Deploy to Vercel, Netlify, or any platform supporting Next.js.

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- ESLint
