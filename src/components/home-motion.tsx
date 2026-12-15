"use client";

import { useEffect } from "react";

export default function HomeMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-home-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -36px 0px" });

    for (const section of document.querySelectorAll("[data-home] [data-home-reveal]")) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return null;
}
