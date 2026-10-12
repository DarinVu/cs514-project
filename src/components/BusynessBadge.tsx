import { BUSYNESS_CLASS, BUSYNESS_LABEL } from "@/lib/format";
import type { BusynessLevel } from "@/lib/types";

/**
 * Status pill. Always carries its text label — the color alone never conveys
 * the level.
 */
export function BusynessBadge({
  level,
  waitMinutes,
}: {
  level: BusynessLevel;
  waitMinutes?: number;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${BUSYNESS_CLASS[level]}`}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {BUSYNESS_LABEL[level]}
      {waitMinutes !== undefined ? (
        <span className="font-normal opacity-80">· ~{waitMinutes} min</span>
      ) : null}
    </span>
  );
}
