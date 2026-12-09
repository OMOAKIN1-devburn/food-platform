"use client";

import { useState, useTransition } from "react";
import { deleteMenuItem, setItemAvailability } from "./actions";

type Done = { ok: boolean; message?: string };

export function MenuRowActions({
  id,
  name,
  available,
}: {
  id: string;
  name: string;
  available: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function run(task: () => Promise<Done>) {
    setError("");
    startTransition(async () => {
      const result = await task();
      if (!result.ok) setError(result.message ?? "Something went wrong.");
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-5 text-base">
      <button
        type="button"
        disabled={pending}
        onClick={() => run(() => setItemAvailability(id, !available))}
        className="py-2 text-chili underline disabled:opacity-50"
      >
        {available ? "Hide" : "Show"}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (window.confirm(`Delete "${name}"? This cannot be undone.`)) {
            run(() => deleteMenuItem(id));
          }
        }}
        className="py-2 text-muted underline disabled:opacity-50"
      >
        Delete
      </button>
      {error && <span className="text-sm text-chili">{error}</span>}
    </div>
  );
}