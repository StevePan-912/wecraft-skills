import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skillsRoot = path.join(repoRoot, "skills");
const connectorRoot = path.join(repoRoot, "connector");
const requiredFields = ["name", "display_name", "description", "version", "author"];
const errors = [];

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

function parseFrontmatter(content, relativePath) {
  const normalized = content.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  if (!normalized.startsWith("---\n")) {
    errors.push(`${relativePath}: missing opening frontmatter delimiter`);
    return {};
  }

  const closingIndex = normalized.indexOf("\n---", 4);
  if (closingIndex === -1) {
    errors.push(`${relativePath}: missing closing frontmatter delimiter`);
    return {};
  }

  const frontmatter = {};
  const source = normalized.slice(4, closingIndex);
  for (const line of source.split("\n")) {
    const separator = line.indexOf(":");
    if (separator === -1) {
      continue;
    }
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim();
    if (key) {
      frontmatter[key] = value;
    }
  }

  return frontmatter;
}

async function readJson(relativePath) {
  const fullPath = path.join(repoRoot, relativePath);
  try {
    return JSON.parse(await readFile(fullPath, "utf8"));
  } catch (error) {
    errors.push(`${relativePath}: invalid JSON (${error.message})`);
    return null;
  }
}

const skillFiles = [
  ...(await walk(skillsRoot)),
  ...(await walk(path.join(connectorRoot, "skills"))),
].filter((file) => path.basename(file) === "SKILL.md");

const skills = [];
for (const file of skillFiles) {
  const relativePath = path.relative(repoRoot, file).replaceAll("\\", "/");
  const content = await readFile(file, "utf8");
  const frontmatter = parseFrontmatter(content, relativePath);
  const directoryName = path.basename(path.dirname(file));

  for (const field of requiredFields) {
    if (!frontmatter[field]) {
      errors.push(`${relativePath}: missing required field "${field}"`);
    }
  }

  if (frontmatter.name && frontmatter.name !== directoryName) {
    errors.push(
      `${relativePath}: name "${frontmatter.name}" does not match directory "${directoryName}"`,
    );
  }

  skills.push({ relativePath, frontmatter });
}

if (skills.length !== 9) {
  errors.push(`expected 9 skills, found ${skills.length}`);
}

const skillNames = skills.map(({ frontmatter }) => frontmatter.name).filter(Boolean);
if (new Set(skillNames).size !== skillNames.length) {
  errors.push("skill names must be unique");
}

const catalog = await readJson("catalog.json");
if (catalog) {
  if (!Array.isArray(catalog.skills) || catalog.skills.length !== skills.length) {
    errors.push("catalog.json: skill count does not match filesystem");
  }

  const catalogNames = new Set((catalog.skills ?? []).map((skill) => skill.name));
  for (const name of skillNames) {
    if (!catalogNames.has(name)) {
      errors.push(`catalog.json: missing skill "${name}"`);
    }
  }

  for (const entry of catalog.skills ?? []) {
    const skill = skills.find(({ frontmatter }) => frontmatter.name === entry.name);
    if (!skill) {
      errors.push(`catalog.json: unknown skill "${entry.name}"`);
      continue;
    }
    if (entry.path !== skill.relativePath) {
      errors.push(`catalog.json: path mismatch for "${entry.name}"`);
    }
    if (entry.version !== skill.frontmatter.version) {
      errors.push(`catalog.json: version mismatch for "${entry.name}"`);
    }
  }
}

for (const relativePath of [
  "connector/connector-meta.json",
  "connector/mcp.json",
  "connector/token-schema.json",
]) {
  await readJson(relativePath);
}

const publicTextFiles = [
  ...(await walk(skillsRoot)),
  ...(await walk(connectorRoot)),
  ...["README.md", "catalog.json"].map((file) => path.join(repoRoot, file)),
].filter((file) => /\.(md|json|svg|mjs|yml)$/i.test(file));

const secretPatterns = [
  { label: "GitHub token", pattern: /\bgh[ps]_[A-Za-z0-9]{20,}\b/ },
  { label: "GitHub fine-grained token", pattern: /\bgithub_pat_[A-Za-z0-9_]{30,}\b/ },
  { label: "WeCraft token", pattern: /\bwecraft_pat_[A-Za-z0-9_-]{20,}\b/ },
  { label: "private key", pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { label: "AWS access key", pattern: /\bAKIA[0-9A-Z]{16}\b/ },
];

for (const file of publicTextFiles) {
  const relativePath = path.relative(repoRoot, file).replaceAll("\\", "/");
  const content = await readFile(file, "utf8");
  for (const { label, pattern } of secretPatterns) {
    if (pattern.test(content)) {
      errors.push(`${relativePath}: possible ${label} detected`);
    }
  }
}

if (errors.length > 0) {
  console.error("Skill validation failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log(`Validated ${skills.length} skills successfully.`);
  for (const { frontmatter, relativePath } of skills) {
    console.log(`- ${frontmatter.name}@${frontmatter.version}: ${relativePath}`);
  }
}
