// Adds the kit to the current project. Never overwrites a file.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const kit = path.dirname(fileURLToPath(import.meta.url));
const target = process.cwd();
if (kit === target) throw new Error("Run this from your project folder: node .kit/install.mjs");

const read = (file) => fs.readFileSync(file, "utf8");
const append = (file, text) => fs.appendFileSync(file, `\n${text.trim()}\n`);

// Lines added to files that already exist
const merge = {
  "AGENTS.md"(source, dest) {
    if (read(dest).includes("<!-- hackathon-kit -->")) return false;
    let rules = read(source);
    if (read(dest).includes("BEGIN:nextjs-agent-rules")) {
      rules = rules.replace(/<!-- BEGIN:nextjs-agent-rules -->[\s\S]*?<!-- END:nextjs-agent-rules -->/, "");
    }
    append(dest, `<!-- hackathon-kit -->\n${rules.trim()}`);
    return true;
  },
  "CLAUDE.md"(source, dest) {
    if (read(dest).includes("@AGENTS.md")) return false;
    append(dest, "@AGENTS.md");
    return true;
  },
  ".gitignore"(source, dest) {
    const have = new Set(read(dest).split(/\r?\n/));
    const missing = read(source).split(/\r?\n/).filter((line) => line && !have.has(line));
    if (!missing.length) return false;
    append(dest, missing.join("\n"));
    return true;
  },
};

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const source = path.join(dir, entry.name);
    const name = path.relative(kit, source).split(path.sep).join("/");
    if (["install.mjs", "README.md", ".git"].includes(name)) continue;
    if (entry.isDirectory()) {
      walk(source);
      continue;
    }
    const dest = path.join(target, name);
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(source, dest);
      console.log("added  ", name);
    } else if (merge[name]?.(source, dest)) {
      console.log("merged ", name);
    } else {
      console.log("kept   ", name);
    }
  }
}
walk(kit);

if (fs.existsSync("package.json")) {
  const pkg = JSON.parse(read("package.json"));
  pkg.scripts ??= {};
  pkg.scripts.typecheck ??= "tsc --noEmit";
  pkg.scripts["db:push"] ??= "node --env-file=.env scripts/db-run.mjs";
  fs.writeFileSync("package.json", JSON.stringify(pkg, null, 2) + "\n");
  console.log("checked package.json scripts");
}

if (path.basename(kit) === ".kit") fs.rmSync(kit, { recursive: true, force: true });
