"use client";

import { ClickMode } from "@/app/lib/types";
import { 
  BookOpen, 
  History, 
  Dna, 
  Sparkles, 
  Languages, 
  Wand2,
  Bookmark
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WikiToolbarProps {
  currentMode: ClickMode;
  onModeChange: (mode: ClickMode) => void;
  onSave: () => void;
  isSaved: boolean;
}

export function WikiToolbar({ currentMode, onModeChange, onSave, isSaved }: WikiToolbarProps) {
  const modes: { id: ClickMode; label: string; icon: any; color: string }[] = [
    { id: "definition", label: "Alchemy", icon: BookOpen, color: "text-primary" },
    { id: "etymology", label: "Etymology", icon: History, color: "text-blue-400" },
    { id: "morphology", label: "Morphology", icon: Dna, color: "text-emerald-400" },
    { id: "thesaurus", label: "Thesaurus", icon: Languages, color: "text-cyan-400" },
    { id: "heka", label: "Heka Mode", icon: Wand2, color: "text-purple-400" },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-card/90 backdrop-blur-lg border border-border/50 rounded-full p-2 flex items-center gap-1 shadow-2xl">
        {modes.map((mode) => (
          <Button
            key={mode.id}
            variant="ghost"
            size="sm"
            onClick={() => onModeChange(mode.id)}
            className={cn(
              "rounded-full px-4 h-9 flex items-center gap-2 transition-all",
              currentMode === mode.id 
                ? "bg-muted text-foreground" 
                : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
            )}
          >
            <mode.icon className={cn("w-4 h-4", currentMode === mode.id ? mode.color : "")} />
            <span className="hidden sm:inline-block text-xs font-medium uppercase tracking-wider">
              {mode.label}
            </span>
          </Button>
        ))}
        <div className="w-px h-4 bg-border/50 mx-1" />
        <Button
          variant="ghost"
          size="icon"
          onClick={onSave}
          className={cn(
            "rounded-full w-9 h-9",
            isSaved ? "text-primary" : "text-muted-foreground"
          )}
        >
          <Bookmark className={cn("w-4 h-4", isSaved ? "fill-current" : "")} />
        </Button>
      </div>
    </div>
  );
}