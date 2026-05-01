import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  server: {
    open: "/dashboard.html",
  },
  preview: {
    open: "/dashboard.html",
  },
  build: {
    rollupOptions: {
      input: {
        dashboard:   resolve(__dirname, "dashboard.html"),
        repo:        resolve(__dirname, "repo.html"),
        pr:          resolve(__dirname, "pr.html"),
        issue:       resolve(__dirname, "issue.html"),
        prs:         resolve(__dirname, "prs.html"),
        issues:      resolve(__dirname, "issues.html"),
        deployment:  resolve(__dirname, "deployment.html"),
        deployments: resolve(__dirname, "deployments.html"),
      },
    },
  },
});
