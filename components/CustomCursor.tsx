"use client";

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [isMobile, setIsMobile] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  // Use refs for the actual position and the target position for the lerp logic
  const cursorRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const cursorPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Check if device uses touch
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(pointer: coarse)").matches);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    // Using event delegation for hover state on buttons/links
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest('[role="button"]')
      ) {
        setIsHovering(true);
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest('[role="button"]')
      ) {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mouseover", onMouseOver);
    window.addEventListener("mouseout", onMouseOut);

    // Animation loop for lerp
    let animationFrameId: number;
    const render = () => {
      // Lerp logic: currentPos += (targetPos - currentPos) * amount
      const amount = 0.2; // Adjust for more/less lag
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * amount;
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * amount;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mouseout", onMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-[transform] duration-75`}
      style={{
        // Initially place it off-screen so you don't see it in upper-left corner
        transform: "translate3d(-100px, -100px, 0)",
      }}
    >
      <div
        className={`text-[28px] leading-none transition-all duration-200 origin-center ${
          isClicking
            ? "scale-125"
            : isHovering
            ? "scale-150 animate-pulse origin-bottom"
            : "scale-100"
        }`}
        style={{
          transform: `rotate(-45deg) ${isClicking ? "scale(1.3)" : isHovering ? "scale(1.4)" : "scale(1)"}`,
        }}
      >
        <div className={isHovering ? "animate-wiggle" : ""}>
          🌶️
        </div>
      </div>
    </div>
  );
}
