"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export function BackButton({ label = "返回上一页" }: { label?: string }) {
  const router = useRouter();

  return (
    <button type="button" className="back-button" onClick={() => router.back()}>
      <ArrowLeft size={18} aria-hidden />
      {label}
    </button>
  );
}
