import { defineConfig } from "vite";
import { fresh } from "@fresh/plugin-vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    fresh({
      ignore: [
        /blog\.db/,
      ],
    }),
    tailwindcss(),
  ],
  server: {
    watch: {
      ignored: [
        /blog\.db/,
      ],
    },
  },
});
