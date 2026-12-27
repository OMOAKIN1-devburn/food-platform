"use client";

import { useOptimistic, useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { deleteOrder, updateOrderStatus } from "./actions";

const STEP: Record<string, { next: string; label: string }> = {
  NEW: { next: "CONFIRMED", label: "Accept order" },
  CONFIRMED: { next: "PREPARING", label: "Start preparing" },
  PREPARING: { next: "OUT_FOR_DELIVERY", label: "Out for delivery" },
  OUT_FOR_DELIVERY: { next: "DELIVERED", label: "Mark delivered" },
};

export function OrderActions({
  orderId,
  status,
}: {
  orderId: string;
  status: string;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [shown, setShown] = useOptimistic(status);
  const step = STEP[shown];
   if (shown === "DELIVERED" || shown === "CANCELLED") {
    return (
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="secondary"
          className="py-2"
          disabled={pending}
          onClick={() => {
            if (!window.confirm("Delete this order? This cannot be undone.")) return;
            setError("");
            startTransition(async () => {
              const result = await deleteOrder(orderId);
              if (!result.ok) setError(result.message ?? "Something went wrong.");
            });
          }}
        >
          {pending && shown === status ? "Deleting..." : "Delete order"}
        </Button>
        {error && <p className="text-base text-chili">{error}</p>}
      </div>
    );
  }
  if (!step) return null;

  function change(next: string) {
    setError("");
    startTransition(async () => {
      setShown(next);
      const result = await updateOrderStatus(orderId, next);
      if (!result.ok) setError(result.message ?? "Something went wrong.");
    });
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <Button
        type="button"
        className="py-2"
        disabled={pending}
        onClick={() => change(step.next)}
      >
        {step.label}
      </Button>
      <Button
        type="button"
        variant="secondary"
        className="py-2"
        disabled={pending}
        onClick={() => {
          if (window.confirm("Cancel this order?")) change("CANCELLED");
        }}
      >
        Cancel order
      </Button>
      {error && <p className="text-base text-chili">{error}</p>}
    </div>
  );
}