import { defineConfig } from "vite"
import { resolve } from "path"

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "templates/about-me.html"),
        blog: resolve(__dirname, "templates/blog-post.html"),
      },
    },
  },
})