export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
        },
        screens: {
          sm: '100%',
          // md: "768px",
          lg: '1024px',
          xl: '1280px',
          '2xl': '1556px',
        },
      },
      colors: {
        primary: '#F9FD9E',
        secondary: '#F2F3F3',
        dark: '#050E13',
        secondaryDark: '#0B1E29',
        light: '#fff',
      },
      fontFamily: {
        Inter: ['Inter', 'sans-serif'],
        Alegreya: ['Alegreya Sans', 'serif'],
        Bricolage: ['Bricolage Grotesque', 'serif'],
        Poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
