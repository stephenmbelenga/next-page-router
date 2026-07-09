# 🏔️ The Wild Oasis

A modern luxury cabin booking platform offering serene getaways in the heart of the Italian Dolomites. Built with Next.js and React, featuring a beautiful user experience with seamless cabin discovery and reservation capabilities.

## ✨ Features

- 🏠 **Browse Luxury Cabins** - Discover our curated collection of high-end cabins with stunning mountain views
- 🖼️ **Detailed Cabin Information** - View comprehensive cabin details, amenities, and pricing
- 📧 **Contact Form** - Get in touch with our team for inquiries and special requests
- 🎨 **Responsive Design** - Optimized for all devices with a polished, modern interface
- 🔍 **Fast Performance** - Built on Next.js with static generation for lightning-fast load times
- 🌙 **Dark Theme** - Beautiful dark-themed UI perfect for a luxury brand

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) - React framework with Pages Router
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Backend**: [Supabase](https://supabase.com/) - Open-source Firebase alternative for database and auth
- **Icons**: [Heroicons](https://heroicons.com/) - Beautiful hand-crafted SVG icons
- **React**: v18 with modern hooks and best practices

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm installed
- Supabase account and project setup
- Environment variables configured

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd next-page-router
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:
   Create a `.env.local` file with your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
├── pages/                  # Next.js pages and routes
│   ├── index.js           # Home page with hero section
│   ├── cabins.js          # Cabin listing page (SSG)
│   ├── cabins/[cabinId].js # Dynamic cabin detail page
│   ├── about.js           # About page
│   ├── contact.js         # Contact page
│   └── api/               # API routes
│       └── contact.js     # Contact form submission endpoint
├── components/            # Reusable React components
│   ├── CabinList.js       # Cabin listings
│   ├── CabinCard.js       # Individual cabin card
│   ├── CabinView.js       # Cabin detail view
│   ├── Header.js          # Header component
│   ├── Navigation.js      # Navigation menu
│   ├── Logo.js            # Brand logo
│   └── TextExpander.js    # Expandable text component
├── lib/                   # Utility and helper functions
│   ├── data-service.js    # Supabase data fetching
│   └── supabase.js        # Supabase client configuration
├── styles/                # Global styles
│   └── globals.css        # Tailwind CSS and global styles
└── public/                # Static assets
```

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 🏗️ How It Works

### Static Site Generation (SSG)

The cabins page uses Next.js `getStaticProps` for optimal performance, pre-rendering cabin listings at build time.

### Dynamic Routes

Individual cabin pages are generated dynamically using `[cabinId].js`, allowing users to explore specific cabin details.

### API Routes

Contact form submissions are handled via API routes, providing a secure backend for form processing.

## 🚢 Deployment

Deploy easily to [Vercel](https://vercel.com) (recommended for Next.js):

1. Push your code to a Git repository (GitHub, GitLab, Bitbucket)
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy with a single click

Vercel automatically optimizes your Next.js app and provides edge computing capabilities.

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Vercel Deployment Guide](https://vercel.com/docs/frameworks/nextjs)

## 📄 License

This project is for educational purposes only.
