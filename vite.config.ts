import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // shadcn-style "@/..." imports resolve to src/
    alias: { "@": "/src" },
  },
  server: {
    host: "127.0.0.1",
  },
});
