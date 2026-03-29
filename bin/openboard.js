#!/usr/bin/env node
import { spawn } from "child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  appendFileSync,
  copyFileSync,
} from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(__dirname, "..");

// 사용자가 npx openboard를 실행한 디렉토리 (보드 파일 저장 위치)
const cwd = process.cwd();
process.env.OPENBOARD_CWD = cwd;

const port = process.env.PORT ?? "3333";
const hostname = process.env.HOSTNAME ?? "localhost";

// --- .openboard/CLAUDE.md 생성 ---
const openboardDir = join(cwd, ".openboard");
const guidePath = join(openboardDir, "CLAUDE.md");
const guideTemplate = join(packageRoot, "templates", "CLAUDE.md");

if (!existsSync(openboardDir)) {
  mkdirSync(openboardDir, { recursive: true });
}

if (!existsSync(guidePath)) {
  copyFileSync(guideTemplate, guidePath);
}

// --- 루트 CLAUDE.md에 import 추가 ---
const rootClaudeMd = join(cwd, "CLAUDE.md");
const importLine = "@.openboard/CLAUDE.md";

if (existsSync(rootClaudeMd)) {
  const content = readFileSync(rootClaudeMd, "utf8");
  if (!content.includes(importLine)) {
    appendFileSync(rootClaudeMd, `\n${importLine}\n`);
  }
} else {
  writeFileSync(rootClaudeMd, `${importLine}\n`);
}

// --- standalone 서버 실행 ---
const serverPath = join(packageRoot, ".next", "standalone", "server.js");

console.log(`openboard: http://${hostname}:${port}`);
console.log(`board file: ${cwd}/.openboard/board.json`);

const child = spawn(process.execPath, [serverPath], {
  env: {
    ...process.env,
    PORT: port,
    HOSTNAME: hostname,
  },
  stdio: "inherit",
});

child.on("exit", (code) => process.exit(code ?? 0));
