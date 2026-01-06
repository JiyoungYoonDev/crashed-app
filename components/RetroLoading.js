// components/RetroLoadingBar.tsx
"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function RetroLoadingBar() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPercent((p) => (p >= 100 ? 0 : p + 2));
    }, 120);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-[420px] mx-auto mt-32 text-center font-['Press_Start_2P'] text-xs text-slate-100">
      <div className="mb-4 tracking-[0.25em] drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">
        LOADING...
      </div>

      <div className="p-2 border-[3px] border-[#f2d26b] shadow-[0_0_0_2px_#5a340f,0_0_20px_rgba(242,210,107,0.6)] bg-[#140c2a]">
        <div className="relative w-full h-[26px] rounded bg-[#1b1235] shadow-[inset_0_0_0_2px_#35215b,0_0_15px_rgba(0,0,0,0.8)] overflow-hidden">
          {/* fill */}
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right,#ffce54,#ff9642,#ffce54,#ff9642,#ffce54)",
              imageRendering: "pixelated",
            }}
            initial={{ width: "0%" }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.15, ease: "linear" }}
          />

          {/* glow */}
          <motion.div
            className="absolute -top-[40%] -left-[30%] w-[40%] h-[180%]"
            style={{
              background:
                "linear-gradient(120deg,transparent,rgba(255,255,255,0.75),transparent)",
              mixBlendMode: "screen",
              filter: "blur(1px)",
            }}
            animate={{ x: ["-30%", "180%"] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
          />
        </div>
      </div>

      <div className="mt-2 tracking-[0.3em] text-[#f2d26b] drop-shadow-[0_0_6px_rgba(242,210,107,0.7)]">
        {percent.toString().padStart(3, " ")}%
      </div>
    </div>
  );
}
