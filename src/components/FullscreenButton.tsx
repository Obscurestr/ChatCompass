"use client";

// Full screen for projectors (FR-027c). Esc leaves full screen (browser default); the Exit pill stays visible.

export default function FullscreenButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        // The whole page, never one element: the Exit pill must stay on screen.
        const el = document.documentElement;
        if (document.fullscreenElement) void document.exitFullscreen();
        else void el.requestFullscreen?.().catch(() => {});
      }}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink/15 bg-paper px-4 font-display text-small font-bold btn-outline-hover print:hidden"
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
      </svg>
      {label}
    </button>
  );
}
