// import { breakpoints, colors } from "./libs/themes/themeMantine";
// import tailwindPresetMantine from "tailwind-preset-mantine";
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // presets: [
  //   tailwindPresetMantine({
  //     mantineBreakpoints: breakpoints,
  //     mantineColors: colors,
  //   }),
  // ],
  theme: {
    maxWidth: {
      "8xl": "1440px",
    },
    extend: {
      colors: {
        dark: "#2A2A2A",
        primary: "#2583D2",
        secondary: "#D1DDE9",
        tertiary: "#B1B1B1",
        accent: "#558135",
        white: "#fff",
        "dirty-white": "#FAFAFA",
        "brand-red": "#EB001B",
        "dark-gray": "#6A6A6A",
        "brand-gray": "#868686",
      },
      boxShadow: {
        card: "0px 42.245px 11.969px 0px rgba(166, 166, 166, 0.00), 0px 26.755px 10.561px 0px rgba(166, 166, 166, 0.01), 0px 14.786px 9.153px 0px rgba(166, 166, 166, 0.05), 0px 7.041px 7.041px 0px rgba(166, 166, 166, 0.09), 0px 1.408px 3.52px 0px rgba(166, 166, 166, 0.10)",
        light:
          "0px 128.553px 36.155px 0px rgba(228, 228, 228, 0.00), 0px 83.024px 33.477px 0px rgba(228, 228, 228, 0.01), 0px 46.868px 28.121px 0px rgba(228, 228, 228, 0.05), 0px 20.086px 20.086px 0px rgba(228, 228, 228, 0.09), 0px 5.356px 10.713px 0px rgba(228, 228, 228, 0.10)",
        "subs-radio-unselected":
          "0px 128.553px 36.155px 0px rgba(228, 228, 228, 0.00), 0px 83.024px 33.477px 0px rgba(228, 228, 228, 0.01), 0px 46.868px 28.121px 0px rgba(228, 228, 228, 0.05), 0px 20.086px 20.086px 0px rgba(228, 228, 228, 0.09), 0px 5.356px 10.713px 0px rgba(228, 228, 228, 0.10);",
        "subs-radio-selected":
          "0px 322px 90px 0px rgba(33, 33, 33, 0.00), 0px 206px 82px 0px rgba(33, 33, 33, 0.01), 0px 116px 70px 0px rgba(33, 33, 33, 0.02), 0px 52px 52px 0px rgba(33, 33, 33, 0.03), 0px 13px 28px 0px rgba(33, 33, 33, 0.04);",
        "ratings-card":
          "0px 60px 17px 0px rgba(166, 166, 166, 0.00), 0px 38px 15px 0px rgba(166, 166, 166, 0.01), 0px 21px 13px 0px rgba(166, 166, 166, 0.05), 0px 10px 10px 0px rgba(166, 166, 166, 0.09), 0px 2px 5px 0px rgba(166, 166, 166, 0.10)",
        "reviews-card":
          "0px 60px 17px 0px rgba(166, 166, 166, 0.00), 0px 38px 15px 0px rgba(166, 166, 166, 0.01), 0px 21px 13px 0px rgba(166, 166, 166, 0.05), 0px 10px 10px 0px rgba(166, 166, 166, 0.09), 0px 2px 5px 0px rgba(166, 166, 166, 0.10)",
      },
      borderRadius: {
        huge: "42px",
      },
      backgroundImage: {
        "home-gradient": `linear-gradient(180deg, rgba(0,0,0,0.00) 39.35%, rgba(0,0,0,0.20) 60.58%),
                         linear-gradient(180deg, rgba(0,0,0,0.00) 63.21%, rgba(0,0,0,0.20) 76.09%),
                         url('/images/home/home-bg.webp') lightgray -6.481px -12.053px / 140.031% 109.419% no-repeat`,
        "home-gradient-lg": `linear-gradient(180deg, rgba(0,0,0,0.00) 39.35%, rgba(0,0,0,0.20) 60.58%),
                            linear-gradient(180deg, rgba(0,0,0,0.00) 63.21%, rgba(0,0,0,0.20) 76.09%),
                            url('/images/home/home-bg.webp')`,
      },
      height: {
        "screen-header": "calc(100vh - 100px)",
        "screen-header-lg": "calc(100vh - 135px)",
      },
    },
  },
  plugins: [],
};
export default config;
