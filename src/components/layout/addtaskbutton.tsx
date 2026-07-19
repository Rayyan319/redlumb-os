"use client";

import { useState } from "react";
import AddTaskForm from "./addtaskform";

export default function AddTaskButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg bg-white px-5 py-3 text-sm font-medium text-black hover:bg-neutral-200 transition"
      >
        + Add Task
      </button>

      {open && (
        <AddTaskForm
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}