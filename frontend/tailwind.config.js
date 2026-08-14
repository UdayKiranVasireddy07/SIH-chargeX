/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#050914',         
        panel: '#0D1726',       
        'panel-2': '#111E30',   
        line: '#20344A',        
        'line-2': '#182A3C',    
        chalk: '#F8FAFC',       
        mist: '#B8C5D6',        
        fog: '#7F91A7',         
        quantum: '#45D7FF',     
        'quantum-dim': '#2E5A78', 
        violet: '#8B7CFF',      
        teal: '#2DD4BF',        
        amber: '#FBBF24',       
        rose: '#FB7185',        
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      keyframes: {
        'pulse-node': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.4 },
        }
      },
      animation: {
        'pulse-node': 'pulse-node 1.1s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}