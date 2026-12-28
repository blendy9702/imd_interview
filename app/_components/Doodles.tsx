type DoodleProps = {
  className?: string;
};

export function StarBurst({ className = "h-10 w-10" }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path
        d="M32 4 L35 26 L58 22 L38 34 L52 56 L32 40 L12 56 L26 34 L6 22 L29 26 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Spark({ className = "h-8 w-8" }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path d="M24 3 V45" stroke="currentColor" strokeWidth="1.4" />
      <path d="M4 24 H44" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 10 L38 38" stroke="currentColor" strokeWidth="1.2" />
      <path d="M38 10 L10 38" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function FlowerSketch({ className = "h-16 w-16" }: DoodleProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <path
        d="M40 38 C34 22 22 20 24 32 C26 42 36 42 40 38 C44 22 58 20 56 32 C54 42 44 42 40 38 C28 44 24 58 36 56 C44 54 42 44 40 38 C52 44 58 58 46 56 C38 54 40 44 40 38"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M40 40 V70" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Scribble({ className = "h-8 w-24" }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 28" className={className} aria-hidden>
      <path
        d="M4 16 C18 4 28 24 42 14 C56 4 64 24 80 12 C92 4 104 20 116 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
