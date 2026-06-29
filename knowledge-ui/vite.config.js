import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function githubPagesBase() {
  const repository = process.env.GITHUB_REPOSITORY;
  if (!process.env.GITHUB_ACTIONS || !repository) {
    return "./";
  }

  const [owner, repositoryName] = repository.split("/");
  const isAccountSite =
    repositoryName.toLowerCase() === `${owner.toLowerCase()}.github.io`;
  return isAccountSite ? "/" : `/${repositoryName}/`;
}

export default defineConfig({
  base: githubPagesBase(),
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
  },
});
