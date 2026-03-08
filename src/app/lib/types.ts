export type ClickMode = 'definition' | 'etymology' | 'morphology' | 'thesaurus' | 'heka';

export interface WikiHistoryItem {
  id: string;
  topic: string;
  timestamp: number;
}

export interface LibraryItem {
  id: string;
  topic: string;
  definition: string;
  asciiArt: string;
  timestamp: number;
}