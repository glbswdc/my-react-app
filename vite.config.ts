import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    // 1. 部署基础路径：部署在域名根目录用 '/'，部署在子路径改成 '/子路径名/'
    base: "/",
    build: {
        // 2. 生产环境移除 console.log（可选）
        minify: "terser",
    },
});
