import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'love-pink': '#FF6B9D',
                'love-purple': '#C44569',
                'love-blue': '#4834DF',
                'love-gold': '#FFC312',
                'love-rose': '#FF5E78',
            },
            fontFamily: {
                'lovers': ['Pacifico', 'cursive'],
                'story': ['Quicksand', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
export default config
