/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./components/**/*.{js,vue,ts}",
        "./layouts/**/*.vue",
        "./pages/**/*.vue",
        "./plugins/**/*.{js,ts}",
        "./app.vue",
        "./error.vue",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Quicksand', 'sans-serif'],
            },
            colors: {
                primary: '#FF6B6B', // Coral Red
                secondary: '#4ECDC4', // Mint Teal
                accent: '#FFE66D', // Soft Yellow
                background: '#F7FFF7', // Off-white/Mint tint
                dark: '#292F36',
            }
        },
    },
    plugins: [],
}
