import { theme } from "antd";

const config = {
  plugins: ["@tailwindcss/postcss"],
  theme: {
    extend: {
      colors: {
        ...theme.token,
      },
    },
  },
};

export default config;
