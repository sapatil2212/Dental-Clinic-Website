"use client";

import { useState, useRef, useEffect } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeLabel?: string;
  afterLabel?: string;
  beforeBg?: string; // CSS style or background
  afterBg?: string;  // CSS style or background
  heightClass?: string;
}

export default function BeforeAfterSlider({
  beforeLabel = "Before Treatment",
  afterLabel = "After Total 32 Care",
  beforeBg = "linear-gradient(to right, #fde047, #fef08a)", // mimicking stained teeth color gradient
  afterBg = "linear-gradient(to right, #e0f2fe, #f0f9ff)",   // mimicking pristine white teeth color gradient
  heightClass = "h-[300px] md:h-[400px]"
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchend", handleMouseUp);
    window.addEventListener("touchmove", handleTouchMove);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchend", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-3xl border border-slate-200 select-none shadow-xl ${heightClass}`}
    >
      {/* After Container (Right Side / Full Background) */}
      <div 
        className="absolute inset-0 flex items-center justify-center bg-sky-50"
        style={{ background: afterBg }}
      >
        <div className="text-center p-6 space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-600">
            ★ Perfect 10/10 Smile
          </div>
          <h4 className="text-3xl font-extrabold font-outfit text-slate-800 tracking-tight">Sparkling Confident Teeth</h4>
          <p className="text-sm text-slate-500 max-w-xs mx-auto">100% plaque-free, healthy enamel restoration.</p>
        </div>
        <span className="absolute bottom-4 right-4 rounded-full bg-slate-900/40 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
          {afterLabel}
        </span>
      </div>

      {/* Before Container (Left Side / Clipped Overlay) */}
      <div 
        className="absolute inset-0 overflow-hidden flex items-center justify-center"
        style={{ 
          width: `${sliderPosition}%`, 
          background: beforeBg,
          transition: isDragging.current ? "none" : "width 0.15s ease-out" 
        }}
      >
        {/* We need a fixed width content area so it doesn't squish when sliding */}
        <div 
          className="absolute inset-0 flex items-center justify-center"
          style={{ width: containerRef.current?.getBoundingClientRect().width || "100%" }}
        >
          <div className="text-center p-6 space-y-2 grayscale-[30%] opacity-80">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-700">
              ⚠️ Plaque & Tartar Build-up
            </div>
            <h4 className="text-3xl font-extrabold font-outfit text-yellow-800 tracking-tight">Dull & Discolored Enamel</h4>
            <p className="text-sm text-yellow-900/60 max-w-xs mx-auto">Experiencing tartar deposits and micro-staining.</p>
          </div>
        </div>
        <span className="absolute bottom-4 left-4 rounded-full bg-slate-900/40 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider whitespace-nowrap">
          {beforeLabel}
        </span>
      </div>

      {/* Draggable Divider Handle */}
      <div 
        className="absolute bottom-0 top-0 w-1 bg-white cursor-ew-resize z-10"
        style={{ 
          left: `${sliderPosition}%`,
          transition: isDragging.current ? "none" : "left 0.15s ease-out" 
        }}
        onMouseDown={(e) => {
          e.preventDefault();
          isDragging.current = true;
        }}
        onTouchStart={(e) => {
          isDragging.current = true;
        }}
      >
        <div className="absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-xl flex items-center justify-center border border-slate-200 text-slate-700 hover:text-teal-600 transition-colors">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
