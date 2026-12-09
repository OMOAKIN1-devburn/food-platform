"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { clearFinishedOrders } from "./actions";

export function ClearFinished() {
  const [pending, startTransition] = useTransition();
  return (
    <Button
      type="button"
      variant="secondary"
      className="py-2"
      disabled={pending}
      onClick={() => {
        if (window.confirm("Delete ALL completed and cancelled orders? This cannot be undone.")) {
          startTransition(async () => {
            await clearFinishedOrders();
          });
        }
      }}
    >
      {pending ? "Clearing..." : "Clear all"}
    </Button>
  );
}