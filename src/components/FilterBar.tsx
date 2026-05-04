"use client";

import type { Filter } from "@/types/todo";

interface Props {
  current: Filter;
  onChange: (f: Filter) => void;
  activeCount: number;
  hasCompleted: boolean;
  onClearCompleted: () => void;
}

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "すべて" },
  { value: "active", label: "未完了" },
  { value: "completed", label: "完了済み" },
];

export default function FilterBar({ current, onChange, activeCount, hasCompleted, onClearCompleted }: Props) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-gray-500 dark:text-gray-400">
        残り <span className="font-semibold text-gray-700 dark:text-gray-200">{activeCount}</span> 件
      </span>

      <div className="flex gap-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onChange(f.value)}
            className={`rounded-md px-3 py-1.5 font-medium transition ${
              current === f.value
                ? "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400"
                : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        onClick={onClearCompleted}
        disabled={!hasCompleted}
        className="text-gray-400 transition hover:text-red-500 disabled:cursor-default disabled:opacity-30 dark:text-gray-500 dark:hover:text-red-400"
      >
        完了済みを削除
      </button>
    </div>
  );
}
