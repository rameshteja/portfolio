// tailwind.config.mjs
export default {
  theme: {
    extend: {
      colors: {
        lightHover: '#fcf4ff',       // [web:21]
        darkHover: '#2a004a',        // [web:21]
        darkTheme: '#11001F',        // [web:21]
      },
      fontFamily: {
        outfit: ["var(--font-outfit)", "sans-serif"],   // [web:21][web:33]
        ovo: ["var(--font-ovo)", "serif"],              // [web:21][web:33]
      },
      boxShadow: {
        black: '4px 4px 0 #000',    // [web:21]
        white: '4px 4px 0 #fff',    // [web:21]
      },
      gridTemplateColumns: {
        auto: 'repeat(auto-fit, minmax(200px, 1fr))',   // [web:21]
      }
    },
  },
  // No 'darkMode' or 'Plugin' key needed in Tailwind CSS v4 [web:21][web:30][web:33]
};
