import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    setEnabled(!isTouch);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let x = 0, y = 0, rx = 0, ry = 0;

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    const onEnter = () => ring.current?.classList.add("scale-150", "border-white/40");
    const onLeave = () => ring.current?.classList.remove("scale-150", "border-white/40");

    const loop = () => {
      rx += (x - rx) * 0.12;
      ry += (y - ry) * 0.12;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    document.querySelectorAll("a, button, [data-cursor='hover']").forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.querySelectorAll("a, button, [data-cursor='hover']").forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block
                   h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full
                   border border-white/20 backdrop-blur transition-transform duration-150"
      />
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block
                   h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
      />
    </>
  );
}
