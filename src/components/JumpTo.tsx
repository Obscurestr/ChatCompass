"use client";

// Numbered picker so a teacher can jump to any chat or statement (30 of each is too many to click through).

export default function JumpTo({
  label,
  count,
  current,
  onPick,
}: {
  label: string;
  count: number;
  current: number;
  onPick: (index: number) => void;
}) {
  return (
    <details className="mt-3 text-center">
      <summary className="mx-auto inline-flex min-h-11 cursor-pointer items-center rounded-full border-2 border-ink/15 bg-paper px-4 font-display text-small font-bold btn-outline-hover">
        {label}
      </summary>
      <div className="mt-3 grid grid-cols-6 gap-2 sm:grid-cols-10">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-current={i === current ? "true" : undefined}
            onClick={(e) => {
              onPick(i);
              (e.currentTarget.closest("details") as HTMLDetailsElement | null)?.removeAttribute("open");
            }}
            className={`min-h-11 rounded-[12px] border-2 font-display font-bold tabular-nums ${
              i === current ? "border-ink bg-marker-yellow" : "border-ink/15 bg-paper btn-outline-hover"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </details>
  );
}
