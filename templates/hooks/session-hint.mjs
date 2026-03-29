#!/usr/bin/env node

// SessionStart hook — openboard가 실행 중임을 Claude에게 알리는 최소 힌트
// 전체 Excalidraw 가이드는 board.json 접근 시에만 주입됨 (pretool-guide.mjs)

const hint = `# openboard

openboard 실행 중 (localhost:${process.env.PORT ?? "3333"}).
화이트보드에 그리려면 .openboard/board.json 을 읽고 쓰세요.
브라우저가 1초마다 폴링하므로 파일을 수정하면 자동 반영됩니다.`;

process.stdout.write(hint);
