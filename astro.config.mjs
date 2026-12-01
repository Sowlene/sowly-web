import { defineConfig } from "astro/config";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base = repositoryName && repositoryName !== "sowlene.github.io"
  ? `/${repositoryName}`
  : "/";

export default defineConfig({
  site: "https://sowlene.github.io",
  base,
  output: "static",
});
