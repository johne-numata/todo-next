"use client";

import { useTodos } from "@/hooks/useTodos";
import TodoForm from "@/components/TodoForm";
import TodoItem from "@/components/TodoItem";
import FilterBar from "@/components/FilterBar";

export default function HomePage() {
  const {
    todos,
    allTodos,
    filter,
    setFilter,
    activeCount,
    loaded,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    clearCompleted,
  } = useTodos();

  const hasCompleted = allTodos.some((t) => t.completed);

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-4 py-12 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="mx-auto max-w-xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            TODO リスト
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            タスクを管理して、生産性を高めましょう
          </p>
        </header>

        <div className="rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
          <TodoForm onAdd={addTodo} />

          <div className="mt-6 space-y-2">
            {!loaded ? (
              <p className="py-8 text-center text-sm text-gray-400">読み込み中...</p>
            ) : todos.length === 0 ? (
              <div className="py-12 text-center">
                <svg
                  className="mx-auto mb-3 h-12 w-12 text-gray-200 dark:text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
                <p className="text-sm text-gray-400 dark:text-gray-500">
                  {filter === "all" ? "タスクがありません" : "該当するタスクがありません"}
                </p>
              </div>
            ) : (
              <ul className="space-y-2">
                {todos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onUpdate={updateTodo}
                    onDelete={deleteTodo}
                  />
                ))}
              </ul>
            )}
          </div>

          {allTodos.length > 0 && (
            <div className="mt-4 border-t border-gray-100 pt-4 dark:border-gray-700">
              <FilterBar
                current={filter}
                onChange={setFilter}
                activeCount={activeCount}
                hasCompleted={hasCompleted}
                onClearCompleted={clearCompleted}
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
