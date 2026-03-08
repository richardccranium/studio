"use client";

import { useState } from "react";
import { Search, Shuffle, FlaskConical, Book, History } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WikiHeaderProps {
  onSearch: (topic: string) => void;
  onRandom: () => void;
  onToggleLibrary: () => void;
  onToggleHistory: () => void;
}

const SUGGESTED_TOPICS = ["Alchemy", "Gnosis", "Hermeticism", "Cosmos", "Archetype", "Aether"];

export function WikiHeader({ onSearch, onRandom, onToggleLibrary, onToggleHistory }: WikiHeaderProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-4xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center gap-4">
        <div className="flex items-center gap-2 mr-auto">
          <FlaskConical className="w-6 h-6 text-primary" />
          <span className="text-xl font-light tracking-widest text-foreground uppercase hidden sm:inline-block">
            Wiki-Alchemy
          </span>
        </div>

        <div className="flex flex-col gap-2 flex-1 max-w-md w-full">
          <form onSubmit={handleSubmit} className="relative w-full">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topic..."
              className="bg-card/50 border-border/50 pl-10 h-10 ring-offset-background"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          </form>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_TOPICS.map(topic => (
              <button
                key={topic}
                onClick={() => onSearch(topic)}
                className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors border border-border/30 px-2 py-0.5 rounded-full"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onRandom}
            title="Random Topic"
            className="hover:bg-primary/10 hover:text-primary transition-colors"
          >
            <Shuffle className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleHistory}
            title="History"
            className="hover:bg-primary/10 hover:text-primary transition-colors"
          >
            <History className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleLibrary}
            title="Personal Library"
            className="hover:bg-primary/10 hover:text-primary transition-colors"
          >
            <Book className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
