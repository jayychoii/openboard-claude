"use client";

import "@excalidraw/excalidraw/index.css";
import dynamic from "next/dynamic";
import { useEffect, useRef, useCallback, useState } from "react";

const Excalidraw = dynamic(
  async () => (await import("@excalidraw/excalidraw")).Excalidraw,
  { ssr: false },
);

export default function ExcalidrawCanvas() {
  const [initialData, setInitialData] = useState<object | null>(null);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const excalidrawAPI = useRef<any>(null);

  // 현재 브라우저가 알고 있는 파일 버전 (파일 수정 시각)
  const versionRef = useRef<number>(0);

  // 폴링으로 인한 updateScene() 호출 중 → onChange에서 저장하지 않음
  const isRemoteUpdateRef = useRef<boolean>(false);

  // 저장 디바운스 타이머
  const saveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // 초기 데이터 로드
  useEffect(() => {
    fetch("/api/board")
      .then((r) => r.json())
      .then((data) => {
        versionRef.current = data._version ?? 0;
        setInitialData({
          elements: data.elements ?? [],
          files: data.files ?? {},
        });
      })
      .catch(() => setInitialData({ elements: [], files: {} }));
  }, []);

  // 1초마다 폴링: 버전이 바뀌었을 때만 캔버스 업데이트
  useEffect(() => {
    const interval = setInterval(async () => {
      // 사용자가 저장 중이면 건너뜀
      if (saveTimer.current !== undefined) return;

      try {
        const res = await fetch("/api/board");
        const data = await res.json();

        if (data._version !== versionRef.current) {
          versionRef.current = data._version;

          // updateScene은 onChange를 트리거하므로 플래그로 저장 차단
          isRemoteUpdateRef.current = true;
          excalidrawAPI.current?.updateScene({
            elements: data.elements ?? [],
          });
          // 다음 tick에서 플래그 해제
          setTimeout(() => {
            isRemoteUpdateRef.current = false;
          }, 0);
        }
      } catch {
        // 네트워크 오류는 조용히 무시
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // 사용자 편집 시 500ms 디바운스 후 저장
  const handleChange = useCallback(
    (elements: unknown, _appState: unknown, files: unknown) => {
      // 폴링으로 인한 업데이트는 저장하지 않음
      if (isRemoteUpdateRef.current) return;

      clearTimeout(saveTimer.current);

      saveTimer.current = setTimeout(() => {
        fetch("/api/board", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ elements, files }),
        })
          .then((r) => r.json())
          .then((res) => {
            // 저장 후 서버 버전 동기화 → 다음 폴링에서 재업데이트 방지
            if (res._version) versionRef.current = res._version;
          })
          .catch(console.error)
          .finally(() => {
            saveTimer.current = undefined;
          });
      }, 500);
    },
    [],
  );

  if (!initialData) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-zinc-400 text-sm">Loading...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <Excalidraw
        initialData={initialData}
        onChange={handleChange}
        excalidrawAPI={(api) => {
          excalidrawAPI.current = api;
        }}
      />
    </div>
  );
}
