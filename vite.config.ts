import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vuetify from "vite-plugin-vuetify";

export default defineConfig({
  plugins: [
    vue(),
    vuetify({ autoImport: true, styles: { configFile: "src/scss/vuetify/settings.scss" } }), // autoImport enabled by default
  ],
  clearScreen: false,
  optimizeDeps: {
    // Vuetify 4 stacks overlays through a shared singleton; pre-bundle the overlay modules together so dev mode
    // does not create two instances (https://vuetifyjs.com/en/getting-started/upgrade-guide/#vite-overlay-z-index-in-dev-mode).
    include: [
      "vuetify/components/VOverlay",
      "vuetify/components/VDialog",
      "vuetify/components/VMenu",
      "vuetify/components/VSelect",
      "vuetify/components/VTooltip",
    ],
  },
  server: {
    port: 8080,
  },
  preview: {
    port: 8080,
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
    extensions: [".mjs", ".js", ".ts", ".vue", ".jsx", ".tsx", ".json"],
  },
  build: {
    rolldownOptions: {
      output: {
        manualChunks,
      },
    },
  },
});

function manualChunks(id: string) {
  if (id.includes("node_modules/vuetify")) {
    return "vuetify";
  }
  if (id.includes("node_modules/chartjs") || id.includes("node_modules/chart.js") || id.includes("node_modules/vue-chartjs")) {
    return "chartjs";
  }
  if (id.includes("node_modules/vue-country-flag-next")) {
    return "vue-country-flag-next";
  }
  if (id.includes("node_modules/vue")) {
    return "vue";
  }
  if (id.includes("node_modules/@tiptap") || id.includes("node_modules/prosemirror")) {
    return "tiptap";
  }
  return null;
}
