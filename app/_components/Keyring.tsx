"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function Keyring({ compact = false }: { compact?: boolean }) {
  const x = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 14 });
  const rotate = useTransform(springX, [-80, 80], [18, -18]);

  return (
    <motion.div
      className={`relative mx-auto select-none ${compact ? "h-48 w-36" : "h-64 w-52 sm:h-72 sm:w-56"}`}
      style={{ perspective: 600 }}
      initial={{ rotate: -8, y: -16, opacity: 0 }}
      animate={{ rotate: 0, y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 90, damping: 12, delay: 0.35 }}
    >
      <motion.div
        className="absolute inset-0 origin-top cursor-grab active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.7}
        style={{ x: springX, rotate }}
        onDrag={(_, info) => x.set(info.offset.x)}
        onDragEnd={() => x.set(0)}
        whileHover={{ rotate: 4 }}
        aria-hidden
      >
        <svg viewBox="0 0 180 240" className="h-full w-full overflow-visible">
          <path
            d="M90 8 C90 28 90 40 90 52"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="90" cy="62" r="16" fill="none" stroke="currentColor" strokeWidth="3" />
          <path
            d="M90 78 C78 92 74 104 78 118"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <g transform="translate(0 8)">
            <rect
              x="42"
              y="108"
              width="96"
              height="118"
              rx="28"
              fill="#141414"
            />
            <circle cx="90" cy="128" r="7" fill="#f7f7f4" />
            <text
              x="90"
              y="168"
              textAnchor="middle"
              fill="#f7f7f4"
              fontSize="22"
              fontFamily="var(--font-latin), var(--font-pretendard), sans-serif"
            >
              IMD
            </text>
            <text
              x="90"
              y="188"
              textAnchor="middle"
              fill="#f7f7f4"
              fontSize="9"
              letterSpacing="3"
              fontFamily="var(--font-latin), var(--font-pretendard), sans-serif"
            >
              STUDIO
            </text>
            <text
              x="90"
              y="210"
              textAnchor="middle"
              fill="#f7f7f4"
              fontSize="8"
              letterSpacing="1.5"
              fontFamily="var(--font-latin), var(--font-pretendard), sans-serif"
            >
              KEYRING
            </text>
          </g>
        </svg>
      </motion.div>
    </motion.div>
  );
}
