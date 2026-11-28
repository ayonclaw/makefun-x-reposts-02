import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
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

let postCount: number;

try {
  const parsed: unknown = JSON.parse(readFileSync(sourcePath, "utf8"));

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail(`POSTS.json at ${sourcePath} must contain a JSON object with a "posts" array`);
  }

  const posts: unknown = (parsed as { posts?: unknown }).posts;

  if (!Array.isArray(posts)) {
    fail(`POSTS.json at ${sourcePath} is missing a "posts" array`);
  }

  postCount = posts.length;
} catch (error) {
  if (error instanceof SyntaxError) {
    fail(`POSTS.json at ${sourcePath} is not valid JSON: ${error.message}`);
  }
  fail(`could not read POSTS.json at ${sourcePath}: ${(error as Error).message}`);
}

copyFileSync(sourcePath, targetPath);

const bytes: number = statSync(targetPath).size;
console.log(`copied ${postCount} post addresses: ${sourcePath} -> ${targetPath} (${bytes} bytes)`);
