import { defineConfig } from "vite";

export default defineConfig({
  base: "./", // lets the built site work from any folder or host
  server: {
    open: true, // opens the browser when you run npm run dev
    host: true  // also shows a network address so you can test on your phone
  }
});
