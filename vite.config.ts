import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages project site: served at /<repo-name>/. Change if the repo is not "portfolio"
// (use "/" for a <username>.github.io repo).
export default defineConfig({
  base: "/portfolio/",
  plugins: [react(), tailwindcss()],
  // Changes every build; appended to the resume link so browsers never show a cached old PDF.
  define: { __BUILD_ID__: JSON.stringify(Date.now().toString(36)) },
});
