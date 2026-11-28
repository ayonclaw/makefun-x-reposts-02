import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const botDir: string = resolve(process.env.MAKEFUN_BOT_DIR ?? "/bot");
const outputDir: string = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

const sourcePath: string = join(botDir, "POSTS.json");
const targetPath: string = join(outputDir, "POSTS.json");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

if (!existsSync(outputDir) || !statSync(outputDir).isDirectory()) {
  fail(`could not create output directory at ${outputDir}`);
}

if (!existsSync(sourcePath)) {
  fail(`POSTS.json not found at ${sourcePath} (set MAKEFUN_BOT_DIR to the directory that contains it)`);
}

if (!statSync(sourcePath).isFile()) {
  fail(`POSTS.json at ${sourcePath} is not a regular file`);
}

copyFileSync(sourcePath, targetPath);

const bytes: number = statSync(targetPath).size;
console.log(`copied POSTS.json: ${sourcePath} -> ${targetPath} (${bytes} bytes)`);
