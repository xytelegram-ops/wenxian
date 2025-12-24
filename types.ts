
export interface RelatedPaper {
  title: string;
  authors: string;
  year: string;
  journal: string;
  link: string;
}

export interface JournalInfo {
  id: string;
  name: string;
  issn?: string;
  impactFactor?: string;
  jcrQuartile?: string; // Q1, Q2, Q3, Q4
  casPartition?: string; // 1区, 2区, etc.
  discipline?: string;
  description?: string;
  // Metadata for citation
  authors?: string;
  year?: string;
  title?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  // New: Research intelligence
  relatedPapers?: RelatedPaper[];
  synthesisSummary?: string;
  searchSources: Array<{
    title: string;
    uri: string;
  }>;
}

export enum SearchMode {
  JOURNAL = 'journal',
  PAPER = 'paper'
}

export type CitationStyle = 'APA' | 'MLA' | 'GB/T 7714' | 'Chicago' | 'BibTeX';
