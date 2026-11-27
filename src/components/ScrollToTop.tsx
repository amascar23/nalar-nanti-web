"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    const toggleVisibility = () => {
      if (window.scrollY > 350) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className={`fixed bottom-4 right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-30 transition-all duration-300 pointer-events-none ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4"
      }`}
    >
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Kembali ke atas halaman"
        title="Kembali ke atas"
        className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-gradient-to-br from-[#FAF7F2]/90 to-[#F3EDE2]/90 dark:from-[#26221F]/90 dark:to-[#1C1917]/90 backdrop-blur-md border border-[#E5DDD0] dark:border-[#3A332E] text-[#3E362E] dark:text-[#EDE6DC] hover:text-[#FAF7F2] hover:bg-gradient-to-r hover:from-[#D4B59D] hover:via-[#C8A98E] hover:to-[#B9967A] hover:border-[#C8A98E] shadow-card hover:shadow-floating flex items-center justify-center transition-all duration-300 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-[#C8A98E]/50"
      >
        <ArrowUp className="w-4 h-4 text-[#7A6F64] dark:text-[#A89F94] group-hover:text-[#FAF7F2] group-hover:-translate-y-0.5 transition-all" />
      </button>
    </div>
  );
}
