"use client";

import React, { useRef, useState } from "react";
import { CheckCircle2, Circle, Columns3, List, Plus } from "lucide-react";
import { LARK_INITIAL_TASKS } from "./data";
import type { LarkTaskItem } from "./types";

interface TasksViewProps {
  onShowToast: (msg: string) => void;
}

export function TasksView({ onShowToast }: TasksViewProps) {
  const [tasks, setTasks] = useState<LarkTaskItem[]>(LARK_INITIAL_TASKS);
  const [layout, setLayout] = useState<"List" | "Kanban">("List");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const taskSeq = useRef(10);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAddTask = () => {
    const clean = newTaskTitle.trim();
    if (!clean) return;
    taskSeq.current += 1;
    setTasks((prev) => [
      {
        id: `t-${taskSeq.current}`,
        title: clean,
        dueLabel: "Today",
        assignee: "Millind Sinha",
        priority: "Normal",
        group: "Default Group",
        completed: false,
      },
      ...prev,
    ]);
    setNewTaskTitle("");
    onShowToast(`Added task: ${clean}`);
  };

  return (
    <div className="flex-1 min-h-0 bg-[#1a1a1a] text-[#ebebeb] flex flex-col overflow-hidden">
      <header className="h-14 px-6 border-b border-white/10 bg-[#222222] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-[16px] font-semibold">My Tasks · Owned</h1>
          <div className="inline-flex rounded-[6px] bg-[#292929] p-0.5 border border-[#434343]">
            {(["List", "Kanban"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setLayout(tab)}
                className={`px-2.5 py-1 rounded-[5px] text-[12px] flex items-center gap-1.5 cursor-pointer ${
                  layout === tab
                    ? "bg-[#373737] text-[#4c88ff] font-medium"
                    : "text-[#a6a6a6] hover:text-[#ebebeb]"
                }`}
              >
                {tab === "List" ? (
                  <List className="w-3.5 h-3.5" />
                ) : (
                  <Columns3 className="w-3.5 h-3.5" />
                )}
                <span>{tab}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddTask();
            }}
            placeholder="Quick add task..."
            className="h-8 px-3 rounded-[6px] bg-[#292929] border border-[#434343] text-[12.5px] placeholder-[#757575] outline-none focus:border-[#4c88ff]"
          />
          <button
            type="button"
            onClick={handleAddTask}
            className="h-8 px-3 rounded-[6px] bg-[#3370eb] hover:bg-[#2860d8] text-white text-[12.5px] font-medium flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto lk-scroll p-6">
        {layout === "List" ? (
          <div className="rounded-[10px] border border-[#434343]/70 bg-[#222222] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-white/10 text-[12.5px] font-semibold text-[#a6a6a6]">
              Default Group ({tasks.length})
            </div>
            <div className="divide-y divide-white/8">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className="px-4 py-3 hover:bg-[#292929] flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {task.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-[#51ba43] shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#757575] shrink-0" />
                    )}
                    <span
                      className={`text-[13.5px] truncate ${
                        task.completed ? "line-through text-[#757575]" : "text-[#ebebeb]"
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 text-[12px]">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] ${
                        task.priority === "Urgent"
                          ? "bg-[#d14642]/20 text-[#f37c78]"
                          : task.priority === "High"
                            ? "bg-[#f0883e]/20 text-[#f0883e]"
                            : "bg-[#373737] text-[#a6a6a6]"
                      }`}
                    >
                      {task.priority}
                    </span>
                    <span className="text-[#a6a6a6]">{task.dueLabel}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(["To Do", "Completed"] as const).map((col) => {
              const colTasks = tasks.filter((t) =>
                col === "Completed" ? t.completed : !t.completed
              );
              return (
                <div
                  key={col}
                  className="rounded-[10px] bg-[#222222] border border-[#434343]/70 p-4 space-y-2.5"
                >
                  <h2 className="text-[13px] font-semibold text-[#a6a6a6]">
                    {col} ({colTasks.length})
                  </h2>
                  {colTasks.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleTask(t.id)}
                      className="w-full p-3 rounded-[8px] bg-[#292929] hover:bg-[#333333] text-left border border-white/5 cursor-pointer"
                    >
                      <p className="text-[13px] font-medium text-[#ebebeb]">
                        {t.title}
                      </p>
                      <p className="text-[11.5px] text-[#a6a6a6] mt-1">
                        {t.dueLabel} · {t.priority}
                      </p>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
