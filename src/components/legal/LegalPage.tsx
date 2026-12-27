"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, FileText, RotateCcw, ShieldCheck } from "lucide-react";

const links = [
  { href: "/privacy", label: "Privacy", Icon: ShieldCheck },
  { href: "/terms", label: "Terms", Icon: FileText },
  { href: "/refunds", label: "Refunds", Icon: RotateCcw },
];

export function LegalLinks({ className = "", replace = false }: { className?: string; replace?: boolean }) {
  return (
    <nav className={`legal-links flex flex-wrap justify-center gap-2 px-4 py-4 text-base ${className}`}>
      {links.map(({ href, label, Icon }) => (
        <Link key={href} href={href} replace={replace}
          className="flex items-center gap-2 border border-line bg-white px-3 py-2 text-ink">
          <Icon className="size-4 text-chili" aria-hidden />
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  const router = useRouter();

  function goBack() {
    if (window.history.length > 1) router.back();
    else router.push("/");
  }

  return (
    <main className="legal-page mx-auto w-full max-w-2xl flex-1 px-5 pb-10">
      <div className="sticky top-0 bg-cream py-3">
        <button type="button" onClick={goBack}
          className="flex items-center gap-2 border border-line bg-white px-3 py-2 text-base font-medium">
          <ArrowLeft className="size-5 text-chili" aria-hidden />
          Back
        </button>
      </div>
      <h1 className="mt-4 text-3xl">{title}</h1>
      <p className="mt-2 text-sm text-muted">Last updated: 28 December 2026</p>
      {sections.map(([heading, text]) => (
        <section key={heading} className="mt-6">
          <h2 className="text-xl">{heading}</h2>
          <p className="mt-2 text-base">{text}</p>
        </section>
      ))}
      <h2 className="mt-6 text-xl">Contact the owner</h2>
      <p className="mt-2 text-base">Email haroldburn03@gmail.com or call/WhatsApp +234 816 694 0771.</p>
      <LegalLinks replace className="mt-6" />
    </main>
  );
}
