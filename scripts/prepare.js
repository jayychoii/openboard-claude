#!/usr/bin/env node
// npm run build 후 standalone 디렉토리에 정적 파일을 복사합니다.
import { cpSync, existsSync } from "fs";
import { join } from "path";

const root = process.cwd();
const standaloneDir = join(root, ".next", "standalone");

if (!existsSync(standaloneDir)) {
  console.error(
    "standalone 디렉토리가 없습니다. 먼저 npm run build를 실행하세요.",
  );
  process.exit(1);
}

// .next/static → .next/standalone/.next/static
cpSync(join(root, ".next", "static"), join(standaloneDir, ".next", "static"), {
  recursive: true,
});

// public → .next/standalone/public
const publicDir = join(root, "public");
if (existsSync(publicDir)) {
  cpSync(publicDir, join(standaloneDir, "public"), { recursive: true });
}

console.log("✓ standalone 정적 파일 복사 완료");
