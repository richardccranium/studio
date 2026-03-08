"use client";

import { X, Sparkles, History, Dna, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";

interface WikiAnalysisProps {
  word: string;
  type: 'etymology' | 'morphology' | 'thesaurus' | 'heka';
  data: any;
  isLoading: boolean;
  onClose: () => void;
}

export function WikiAnalysis({ word, type, data, isLoading, onClose }: WikiAnalysisProps) {
  const iconMap = {
    etymology: History,
    morphology: Dna,
    thesaurus: Languages,
    heka: Sparkles,
  };

  const Icon = iconMap[type];

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[400px] bg-card/95 backdrop-blur-xl border-l border-border/50 z-[60] shadow-2xl animate-in slide-in-from-right duration-300">
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Icon className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-light tracking-tight capitalize">{type}</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            <div className="pb-4 border-b border-border/20">
              <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Term</span>
              <h3 className="text-2xl font-semibold text-secondary">{word}</h3>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-4 w-full bg-muted/50" />
                <Skeleton className="h-4 w-5/6 bg-muted/50" />
                <Skeleton className="h-32 w-full bg-muted/50" />
              </div>
            ) : (
              <div className="space-y-6">
                {type === 'etymology' && data && (
                  <div className="space-y-4">
                    <p className="text-foreground/90 leading-relaxed font-light">{data.etymology}</p>
                    {data.language_of_origin && (
                      <p className="text-sm">
                        <span className="text-muted-foreground">Origin: </span>
                        <span className="text-primary">{data.language_of_origin}</span>
                      </p>
                    )}
                  </div>
                )}

                {type === 'morphology' && data && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      {data.morphemes?.map((m: any, i: number) => (
                        <div key={i} className="p-3 bg-muted/30 rounded-lg border border-border/30">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-mono text-secondary">{m.value}</span>
                            <span className="text-[10px] uppercase tracking-tighter bg-muted px-1.5 py-0.5 rounded text-muted-foreground">{m.type}</span>
                          </div>
                          <p className="text-xs text-foreground/80">{m.meaning}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-foreground/70 italic leading-relaxed">{data.explanation}</p>
                  </div>
                )}

                {type === 'thesaurus' && data && (
                  <div className="flex flex-wrap gap-2">
                    {data.synonyms?.map((s: string, i: number) => (
                      <span key={i} className="px-3 py-1 bg-muted/30 hover:bg-muted/50 transition-colors border border-border/30 rounded-full text-sm text-primary">
                        {s}
                      </span>
                    ))}
                  </div>
                )}

                {type === 'heka' && data && (
                  <div className="space-y-6">
                    <div className="p-4 bg-purple-900/10 border border-purple-500/20 rounded-lg">
                      <p className="text-purple-300 text-sm italic font-light">
                        "{data.resonance}"
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Essence</span>
                        <p className="text-foreground/90 font-light leading-relaxed">{data.essence}</p>
                      </div>
                      <div>
                        <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Correspondence</span>
                        <p className="text-primary font-medium">{data.correspondence}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
