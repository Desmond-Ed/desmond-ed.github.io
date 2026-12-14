import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const root = process.cwd();
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

async function main() {
  await build({
    root,
    logLevel: "error",
    build: {
      ssr: "src/entry-server.tsx",
      outDir: "dist-ssr",
      emptyOutDir: true,
    },
  });

  const entryFile = path.join(ssrDir, "entry-server.js");
  const { render } = await import(pathToFileURL(entryFile).href);
  const appHtml = render();

  const indexPath = path.join(distDir, "index.html");
  const template = fs.readFileSync(indexPath, "utf8");
  const marker = '<div id="root"></div>';

  if (!template.includes(marker)) {
    throw new Error("Could not find <div id=\"root\"></div> in dist/index.html");
  }

  const output = template.replace(marker, `<div id="root">${appHtml}</div>`);
  fs.writeFileSync(indexPath, output, "utf8");
  fs.rmSync(ssrDir, { recursive: true, force: true });

  for (const required of ["QuarryLocal", "VeriWard", "SluiceWall", "CadenceSAT", "recall-watch"]) {
    if (!output.includes(required)) {
      throw new Error(`Prerender verification failed: missing ${required}`);
    }
  }

  console.log(`Prerendered dist/index.html (${Buffer.byteLength(output, "utf8")} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
