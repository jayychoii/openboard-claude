import { NextResponse } from "next/server";
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
  statSync,
} from "fs";
import { join } from "path";

const BOARD_DIR = join(
  process.env.OPENBOARD_CWD ?? process.cwd(),
  ".openboard",
);
const BOARD_PATH = join(BOARD_DIR, "board.json");

export async function GET() {
  if (!existsSync(BOARD_PATH)) {
    return NextResponse.json({ elements: [], files: {}, _version: 0 });
  }

  const data = JSON.parse(readFileSync(BOARD_PATH, "utf8"));
  const { mtimeMs } = statSync(BOARD_PATH);

  return NextResponse.json({ ...data, _version: mtimeMs });
}

export async function PUT(request: Request) {
  const data = await request.json();

  if (!existsSync(BOARD_DIR)) {
    mkdirSync(BOARD_DIR, { recursive: true });
  }

  writeFileSync(BOARD_PATH, JSON.stringify(data, null, 2));
  const { mtimeMs } = statSync(BOARD_PATH);
  return NextResponse.json({ ok: true, _version: mtimeMs });
}
