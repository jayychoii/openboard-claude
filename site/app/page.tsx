"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/* ── Inline styles ── */

const gridBgStyle: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, #e9e9e9 1px, transparent 1px), linear-gradient(to bottom, #e9e9e9 1px, transparent 1px)",
  backgroundSize: "64px 64px",
};

/* ── Small components ── */

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="ml-2 p-1.5 rounded-md text-zinc-400 hover:text-accent-deep hover:bg-accent/30 transition-colors cursor-pointer"
      aria-label="Copy to clipboard"
    >
      {copied ? (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ) : (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}
    </button>
  );
}

function PixelBlock({
  className,
  pattern,
  cols = 3,
}: {
  className?: string;
  pattern: boolean[];
  cols?: number;
}) {
  return (
    <div
      className={`grid gap-[2px] ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
    >
      {pattern.map((on, i) => (
        <div
          key={i}
          className={`w-[10px] h-[10px] rounded-[1px] ${on ? "bg-[#DFDEDF]" : ""}`}
        />
      ))}
    </div>
  );
}

/* ── Page ── */

export default function Page() {
  return (
    <div className="relative min-h-screen bg-white text-black overflow-hidden">
      {/* ── Grid background ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={gridBgStyle}
      />

      {/* ── Nav ── */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
        <span className="font-display text-lg tracking-wide">openboard</span>
        <div className="flex items-center">
          <Link
            href="https://github.com/jayychoii/openboard-claude"
            target="_blank"
            className="flex items-center gap-2 text-sm text-black hover:opacity-75 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </Link>
        </div>
      </nav>

      <main className="relative z-10">
        {/* ── Hero ── */}
        <section className="relative pt-24 pb-8 px-6 text-center">
          {/* ── Grid decorations (hidden on mobile) ── */}
          <div className="hidden lg:block">
            <PixelBlock
              className="absolute left-[12%] top-[22%]"
              cols={3}
              pattern={[true, true, false, true, true, true, false, true, true]}
            />
            <PixelBlock
              className="absolute right-[13%] top-[18%]"
              cols={4}
              pattern={[
                false,
                true,
                true,
                false,
                true,
                true,
                true,
                true,
                true,
                true,
                true,
                true,
                false,
                true,
                true,
                false,
              ]}
            />
            <PixelBlock
              className="absolute left-[10%] bottom-[30%]"
              cols={2}
              pattern={[true, true, true, true]}
            />
            <PixelBlock
              className="absolute right-[11%] bottom-[35%]"
              cols={3}
              pattern={[
                true,
                false,
                true,
                false,
                true,
                false,
                true,
                false,
                true,
              ]}
            />
          </div>

          {/* ── Hero content ── */}
          <div className="relative z-10 max-w-3xl mx-auto">
            {/* ── Logo icons ── */}
            <div className="opacity-0 animate-[fade-in_0.6s_ease-out_0.1s_forwards] flex items-center justify-center gap-4 mb-4">
              <Image
                src="/excalidraw.png"
                alt="Excalidraw"
                width={44}
                height={44}
                className="drop-shadow-sm"
                style={{ transform: "rotate(-10deg)" }}
              />
              <Image
                src="/claude_tp.png"
                alt="Claude"
                width={52}
                height={52}
                className="drop-shadow-sm"
                style={{ transform: "rotate(10deg)" }}
              />
            </div>

            <h1 className="opacity-0 animate-[fade-in_0.6s_ease-out_0.2s_forwards] text-2xl md:text-4xl font-bold tracking-tight leading-[1.1] mb-6 text-black">
              The whiteboard
              <br />
              <span className="font-display text-black text-2xl md:text-4xl">
                Claude can collaborate
              </span>
            </h1>

            <p className="opacity-0 animate-[fade-in_0.6s_ease-out_0.4s_forwards] text-sm md:text-lg text-zinc-500 mb-12 max-w-2xl mx-auto leading-relaxed">
              Run one command. Open a shared Excalidraw canvas.
              <br className="hidden md:block" />
              You draw, Claude draws in real-time.
            </p>

            <div className="opacity-0 animate-[fade-in_0.6s_ease-out_0.55s_forwards] inline-flex items-center gap-2 px-6 py-2 rounded-xl bg-white border border-zinc-300 shadow-sm">
              <span className="text-zinc-500 font-code text-sm select-none">
                $
              </span>
              <code className="font-code text-accent-deep text-sm tracking-wide">
                npx openboard-claude
              </code>
              <CopyButton text="npx openboard-claude" />
            </div>
          </div>
        </section>

        {/* ── Canvas Mockup ── */}
        <section className="relative px-6 pt-10 pb-28">
          <div className="relative mx-auto max-w-4xl opacity-0 animate-[fade-in-scale_0.8s_ease-out_0.9s_forwards]">
            <div className="relative rounded-2xl border border-[#DFDEDF] bg-white overflow-hidden shadow-[0_8px_40px_-8px_rgba(0,0,0,0.1)]">
              {/* Canvas area */}
              <div className="relative">
                <Image
                  src="/hero.png"
                  alt="openboard — shared Excalidraw whiteboard for Claude Code"
                  width={1920}
                  height={1080}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="relative py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
              <span className="font-display text-black">Three steps</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="group relative p-8 rounded-2xl border border-zinc-200 bg-white hover:border-accent/60 hover:shadow-[0_4px_20px_-4px_rgba(224,223,255,0.4)] transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-accent/40 flex items-center justify-center mb-5">
                  <span className="font-display text-lg text-accent-deep">
                    1
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Run the command</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  <code className="font-code text-accent-deep text-xs bg-accent/30 px-1.5 py-0.5 rounded">
                    npx openboard-claude
                  </code>{" "}
                  in any project directory. That&apos;s the entire setup.
                </p>
              </div>

              <div className="group relative p-8 rounded-2xl border border-zinc-200 bg-white hover:border-accent/60 hover:shadow-[0_4px_20px_-4px_rgba(224,223,255,0.4)] transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-accent/40 flex items-center justify-center mb-5">
                  <span className="font-display text-lg text-accent-deep">
                    2
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Open the canvas</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  Excalidraw opens at{" "}
                  <code className="font-code text-zinc-700 text-xs bg-zinc-100 px-1.5 py-0.5 rounded">
                    localhost:3333
                  </code>
                  . Full drawing toolkit, infinite canvas, zero setup.
                </p>
              </div>

              <div className="group relative p-8 rounded-2xl border border-zinc-200 bg-white hover:border-accent/60 hover:shadow-[0_4px_20px_-4px_rgba(224,223,255,0.4)] transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-accent/40 flex items-center justify-center mb-5">
                  <span className="font-display text-lg text-accent-deep">
                    3
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Draw together</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  Claude reads and writes the same{" "}
                  <code className="font-code text-zinc-700 text-xs bg-zinc-100 px-1.5 py-0.5 rounded">
                    board.json
                  </code>
                  . Changes sync in under a second.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Architecture ── */}
        <section className="pb-24 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 py-10 px-6 rounded-2xl border border-zinc-200 bg-white">
              <div className="flex flex-col items-center gap-2 px-6">
                <div className="w-12 h-12 rounded-xl bg-accent/30 flex items-center justify-center">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6360DC"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                  </svg>
                </div>
                <span className="text-xs text-zinc-800 font-code">Browser</span>
                <span className="text-[10px] text-zinc-500">Excalidraw</span>
              </div>
              <div className="text-zinc-800 font-code text-xs hidden md:block">
                ← 1s poll →
              </div>
              <div className="text-zinc-800 font-code text-xs md:hidden">
                ↕ 1s poll
              </div>

              <div className="flex flex-col items-center gap-2 px-6">
                <div className="w-12 h-12 rounded-xl bg-accent/30 flex items-center justify-center">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6360DC"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="8" rx="2" />
                    <rect x="2" y="14" width="20" height="8" rx="2" />
                    <path d="M6 6h.01M6 18h.01" />
                  </svg>
                </div>
                <span className="text-xs text-zinc-800 font-code">Server</span>
                <span className="text-[10px] text-zinc-500">:3333</span>
              </div>
              <div className="text-zinc-800 font-code text-xs hidden md:block">
                ← file I/O →
              </div>
              <div className="text-zinc-800 font-code text-xs md:hidden">
                ↕ file I/O
              </div>

              <div className="flex flex-col items-center gap-2 px-6">
                <div className="w-12 h-12 rounded-xl bg-accent/30 flex items-center justify-center">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6360DC"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </div>
                <span className="text-xs text-zinc-800 font-code">
                  board.json
                </span>
                <span className="text-[10px] text-zinc-500">.openboard/</span>
              </div>
              <div className="text-zinc-800 font-code text-xs hidden md:block">
                ← Read/Write →
              </div>
              <div className="text-zinc-800 font-code text-xs md:hidden">
                ↕ Read/Write
              </div>

              <div className="flex flex-col items-center gap-2 px-6">
                <div className="w-12 h-12 rounded-xl bg-[#e9e9e9] flex items-center justify-center">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#000000"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 8V4H8" />
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <path d="M2 12h20" />
                    <path d="M12 2v20" />
                  </svg>
                </div>
                <span className="text-xs text-zinc-800 font-code">Claude</span>
                <span className="text-[10px] text-zinc-500">Claude Code</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Features ── */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
              Built to be{" "}
              <span className="font-display text-black">effortless</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="p-7 rounded-2xl border border-zinc-200 bg-white hover:border-accent/50 hover:shadow-[0_4px_20px_-4px_rgba(224,223,255,0.3)] transition-all duration-300">
                <div className="mb-4">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8886E5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold mb-1.5">Zero config</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  One npx command. No config files, no environment variables, no
                  cloud accounts. It just works.
                </p>
              </div>

              <div className="p-7 rounded-2xl border border-zinc-200 bg-white hover:border-accent/50 hover:shadow-[0_4px_20px_-4px_rgba(224,223,255,0.3)] transition-all duration-300">
                <div className="mb-4">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8886E5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold mb-1.5">
                  Real-time sync
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  1-second polling keeps the canvas in sync. Claude draws, you
                  see it. You draw, Claude sees it.
                </p>
              </div>

              <div className="p-7 rounded-2xl border border-zinc-200 bg-white hover:border-accent/50 hover:shadow-[0_4px_20px_-4px_rgba(224,223,255,0.3)] transition-all duration-300">
                <div className="mb-4">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8886E5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 19l7-7 3 3-7 7-3-3z" />
                    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                    <path d="M2 2l7.586 7.586" />
                    <circle cx="11" cy="11" r="2" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold mb-1.5">
                  Excalidraw inside
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  The full Excalidraw editor: shapes, arrows, text, freehand
                  drawing, infinite canvas, and more.
                </p>
              </div>

              <div className="p-7 rounded-2xl border border-zinc-200 bg-white hover:border-accent/50 hover:shadow-[0_4px_20px_-4px_rgba(224,223,255,0.3)] transition-all duration-300">
                <div className="mb-4">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8886E5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <path d="M8 10h.01M12 10h.01M16 10h.01" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold mb-1.5">
                  Claude native
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  Works with Claude Code&apos;s Read and Write tools. Claude
                  understands the Excalidraw JSON format natively.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Get Started ── */}
        <section className="py-24 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Ready to <span className="font-display text-black">draw</span>?
            </h2>

            <div className="text-left">
              <div className="flex items-center justify-between px-4 py-3 border border-zinc-200 rounded-t-lg bg-zinc-100/50">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                </div>
                <CopyButton text="npx openboard-claude" />
              </div>
              <div className="border border-t-0 border-zinc-200 rounded-b-lg bg-zinc-50/50 p-6">
                <pre className="font-code text-sm leading-8 overflow-x-auto">
                  <code>
                    <span className="text-zinc-500 select-none">$ </span>
                    <span className="text-zinc-800">cd your-project</span>
                    {"\n"}
                    <span className="text-zinc-500 select-none">$ </span>
                    <span className="text-accent-deep">
                      npx openboard-claude
                    </span>
                    {"\n\n"}
                    <span className="text-emerald-600">✓</span>
                    <span className="text-zinc-800">
                      {" "}
                      Created .openboard/board.json
                    </span>
                    {"\n"}
                    <span className="text-emerald-600">✓</span>
                    <span className="text-zinc-800">
                      {" "}
                      Registered hooks in .claude/settings.local.json
                    </span>
                    {"\n"}
                    <span className="text-emerald-600">✓</span>
                    <span className="text-zinc-800"> Server running at </span>
                    <span className="text-zinc-700">http://localhost:3333</span>
                    {"\n\n"}
                    <span className="text-zinc-500">
                      Ready. Open your browser and start drawing.
                    </span>
                    <span className="ml-0.5 inline-block w-2 h-4 bg-zinc-500 align-middle animate-[blink_1.2s_step-end_infinite]" />
                  </code>
                </pre>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="https://github.com/jayychoii/openboard-claude"
                target="_blank"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#DFDEDF] text-black font-medium text-sm hover:bg-[#DFDEDF]/80 transition-colors"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                View on GitHub
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="relative z-10 pt-14 pb-8 px-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-xl text-black/75">openboard</span>
          <p className="text-xs text-zinc-800">
            Built for{" "}
            <Link
              href="https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview"
              target="_blank"
              className="text-[#D97757] hover:text-black transition-colors"
            >
              Claude Code
            </Link>
            . Open source with{" "}
            <Link
              href="https://github.com/excalidraw/excalidraw"
              target="_blank"
              className="text-[#6965db] hover:text-black transition-colors"
            >
              Excalidraw
            </Link>
            .
          </p>
        </div>
      </footer>
    </div>
  );
}
