export interface Song {
  id: string;
  title_primary: string;
  title_english?: string;
  title_devanagari?: string;
  lyrics_english?: string;
  lyrics_devanagari?: string;
  song_language?: 'English' | 'Hindi' | 'Marathi' | 'All';
  tags: string[];
  created_at: string;
  updated_at: string;
  search_keywords: string[];
}

export interface Tag {
  id: string;
  name: string;
  created_at: string;
}

export type LanguageFilter = 'All' | 'English' | 'Hindi' | 'Marathi';
export type ScriptType = 'English' | 'Devanagari';
