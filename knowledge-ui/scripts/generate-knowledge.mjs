import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(scriptDirectory, "..");
const workspaceRoot = path.resolve(appRoot, "..");
const outputPath = path.join(appRoot, "src", "generated", "knowledge.json");
const sourceDirectories = [
  "guides",
  "patterns",
  "sources/anthropic",
  "sources/platforms",
  "sources/papers",
  "sources/benchmarks",
];

function parseScalar(value) {
  const trimmed = value.trim();
  if (trimmed === "null") {
    return null;
  }
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseFrontMatter(source) {
  if (!source.startsWith("---\n")) {
    return { data: {}, content: source };
  }

  const endIndex = source.indexOf("\n---\n", 4);
  if (endIndex === -1) {
    return { data: {}, content: source };
  }

  const frontMatter = source.slice(4, endIndex);
  const content = source.slice(endIndex + 5);
  const data = {};
  let activeListKey = null;

  for (const line of frontMatter.split(/\r?\n/)) {
    const listItem = line.match(/^\s{2}-\s+(.+)$/);
    if (listItem && activeListKey) {
      data[activeListKey].push(parseScalar(listItem[1]));
      continue;
    }

    const keyValue = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*):\s*(.*)$/);
    if (!keyValue) {
      continue;
    }

    const [, key, rawValue] = keyValue;
    if (rawValue === "") {
      data[key] = [];
      activeListKey = key;
    } else {
      data[key] = parseScalar(rawValue);
      activeListKey = null;
    }
  }

  return { data, content };
}

async function listMarkdownFiles(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listMarkdownFiles(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(fullPath);
    }
  }
  return files;
}

function extractSummary(markdown) {
  const match = markdown.match(
    /(?:^|\n)# 摘要\s*\n+([\s\S]*?)(?=\n#|\n##|$)/,
  );
  if (!match) {
    const paragraph = markdown
      .replace(/^#+\s+.*$/gm, "")
      .split(/\n\s*\n/)
      .map((value) => value.trim())
      .find(Boolean);
    return paragraph ?? "";
  }
  return match[1].trim().replace(/\s+/g, " ");
}

function extractHeadings(markdown) {
  return [...markdown.matchAll(/^#{1,3}\s+(.+)$/gm)].map((match) =>
    match[1].trim(),
  );
}

const markdownFiles = (
  await Promise.all(
    sourceDirectories.map((relativeDirectory) =>
      listMarkdownFiles(path.join(workspaceRoot, relativeDirectory)),
    ),
  )
).flat();

const documents = await Promise.all(
  markdownFiles.map(async (filePath) => {
    const source = await fs.readFile(filePath, "utf8");
    const parsed = parseFrontMatter(source);
    const relativePath = path
      .relative(workspaceRoot, filePath)
      .split(path.sep)
      .join("/");
    const fallbackId = path.basename(filePath, ".md");

    return {
      id: parsed.data.id ?? fallbackId,
      title:
        parsed.data.title ??
        parsed.content.match(/^#\s+(.+)$/m)?.[1] ??
        fallbackId,
      type: parsed.data.type ?? "note",
      source: parsed.data.source ?? "Internal",
      sourceUrl: parsed.data.url ?? null,
      published: parsed.data.published ?? null,
      retrieved: parsed.data.retrieved ?? null,
      status: parsed.data.status ?? "seeded",
      topics: parsed.data.topics ?? [],
      relativePath,
      summary: extractSummary(parsed.content),
      headings: extractHeadings(parsed.content),
      content: parsed.content.trim(),
    };
  }),
);

documents.sort((left, right) => {
  const typeOrder = {
    "internal-guide": 0,
    "official-guide": 1,
    "platform-guide": 2,
    paper: 3,
    benchmark: 4,
    standard: 5,
  };
  const leftOrder = typeOrder[left.type] ?? 9;
  const rightOrder = typeOrder[right.type] ?? 9;
  return leftOrder - rightOrder || left.title.localeCompare(right.title);
});

await fs.mkdir(path.dirname(outputPath), { recursive: true });
await fs.writeFile(
  outputPath,
  `${JSON.stringify(documents, null, 2)}\n`,
  "utf8",
);

console.log(`Generated ${documents.length} knowledge documents.`);
