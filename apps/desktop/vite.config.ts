import path from "node:path";
import { defineConfig } from "vite";
import { sveltekit } from "@sveltejs/kit/vite";

export default defineConfig({
  plugins: [sveltekit()],
  resolve: {
    alias: {
      "@hots/core": path.resolve(__dirname, "../../packages/core/src/index.ts"),
      "@hots/sdk": path.resolve(__dirname, "../../packages/sdk/src/index.ts"),
      "@hots/meta-madness": path.resolve(__dirname, "../meta-madness/src/index.ts")
    }
  }
});
