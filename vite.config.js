import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
export default defineConfig({
    plugins: [react(), tsconfigPaths()],
    server: {
        port: 3000, // opsional, ubah port default
        open: true, // auto buka browser saat run "vite"
    },
    build: {
        outDir: "dist",
        sourcemap: true, // opsional: untuk debugging
    },
});
