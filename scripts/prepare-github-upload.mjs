/**
 * Writes ../relighting-diffusion-website-upload/ — a copy of this project without
 * node_modules, dist, .astro, or .git — for drag-and-drop upload to GitHub’s web UI.
 */
import { cpSync, rmSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, "..");
const uploadRoot = join(projectRoot, "..", "relighting-diffusion-website-upload");

const SKIP_TOP = new Set(["node_modules", "dist", ".astro", ".git"]);

function shouldCopySource(src) {
  const rel = relative(projectRoot, src);
  if (!rel || rel === ".") return true;
  const first = rel.split(sep)[0];
  return !SKIP_TOP.has(first);
}

rmSync(uploadRoot, { recursive: true, force: true });
mkdirSync(uploadRoot, { recursive: true });

cpSync(projectRoot, uploadRoot, {
  recursive: true,
  filter: (src) => shouldCopySource(src),
});

const note = `GitHub web upload bundle (no node_modules, dist, .astro, .git)

Target repository: https://github.com/nishitanand/relighting-diffusion-website

Upload everything inside this folder to the repo root (⌘⇧. in Finder to show hidden files so .github and .gitignore appear).

Then: Settings → Pages → Build and deployment → Source: GitHub Actions.

Regenerate this folder from the dev project:
  cd learning-illumination-control-web && npm run prepare-github-upload
`;

writeFileSync(join(uploadRoot, "GITHUB-WEB-UPLOAD.txt"), note, "utf8");
console.log(`Wrote scrubbed copy to:\n  ${uploadRoot}`);
