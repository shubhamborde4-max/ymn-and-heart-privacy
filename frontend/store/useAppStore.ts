import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Song, Tag, LanguageFilter, ScriptType } from '../types';
import { mockSongs, mockTags } from '../data/mockSongs';

interface AppState {
  // Data
  songs: Song[];
  tags: Tag[];
  
  // Filters
  languageFilter: LanguageFilter;
  scriptType: ScriptType;
  searchQuery: string;
  
  // Admin
  isAdminLoggedIn: boolean;
  
  // Actions
  setSongs: (songs: Song[]) => void;
  addSong: (song: Omit<Song, 'id' | 'created_at' | 'updated_at'>) => void;
  updateSong: (id: string, song: Partial<Song>) => void;
  deleteSong: (id: string) => void;
  
  setTags: (tags: Tag[]) => void;
  addTag: (tag: Omit<Tag, 'id' | 'created_at'>) => void;
  deleteTag: (id: string) => void;
  
  setLanguageFilter: (filter: LanguageFilter) => void;
  setScriptType: (script: ScriptType) => void;
  setSearchQuery: (query: string) => void;
  
  login: (username: string, password: string) => boolean;
  logout: () => void;
  
  // Initialize
  initialize: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  songs: mockSongs,
  tags: mockTags,
  languageFilter: 'All',
  scriptType: 'English',
  searchQuery: '',
  isAdminLoggedIn: false,

  setSongs: (songs) => set({ songs }),
  
  addSong: (songData) => {
    const newSong: Song = {
      ...songData,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    set((state) => ({ songs: [...state.songs, newSong] }));
    // Persist to AsyncStorage
    get().songs.length && AsyncStorage.setItem('songs', JSON.stringify(get().songs));
  },
  
  updateSong: (id, updates) => {
    set((state) => ({
      songs: state.songs.map((song) =>
        song.id === id
          ? { ...song, ...updates, updated_at: new Date().toISOString() }
          : song
      ),
    }));
    AsyncStorage.setItem('songs', JSON.stringify(get().songs));
  },
  
  deleteSong: (id) => {
    set((state) => ({ songs: state.songs.filter((song) => song.id !== id) }));
    AsyncStorage.setItem('songs', JSON.stringify(get().songs));
  },

  setTags: (tags) => set({ tags }),
  
  addTag: (tagData) => {
    const newTag: Tag = {
      ...tagData,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
    };
    set((state) => ({ tags: [...state.tags, newTag] }));
    AsyncStorage.setItem('tags', JSON.stringify(get().tags));
  },
  
  deleteTag: (id) => {
    set((state) => ({ tags: state.tags.filter((tag) => tag.id !== id) }));
    AsyncStorage.setItem('tags', JSON.stringify(get().tags));
  },

  setLanguageFilter: (filter) => set({ languageFilter: filter }),
  setScriptType: (script) => set({ scriptType: script }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  login: (username, password) => {
    // Fixed credentials: Yael/Yael
    if (username === 'Yael' && password === 'Yael') {
      set({ isAdminLoggedIn: true });
      AsyncStorage.setItem('isAdminLoggedIn', 'true');
      return true;
    }
    return false;
  },

  logout: () => {
    set({ isAdminLoggedIn: false });
    AsyncStorage.removeItem('isAdminLoggedIn');
  },

  initialize: async () => {
    try {
      // Load songs
      const storedSongs = await AsyncStorage.getItem('songs');
      if (storedSongs) {
        set({ songs: JSON.parse(storedSongs) });
      }
      
      // Load tags
      const storedTags = await AsyncStorage.getItem('tags');
      if (storedTags) {
        set({ tags: JSON.parse(storedTags) });
      }
      
      // Check admin login status
      const isLoggedIn = await AsyncStorage.getItem('isAdminLoggedIn');
      if (isLoggedIn === 'true') {
        set({ isAdminLoggedIn: true });
      }
    } catch (error) {
      console.error('Failed to load data from AsyncStorage:', error);
    }
  },
}));
