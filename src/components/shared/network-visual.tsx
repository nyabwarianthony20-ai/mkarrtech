"use client";

import { motion } from "framer-motion";
import { Cloud, Laptop, Server, ShieldCheck, Smartphone, Wifi } from "lucide-react";

const nodes = [
  { Icon: Cloud, top: "6%", left: "42%", delay: 0 },
  { Icon: Server, top: "38%", left: "6%", delay: 0.15 },
  { Icon: Laptop, top: "68%", left: "20%", delay: 0.3 },
  { Icon: Smartphone, top: "72%", left: "68%", delay: 0.45 },
  { Icon: ShieldCheck, top: "38%", left: "82%", delay: 0.6 },
  { Icon: Wifi, top: "6%", left: "78%", delay: 0.75 },
];

const lines = [
  "M 220 60 L 100 190",
  "M 220 60 L 340 190",
  "M 100 190 L 150 330",
  "M 340 190 L 300 330",
  "M 150 330 L 300 330",
  "M 220 60 L 220 200",
];

export function NetworkVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-lg" aria-hidden="true">
      <svg viewBox="0 0 440 400" className="absolute inset-0 h-full w-full overflow-visible">
        {lines.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            stroke="url(#lineGradient)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: "easeOut" }}
          />
        ))}
        <defs>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
      </svg>

      <motion.div
        className="absolute left-1/2 top-[30%] flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-electric shadow-xl shadow-electric/30"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Cloud className="size-9 text-white" />
      </motion.div>

      {nodes.map(({ Icon, top, left, delay }, i) => (
        <motion.div
          key={i}
          className="absolute flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-hairline bg-white shadow-md"
          style={{ top, left }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, y: [0, -6, 0] }}
          transition={{
            scale: { duration: 0.5, delay: delay + 0.3 },
            opacity: { duration: 0.5, delay: delay + 0.3 },
            y: { duration: 3.5, repeat: Infinity, delay: delay + 1, ease: "easeInOut" },
          }}
        >
          <Icon className="size-6 text-electric" />
        </motion.div>
      ))}

      <div
        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-electric/10 via-cyan/5 to-transparent blur-2xl"
        aria-hidden="true"
      />
    </div>
  );
}
