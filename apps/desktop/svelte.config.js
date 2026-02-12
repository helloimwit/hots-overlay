import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = dirname(fileURLToPath(import.meta.url));

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    alias: {
      "@hots/core": resolve(rootDir, "../../packages/core/src/index.ts"),
      "@hots/sdk": resolve(rootDir, "../../packages/sdk/src/index.ts"),
      "@hots/meta-madness": resolve(rootDir, "../meta-madness/src/index.ts")
    },
    adapter: adapter({
      fallback: "index.html"
    })
  }
};

export default config;
