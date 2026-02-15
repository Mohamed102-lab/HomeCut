/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: "#1E3A34", // Dark Green
                secondary: "#E09F3E", // Gold/Orange
                background: "#F5F5F5",
                text: "#1F2937",
                muted: "#6B7280",
            }
        },
    },
    plugins: [],
}
