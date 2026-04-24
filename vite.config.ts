import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    watch: {
      usePolling: true,
      interval: 300
    }
  },
  test: {
    environment: "jsdom",
    globals: true
  }
});
