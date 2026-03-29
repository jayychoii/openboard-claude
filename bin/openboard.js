#!/usr/bin/env node
import { spawn } from "child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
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

// --- .openboard 디렉토리 생성 ---
const openboardDir = join(cwd, ".openboard");
const hooksDir = join(openboardDir, "hooks");

if (!existsSync(openboardDir)) {
  mkdirSync(openboardDir, { recursive: true });
}
if (!existsSync(hooksDir)) {
  mkdirSync(hooksDir, { recursive: true });
}

// --- hook 스크립트 & 가이드 복사 ---
copyFileSync(
  join(packageRoot, "templates", "CLAUDE.md"),
  join(openboardDir, "excalidraw-guide.md"),
);
copyFileSync(
  join(packageRoot, "templates", "hooks", "session-hint.mjs"),
  join(hooksDir, "session-hint.mjs"),
);
copyFileSync(
  join(packageRoot, "templates", "hooks", "pretool-guide.mjs"),
  join(hooksDir, "pretool-guide.mjs"),
);

// --- .claude/settings.local.json에 hook 등록 ---
const claudeDir = join(cwd, ".claude");
const settingsPath = join(claudeDir, "settings.local.json");

if (!existsSync(claudeDir)) {
  mkdirSync(claudeDir, { recursive: true });
}

let settings = {};
if (existsSync(settingsPath)) {
  try {
    settings = JSON.parse(readFileSync(settingsPath, "utf8"));
  } catch {
    settings = {};
  }
}

// 기존 hooks 유지하면서 openboard hooks 추가/갱신
if (!settings.hooks) settings.hooks = {};

const sessionHintCmd = `PORT=${port} node .openboard/hooks/session-hint.mjs`;
const pretoolGuideCmd = `OPENBOARD_CWD="${cwd}" node .openboard/hooks/pretool-guide.mjs`;

// SessionStart hook 등록
const sessionHooks = settings.hooks.SessionStart || [];
const existingSession = sessionHooks.findIndex((h) =>
  h.hooks?.some((hh) => hh.command?.includes("openboard")),
);
const sessionEntry = {
  matcher: "startup|resume|clear|compact",
  hooks: [{ type: "command", command: sessionHintCmd }],
};
if (existingSession >= 0) {
  sessionHooks[existingSession] = sessionEntry;
} else {
  sessionHooks.push(sessionEntry);
}
settings.hooks.SessionStart = sessionHooks;

// PreToolUse hook 등록
const pretoolHooks = settings.hooks.PreToolUse || [];
const existingPretool = pretoolHooks.findIndex((h) =>
  h.hooks?.some((hh) => hh.command?.includes("openboard")),
);
const pretoolEntry = {
  matcher: "Read|Edit|Write",
  hooks: [{ type: "command", command: pretoolGuideCmd }],
};
if (existingPretool >= 0) {
  pretoolHooks[existingPretool] = pretoolEntry;
} else {
  pretoolHooks.push(pretoolEntry);
}
settings.hooks.PreToolUse = pretoolHooks;

writeFileSync(settingsPath, JSON.stringify(settings, null, 2) + "\n");

// --- standalone 서버 실행 ---
const serverPath = join(packageRoot, ".next", "standalone", "server.js");

console.log(`openboard: http://${hostname}:${port}`);
console.log(`board file: ${cwd}/.openboard/board.json`);
console.log(`hooks: registered in .claude/settings.local.json`);

const child = spawn(process.execPath, [serverPath], {
  env: {
    ...process.env,
    PORT: port,
    HOSTNAME: hostname,
  },
  stdio: "inherit",
});

child.on("exit", (code) => process.exit(code ?? 0));
