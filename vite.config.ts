import { defineConfig } from "vite";
import acktoComponentTagger from "@dyad-sh/react-vite-component-tagger";
import react from "@vitejs/plugin-react-swc";
import { nitro } from "nitro/vite";
import path from "path";

export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  // `nitro()` must stay LAST. It installs an SPA fallback, and ahead of Vite's
  // module-transform middleware that fallback swallows /src/*.tsx, /@vite/client
  // and /@react-refresh, answering index.html and breaking the preview.
  plugins: [acktoComponentTagger(), react(), nitro()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
