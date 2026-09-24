"use client";

import { useEffect } from "react";

export default function HomeEffects() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const glow = document.createElement("div");
    glow.style.cssText = [
      "position:fixed",
      "width:300px",
      "height:300px",
      "border-radius:50%",
      "background:radial-gradient(circle, rgba(102,126,234,0.15) 0%, transparent 70%)",
      "pointer-events:none",
      "z-index:9999",
      "transform:translate(-50%,-50%)",
      "transition:opacity 0.3s ease",
      "opacity:0",
    ].join(";");
    document.body.appendChild(glow);

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let raf = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      glow.style.opacity = "1";
    };
    const onMouseLeave = () => {
      glow.style.opacity = "0";
    };
    const animate = () => {
      currentX += (mouseX - currentX) * 0.1;
      currentY += (mouseY - currentY) * 0.1;
      glow.style.left = `${currentX}px`;
      glow.style.top = `${currentY}px`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const onParallax = (e: MouseEvent) => {
      const mx = e.clientX / window.innerWidth;
      const my = e.clientY / window.innerHeight;
      document.querySelectorAll<HTMLElement>(".shape").forEach((shape, index) => {
        const speed = (index + 1) * 10;
        shape.style.transform = `translate(${(mx - 0.5) * speed}px, ${(my - 0.5) * speed}px)`;
      });
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mousemove", onParallax);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mousemove", onParallax);
      glow.remove();
    };
  }, []);

  return null;
}
