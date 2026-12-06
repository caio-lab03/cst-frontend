import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Mesmo alias do tsconfig ("@/*" → "./src/*").
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
