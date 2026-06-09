import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

const securityHeaders = {
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    host: "127.0.0.1",
    port: 3000,
    strictPort: false,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: false,
  },
  build: {
    sourcemap: false,
  },
  plugins: [
    tanstackStart({
      server: { entry: "server" },
    }),
    viteReact(),
    tailwindcss(),
    nitro({
      routeRules: {
        "/**": { headers: securityHeaders },
        "/assets/**": {
          headers: { ...securityHeaders, "Cache-Control": "public, max-age=31536000, immutable" },
        },
        "/favicon.svg": {
          headers: { ...securityHeaders, "Cache-Control": "public, max-age=86400" },
        },
        "/og-image.svg": {
          headers: { ...securityHeaders, "Cache-Control": "public, max-age=86400" },
        },
      },
    }),
  ],
});
