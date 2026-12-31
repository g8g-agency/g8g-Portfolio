/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Universal Brand System (RGB channel tokens support Tailwind /opacity modifiers)
        'brand-orange': 'rgb(var(--rgb-brand-orange) / <alpha-value>)',
        'brand-burnt': 'rgb(var(--rgb-brand-burnt) / <alpha-value>)',
        'brand-sunlight': 'rgb(var(--rgb-brand-sunlight) / <alpha-value>)',
        'brand-cream': 'rgb(var(--rgb-brand-cream) / <alpha-value>)',
        'ink': 'rgb(var(--rgb-ink) / <alpha-value>)',
        'soft-white': 'rgb(var(--rgb-soft-white) / <alpha-value>)',
        'warm-grey': 'rgb(var(--rgb-warm-grey) / <alpha-value>)',
        'border-warm': 'rgb(var(--rgb-border-warm) / <alpha-value>)',

        // Semantic Surfaces & Text
        'bg-primary': 'rgb(var(--rgb-soft-white) / <alpha-value>)',
        'bg-secondary': 'rgb(var(--rgb-brand-cream) / <alpha-value>)',
        'bg-card': '#FFFFFF',
        'bg-subtle': 'rgb(var(--rgb-soft-white) / <alpha-value>)',
        'bg-tint': 'rgb(var(--rgb-brand-cream) / <alpha-value>)',

        'text-primary': 'rgb(var(--rgb-ink) / <alpha-value>)',
        'text-muted': 'rgb(var(--rgb-warm-grey) / <alpha-value>)',
        'border-subtle': 'rgb(var(--rgb-border-warm) / <alpha-value>)',
        'border-light': 'rgb(var(--rgb-border-warm) / <alpha-value>)',

        // Compatible Brand Aliases
        'orange-primary': 'rgb(var(--rgb-brand-orange) / <alpha-value>)',
        'orange-bright': 'rgb(var(--rgb-brand-sunlight) / <alpha-value>)',
        'orange-deep': 'rgb(var(--rgb-brand-burnt) / <alpha-value>)',
        'orange-rust': '#A83000',
        'cream': 'rgb(var(--rgb-brand-cream) / <alpha-value>)',
        'ivory': 'rgb(var(--rgb-soft-white) / <alpha-value>)',
        'accent': 'rgb(var(--rgb-brand-orange) / <alpha-value>)',
        'accent-hover': 'rgb(var(--rgb-brand-burnt) / <alpha-value>)',
        'dark-pill': 'rgb(var(--rgb-ink) / <alpha-value>)',
      },
      backgroundImage: {
        'brand-hero': 'var(--gradient-brand-hero)',
        'brand-accent': 'var(--gradient-brand-accent)',
        'cream-surface': 'var(--gradient-cream-surface)',
      },
      fontFamily: {
        condensed: ['var(--font-display)', '"Barlow Condensed"', 'sans-serif'],
        display: ['var(--font-display)', '"Barlow Condensed"', 'sans-serif'],
        body: ['var(--font-body)', 'Manrope', 'sans-serif'],
      },
      fontSize: {
        'hero-display': ['var(--text-hero)', { lineHeight: '0.90', letterSpacing: '-0.02em' }],
        'display-2xl': ['var(--text-section)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
        'display-xl': ['clamp(2.25rem, 4.5vw, 4.5rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'display-lg': ['var(--text-subheading)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'metric': ['var(--text-metric)', { lineHeight: '0.96', letterSpacing: '-0.025em' }],
        'nav': ['var(--text-nav)', { lineHeight: '1.3' }],
        'label': ['var(--text-label)', { lineHeight: '1.2', letterSpacing: '0.16em' }],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'card': 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        'pill': 'var(--shadow-pill)',
      },
      screens: {
        xs: '360px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease forwards',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: 0, transform: 'translateY(12px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
