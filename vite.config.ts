import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  base: "/MechanicsDrill/",
  plugins: [
    tailwindcss(),
    {
      name: "exercise-guide",
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          const prefix = server.config.base + "guide/";
          if (request.url?.split("?")[0] === prefix)
            request.url =
              prefix + "index.html" + request.url.slice(prefix.length);
          next();
        });
      },
    },
  ],
  server: {
    watch: {
      ignored: ["**/.local/**", "**/.playwright-cli/**", "**/docs/assets/**"],
    },
  },
});
