"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";

export function MobileBookingBar({ phone }: { phone: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 px-4 pt-3 backdrop-blur-md transition-transform duration-300 sm:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex gap-3">
        <a
          href={`tel:${phone}`}
          aria-label="Llamar a la clínica"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border bg-card transition-colors hover:bg-muted"
        >
          <Phone size={20} aria-hidden="true" />
        </a>
        <Link
          href="/reservar"
          className="flex h-12 flex-1 items-center justify-center rounded-md bg-pink-600 text-base font-medium text-white shadow-sm transition-all active:scale-[0.98]"
        >
          Agendar cita
        </Link>
      </div>
    </div>
  );
}