<div align="center">

<img src="site/public/excalidraw.png" alt="Excalidraw" width="44" />&nbsp;&nbsp;&nbsp;<img src="site/public/claude_tp.png" alt="Claude" width="52" />

# openboard

**Claude와 함께 그리는 화이트보드**

명령어 하나로 시작. 공유 Excalidraw 캔버스를 열고,<br/>
당신이 그리면 Claude가 보고, Claude가 그리면 당신이 봅니다.

[![npm version](https://img.shields.io/npm/v/openboard-claude)](https://www.npmjs.com/package/openboard-claude)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

[English](README.md) · [한국어](README.ko.md)

```
npx openboard-claude
```

<br/>

<img src="site/public/hero.png" alt="openboard — Claude Code 전용 공유 Excalidraw 화이트보드" width="720" />

</div>

<br/>

## 작동 방식

```
브라우저 (Excalidraw)  ← 1초 폴링 →  서버 (:3333)  ← 파일 I/O →  board.json  ← Read/Write →  Claude Code
```

openboard는 당신과 [Claude Code](https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview) 사이의 시각적 소통을 연결합니다. 로컬에서 [Excalidraw](https://github.com/excalidraw/excalidraw) 에디터를 띄우고, 하나의 `board.json` 파일을 Claude와 공유합니다. 아키텍처 다이어그램, 와이어프레임, 간단한 메모를 스케치하면 Claude가 즉시 확인합니다. Claude가 그린 내용도 브라우저에서 바로 확인할 수 있습니다.

API 키 없음. 회원가입 없음. 설정 파일 없음. `npx` 한 줄이면 끝.

## 빠른 시작

```bash
cd your-project
npx openboard-claude
```

이게 전부입니다. CLI가 자동으로:

1. 프로젝트에 `.openboard/board.json` 생성
2. `.claude/settings.local.json`에 Claude Code 훅 등록
3. `http://localhost:3333`에서 화이트보드 서버 시작

브라우저를 열고 그리기를 시작하세요.

## 주요 기능

* **제로 설정** · 명령어 하나면 끝. 환경 변수도, 클라우드 계정도 필요 없습니다.
* **실시간 동기화** · 1초 간격 폴링으로 당신과 Claude 사이의 캔버스가 항상 동기화됩니다.
* **Excalidraw 에디터** · 도형, 화살표, 텍스트, 자유 드로잉, 무한 캔버스를 모두 지원합니다.
* **Claude 네이티브** · Claude Code의 Read/Write 도구와 연동됩니다. Claude는 훅을 통해 Excalidraw JSON 포맷을 자연스럽게 이해합니다.

## 아키텍처

```
your-project/
├── .openboard/
│   ├── board.json              # 공유 드로잉 데이터 (Excalidraw 포맷)
│   └── hooks/
│       ├── session-hint.mjs    # SessionStart 훅
│       └── pretool-guide.mjs   # PreToolUse 훅
└── .claude/
    └── settings.local.json     # 훅 등록 (자동 설정)
```

**훅**이 핵심 통합 포인트입니다. Claude가 `board.json`에 접근하면, PreToolUse 훅이 Excalidraw JSON 가이드를 자동으로 주입합니다. 도형 그리기, 색상 사용, 화살표 생성, 시각적 계층 구조 유지 방법을 Claude에게 알려줍니다. 화이트보드 사용법을 따로 설명할 필요가 없습니다.

## 환경 변수

| 변수 | 기본값 | 설명 |
|---|---|---|
| `PORT` | `3333` | 서버 포트 |
| `HOSTNAME` | `localhost` | 서버 호스트명 |

## 개발

```bash
git clone https://github.com/jayychoii/openboard-claude.git
cd openboard-claude
npm install
npm run dev       # 개발 서버 시작 (포트 3000)
npm run build     # 스탠드얼론 서버 빌드
npm run lint      # ESLint 실행
```

## 기술 스택

* [Next.js](https://nextjs.org/) · 스탠드얼론 출력을 지원하는 풀스택 프레임워크
* [Excalidraw](https://github.com/excalidraw/excalidraw) · 오픈소스 화이트보드 엔진
* [React](https://react.dev/) · UI 라이브러리
* [Tailwind CSS](https://tailwindcss.com/) · 스타일링
* [TypeScript](https://www.typescriptlang.org/) · 타입 안전성

## 라이선스

MIT

<div align="center">

[Claude Code](https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview)를 위해 만들었습니다. [Excalidraw](https://github.com/excalidraw/excalidraw)와 함께하는 오픈소스.

</div>
