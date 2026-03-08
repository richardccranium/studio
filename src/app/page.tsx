"use client";

import { useState, useEffect, useCallback } from "react";
import { generateTopicDefinition } from "@/ai/flows/generate-topic-definition-flow";
import { generateTopicAsciiArt } from "@/ai/flows/generate-topic-ascii-art-flow";
import { analyzeWordEtymology } from "@/ai/flows/analyze-word-etymology-flow";
import { analyzeWordMorphology } from "@/ai/flows/analyze-word-morphology-flow";
import { generateWordSynonyms } from "@/ai/flows/generate-word-synonyms-flow";
import { generateHekaEssence } from "@/ai/flows/generate-heka-essence-flow";
import { WikiHeader } from "@/components/wiki/WikiHeader";
import { WikiTerminal } from "@/components/wiki/WikiTerminal";
import { WikiToolbar } from "@/components/wiki/WikiToolbar";
import { WikiAnalysis } from "@/components/wiki/WikiAnalysis";
import { ClickMode, WikiHistoryItem, LibraryItem } from "@/app/lib/types";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { X, Trash2 } from "lucide-react";

const INITIAL_TOPIC = "Alchemy";
const RANDOM_TOPICS = [
  "Metaphysics", "Entropy", "Cybernetics", "Gnosticism", 
  "Emanation", "Synchronicity", "Simulacrum", "Hermeticism",
  "Mandala", "Apotheosis", "Heka", "Aura", "Nebula"
];

export default function Home() {
  const [currentTopic, setCurrentTopic] = useState(INITIAL_TOPIC);
  const [definition, setDefinition] = useState("");
  const [asciiArt, setAsciiArt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const [clickMode, setClickMode] = useState<ClickMode>("definition");
  const [analysisState, setAnalysisState] = useState<{
    word: string;
    type: ClickMode;
    data: any;
    isOpen: boolean;
    isLoading: boolean;
  }>({
    word: "",
    type: "definition",
    data: null,
    isOpen: false,
    isLoading: false,
  });

  const [history, setHistory] = useState<WikiHistoryItem[]>([]);
  const [library, setLibrary] = useState<LibraryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);

  const { toast } = useToast();

  const fetchTopicContent = useCallback(async (topic: string) => {
    setIsLoading(true);
    setAnalysisState(prev => ({ ...prev, isOpen: false }));
    try {
      const [defRes, asciiRes] = await Promise.all([
        generateTopicDefinition({ topic }),
        generateTopicAsciiArt({ topic })
      ]);
      setDefinition(defRes.definition);
      setAsciiArt(asciiRes.asciiArt);
      setCurrentTopic(topic);
      
      const newHistoryItem = {
        id: Math.random().toString(36).substring(7),
        topic,
        timestamp: Date.now()
      };
      setHistory(prev => [newHistoryItem, ...prev.filter(h => h.topic !== topic)].slice(0, 20));
      
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      toast({
        title: "Alchemy Failed",
        description: "The transmutation of this topic was unsuccessful. Try another path.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchTopicContent(INITIAL_TOPIC);
    
    // Load local storage
    const savedLibrary = localStorage.getItem("wiki_alchemy_library");
    if (savedLibrary) setLibrary(JSON.parse(savedLibrary));
    
    const savedHistory = localStorage.getItem("wiki_alchemy_history");
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  useEffect(() => {
    localStorage.setItem("wiki_alchemy_library", JSON.stringify(library));
  }, [library]);

  useEffect(() => {
    localStorage.setItem("wiki_alchemy_history", JSON.stringify(history));
  }, [history]);

  const handleWordClick = async (word: string) => {
    if (clickMode === "definition") {
      fetchTopicContent(word);
    } else {
      setAnalysisState({
        word,
        type: clickMode,
        data: null,
        isOpen: true,
        isLoading: true,
      });

      try {
        let result;
        switch (clickMode) {
          case "etymology":
            result = await analyzeWordEtymology({ word });
            break;
          case "morphology":
            result = await analyzeWordMorphology({ word });
            break;
          case "thesaurus":
            result = await generateWordSynonyms({ word });
            break;
          case "heka":
            result = await generateHekaEssence({ word });
            break;
        }
        setAnalysisState(prev => ({ ...prev, data: result, isLoading: false }));
      } catch (error) {
        setAnalysisState(prev => ({ ...prev, isOpen: false }));
        toast({
          title: "Analysis Interrupted",
          description: "Could not retrieve the hidden essence of this word.",
          variant: "destructive",
        });
      }
    }
  };

  const handleRandom = () => {
    const randomTopic = RANDOM_TOPICS[Math.floor(Math.random() * RANDOM_TOPICS.length)];
    fetchTopicContent(randomTopic);
  };

  const handleSaveToLibrary = () => {
    if (library.find(i => i.topic === currentTopic)) {
      setLibrary(prev => prev.filter(i => i.topic !== currentTopic));
      toast({ title: "Topic Removed", description: "Removed from your personal library." });
    } else {
      const newItem = {
        id: Math.random().toString(36).substring(7),
        topic: currentTopic,
        definition,
        asciiArt,
        timestamp: Date.now()
      };
      setLibrary(prev => [newItem, ...prev]);
      toast({ title: "Topic Saved", description: "Stored in your personal library for later contemplation." });
    }
  };

  const clearHistory = () => {
    setHistory([]);
    toast({ title: "History Cleared", description: "The records of your journey have been transmuted." });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col selection:bg-primary/30">
      <WikiHeader 
        onSearch={fetchTopicContent} 
        onRandom={handleRandom}
        onToggleLibrary={() => setIsLibraryOpen(true)}
        onToggleHistory={() => setIsHistoryOpen(true)}
      />

      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-12 md:py-20 mb-24">
        <WikiTerminal
          topic={currentTopic}
          definition={definition}
          asciiArt={asciiArt}
          isLoading={isLoading}
          onWordClick={handleWordClick}
        />
      </main>

      <WikiToolbar 
        currentMode={clickMode} 
        onModeChange={setClickMode} 
        onSave={handleSaveToLibrary}
        isSaved={!!library.find(i => i.topic === currentTopic)}
      />

      {analysisState.isOpen && (
        <WikiAnalysis
          word={analysisState.word}
          type={analysisState.type as any}
          data={analysisState.data}
          isLoading={analysisState.isLoading}
          onClose={() => setAnalysisState(prev => ({ ...prev, isOpen: false }))}
        />
      )}

      {/* Side Panels */}
      {isLibraryOpen && (
        <div className="fixed inset-0 z-[70] bg-background/80 backdrop-blur-sm flex justify-end">
          <div className="w-full sm:w-[400px] h-full bg-card border-l border-border animate-in slide-in-from-right duration-300 flex flex-col">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-light tracking-widest uppercase">Personal Library</h2>
              <Button variant="ghost" size="icon" onClick={() => setIsLibraryOpen(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <ScrollArea className="flex-1 p-6">
              {library.length === 0 ? (
                <p className="text-muted-foreground italic text-center py-12">Your library is currently empty.</p>
              ) : (
                <div className="space-y-4">
                  {library.map((item) => (
                    <div key={item.id} className="group p-4 bg-muted/20 border border-border/50 rounded-lg hover:border-primary/50 transition-all cursor-pointer" onClick={() => {
                      setCurrentTopic(item.topic);
                      setDefinition(item.definition);
                      setAsciiArt(item.asciiArt);
                      setIsLibraryOpen(false);
                    }}>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-medium text-secondary">{item.topic}</h3>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => {
                          e.stopPropagation();
                          setLibrary(prev => prev.filter(i => i.id !== item.id));
                        }}>
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 font-light">{item.definition}</p>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      )}

      {isHistoryOpen && (
        <div className="fixed inset-0 z-[70] bg-background/80 backdrop-blur-sm flex justify-end">
          <div className="w-full sm:w-[400px] h-full bg-card border-l border-border animate-in slide-in-from-right duration-300 flex flex-col">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-light tracking-widest uppercase">History</h2>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={clearHistory} title="Clear History">
                  <Trash2 className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setIsHistoryOpen(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <ScrollArea className="flex-1 p-6">
              {history.length === 0 ? (
                <p className="text-muted-foreground italic text-center py-12">No records of your journey yet.</p>
              ) : (
                <div className="space-y-2">
                  {history.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        fetchTopicContent(item.topic);
                        setIsHistoryOpen(false);
                      }}
                      className="w-full text-left p-3 hover:bg-muted/50 rounded-md transition-colors flex items-center justify-between group"
                    >
                      <span className="text-foreground group-hover:text-primary transition-colors">{item.topic}</span>
                      <span className="text-[10px] text-muted-foreground uppercase">{new Date(item.timestamp).toLocaleTimeString()}</span>
                    </button>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      )}

      <Toaster />
    </div>
  );
}
