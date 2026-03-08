"use client";

import { cn } from "@/lib/utils";

interface WikiWordProps {
  word: string;
  onClick: (word: string) => void;
  className?: string;
}

export function WikiWord({ word, onClick, className }: WikiWordProps) {
  // Extract word content vs punctuation
  const match = word.match(/^([^\w\s]*)(.*?)(\W*)$/);
  if (!match) return <span className={className}>{word} </span>;

  const [_, prefix, core, suffix] = match;
  
  if (!core) return <span className={className}>{word} </span>;

  return (
    <span className={cn("inline-block", className)}>
      {prefix}
      <button
        onClick={() => onClick(core)}
        className="transition-colors hover:text-secondary hover:underline underline-offset-4 focus:outline-none decoration-secondary/30"
      >
        {core}
      </button>
      {suffix}{" "}
    </span>
  );
}