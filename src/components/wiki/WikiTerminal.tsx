"use client";

import { useEffect, useState } from "react";
import { WikiWord } from "./WikiWord";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";

interface WikiTerminalProps {
  topic: string;
  definition: string;
  asciiArt: string;
  isLoading: boolean;
  onWordClick: (word: string) => void;
}

export function WikiTerminal({
  topic,
  definition,
  asciiArt,
  isLoading,
  onWordClick,
}: WikiTerminalProps) {
  const words = definition.split(/\s+/);

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <Skeleton className="h-48 w-full bg-muted/20 rounded-lg" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-3/4 bg-muted/20" />
          <Skeleton className="h-4 w-full bg-muted/20" />
          <Skeleton className="h-4 w-5/6 bg-muted/20" />
          <Skeleton className="h-4 w-2/3 bg-muted/20" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      {asciiArt && (
        <div className="bg-card/50 p-6 rounded-lg border border-border/50 overflow-x-auto select-none">
          <pre className="ascii-art text-[10px] md:text-xs text-primary leading-none text-center">
            {asciiArt}
          </pre>
        </div>
      )}

      <div className="prose prose-invert max-w-none">
        <h1 className="text-3xl md:text-4xl font-light tracking-tight text-secondary mb-6 capitalize">
          {topic}
        </h1>
        <div className="text-lg leading-relaxed text-foreground/90 font-light">
          {words.map((word, i) => (
            <WikiWord key={`${word}-${i}`} word={word} onClick={onWordClick} />
          ))}
        </div>
      </div>
    </div>
  );
}