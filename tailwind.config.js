module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(198, 92%, 52%)',
        accent: 'hsl(48, 100%, 50%)',
        bg: 'hsl(210, 36%, 98%)',
        surface: 'hsl(210, 36%, 100%)',
        'text-default': 'hsl(210, 23%, 16%)',
        'text-muted': 'hsl(210, 15%, 42%)',
        border: 'hsl(210, 23%, 90%)',
      },
      spacing: {
        sm: '8px',
        md: '12px',
        lg: '20px',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(210, 15%, 42%, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'scale-in': 'scaleIn 0.15s ease-out',
      },
    },
  },
  plugins: [],
}
