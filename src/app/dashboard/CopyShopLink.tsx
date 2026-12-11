"use client";

import { useState } from "react";
import { buttonClass } from "@/components/ui/Button";

export function CopyShopLink({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const url = `${window.location.origin}/shop/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your shop link:", url);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={buttonClass("secondary", "py-2")}
    >
      {copied ? "Copied" : "Copy shop link"}
    </button>
  );
}