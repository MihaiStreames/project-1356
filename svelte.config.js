import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

const config = {
  preprocess: [vitePreprocess()],

  kit: {
    adapter: adapter(),
    // github pages serves from /project-1356/ subpath
    paths: {
      base: process.env.NODE_ENV === "production" ? "/project-1356" : "",
    },
  },
};

export default config;
