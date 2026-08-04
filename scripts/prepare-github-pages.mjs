import { readdir, readFile, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";

const outputDirectory = join(process.cwd(), "dist", "client");
const repositoryPath = "/Glimbaro-Website";
const textExtensions = new Set([".css", ".html", ".js", ".json", ".rsc", ".svg", ".txt", ".xml"]);

async function updateDirectory(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  await Promise.all(entries.map(async (entry) => {
    const filePath = join(directory, entry.name);
    if (entry.isDirectory()) return updateDirectory(filePath);
    if (!textExtensions.has(extname(entry.name))) return;

    const source = await readFile(filePath, "utf8");
    const updated = source.replaceAll("/assets/", `${repositoryPath}/assets/`);
    if (updated !== source) await writeFile(filePath, updated);
  }));
}

await updateDirectory(outputDirectory);
