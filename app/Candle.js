"use client";
import { useEffect, useRef } from "react";

export default function Candle() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let sway = 0, speed = 0, wind = 0, frame, motes = [];
    const move = (e) => { wind = Math.max(-18, Math.min(18, e.movementX)); };
    c.addEventListener("pointermove", move);
    const flame = (w, h, color, blur) => {
      x.beginPath(); x.moveTo(100, 150);
      x.bezierCurveTo(100 - w, 148, 100 - w * 0.7, 150 - h * 0.45, 100 + sway, 150 - h);
      x.bezierCurveTo(100 + w * 0.7 + sway * 0.3, 150 - h * 0.45, 100 + w, 148, 100, 150);
      x.fillStyle = color; x.shadowColor = color; x.shadowBlur = blur; x.fill();
    };
    const draw = (t) => {
      // a damped spring: the flame is pushed by drafts and settles back
      speed += (Math.sin(t / 430) * 3 + Math.sin(t / 170) + wind - sway) * 0.02;
      speed *= 0.92; sway += speed; wind *= 0.9;
      x.clearRect(0, 0, 200, 260); x.shadowBlur = 0;
      const halo = x.createRadialGradient(100, 120, 5, 100, 120, 100);
      halo.addColorStop(0, `rgba(245,183,51,${0.35 + Math.sin(t / 700) * 0.06})`); halo.addColorStop(1, "rgba(245,183,51,0)");
      x.fillStyle = halo; x.fillRect(0, 0, 200, 260);
      const wax = x.createLinearGradient(75, 0, 125, 0);
      wax.addColorStop(0, "#b8a78a"); wax.addColorStop(0.45, "#fff3d8"); wax.addColorStop(1, "#8f8069");
      x.fillStyle = wax; x.beginPath(); x.roundRect(76, 160, 48, 95, 10); x.fill();
      x.fillStyle = "#3a2a18"; x.fillRect(99, 148, 2, 13);
      const h = 72 + Math.sin(t / 120) * 3 + Math.sin(t / 310) * 4;
      flame(24, h, "#f08a1c", 30); flame(16, h * 0.72, "#ffd35c", 16); flame(7, h * 0.38, "#fffbe9", 10);
      if (!still && Math.random() < 0.05) motes.push({ x: 90 + Math.random() * 20, y: 90, a: 1 });
      motes = motes.filter((m) => m.a > 0);
      motes.forEach((m) => { m.y -= 0.4; m.x += Math.sin(m.y / 14) * 0.3; m.a -= 0.006; x.fillStyle = `rgba(255,214,120,${m.a})`; x.beginPath(); x.arc(m.x, m.y, 1.4, 0, 7); x.fill(); });
      if (!still) frame = requestAnimationFrame(draw);
    };
    draw(0);
    return () => { cancelAnimationFrame(frame); c.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} width={200} height={260} aria-label="A lit candle" className="shrink-0" />;
}
