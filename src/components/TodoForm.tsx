"use client";

import { useState } from "react";
import type { Priority } from "@/types/todo";

interface Props {
  onAdd: (text: string, priority: Priority) => void;
}

const priorities: { value: Priority; label: string; color: string }[] = [
  { value: "low", label: "低", color: "text-blue-500" },
  { value: "medium", label: "中", color: "text-yellow-500" },
  { value: "high", label: "高", color: "text-red-500" },
];

export default function TodoForm({ onAdd }: Props) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="新しいタスクを入力..."
        className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-500 dark:focus:border-indigo-500"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
      >
        {priorities.map((p) => (
          <option key={p.value} value={p.value}>
            優先度: {p.label}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={!text.trim()}
        className="rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
      >
        追加
      </button>
    </form>
  );
}
