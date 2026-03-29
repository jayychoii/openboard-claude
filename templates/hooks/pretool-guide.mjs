#!/usr/bin/env node

// PreToolUse hook — .openboard/board.json 접근 시 Excalidraw 가이드 주입
// 세션당 한 번만 주입 (dedup)

import { readFileSync, existsSync, writeFileSync, mkdirSync } from "fs";
import { join } from "path";
import { tmpdir } from "os";
import { createHash } from "crypto";

// stdin에서 tool 정보 읽기
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => (input += chunk));
process.stdin.on("end", () => {
  try {
    const data = JSON.parse(input);
    const toolName = data.tool_name;
    const toolInput = data.tool_input || {};

    // Read, Edit, Write 도구에서 파일 경로 추출
    const filePath = toolInput.file_path || toolInput.command || "";

    // .openboard/board.json 접근인지 확인
    if (!filePath.includes(".openboard/board.json")) {
      process.exit(0);
    }

    // 세션 dedup — 이미 주입했으면 스킵
    const sessionId = process.env.SESSION_ID || "default";
    const hash = createHash("sha256").update(sessionId).digest("hex").slice(0, 12);
    const dedupDir = join(tmpdir(), "openboard-hooks");
    const dedupFile = join(dedupDir, `${hash}.injected`);

    if (existsSync(dedupFile)) {
      process.exit(0);
    }

    // 가이드 파일 읽기
    const cwd = process.env.OPENBOARD_CWD || process.cwd();
    const guidePath = join(cwd, ".openboard", "excalidraw-guide.md");

    if (!existsSync(guidePath)) {
      process.exit(0);
    }

    const guide = readFileSync(guidePath, "utf8");

    // dedup 마커 저장
    mkdirSync(dedupDir, { recursive: true });
    writeFileSync(dedupFile, new Date().toISOString());

    // additionalContext로 가이드 주입
    process.stdout.write(JSON.stringify({ additionalContext: guide }));
  } catch {
    // 파싱 실패 등은 조용히 무시
    process.exit(0);
  }
});
