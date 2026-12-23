/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            // Tablets use the mobile design; the desktop layout starts at 1024px.
            screens: {
                md: "1024px",
            },
        },
    },
    plugins: [],
};