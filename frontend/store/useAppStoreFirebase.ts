import { create } from 'zustand';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  onSnapshot,
  query,
  Timestamp
} from 'firebase/firestore';
import { db } from '../config/firebaseConfig';
import { Song, Tag, LanguageFilter, ScriptType } from '../types';
import { mockSongs, mockTags } from '../data/mockSongs';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AppState {
  // Data
  songs: Song[];
  tags: Tag[];
  
  // Loading states
  isLoading: boolean;
  
  // Filters
  languageFilter: LanguageFilter;
  scriptType: ScriptType;
  searchQuery: string;
  
  // Admin
  isAdminLoggedIn: boolean;
  
  // Actions
  setSongs: (songs: Song[]) => void;
  addSong: (song: Omit<Song, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateSong: (id: string, song: Partial<Song>) => Promise<void>;
  deleteSong: (id: string) => Promise<void>;
  
  setTags: (tags: Tag[]) => void;
  addTag: (tag: Omit<Tag, 'id' | 'created_at'>) => Promise<void>;
  deleteTag: (id: string) => Promise<void>;
  
  setLanguageFilter: (filter: LanguageFilter) => void;
  setScriptType: (script: ScriptType) => void;
  setSearchQuery: (query: string) => void;
  
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  
  // Initialize
  initialize: () => Promise<void>;
  initializeFirestoreListeners: () => void;
  seedFirebaseData: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  songs: [],
  tags: [],
  isLoading: true,
  languageFilter: 'All',
  scriptType: 'English',
  searchQuery: '',
  isAdminLoggedIn: false,

  setSongs: (songs) => set({ songs }),
  
  addSong: async (songData) => {
    try {
      const newSong = {
        ...songData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      
      // Add to Firebase - the onSnapshot listener will automatically update local state
      // Do NOT manually update local state here to avoid duplicate key errors
      await addDoc(collection(db, 'songs'), newSong);
      console.log('✅ Song added to Firebase, waiting for listener update...');
    } catch (error) {
      console.error('Error adding song:', error);
      throw error;
    }
  },
  
  updateSong: async (id, updates) => {
    try {
      const songRef = doc(db, 'songs', id);
      const updateData = {
        ...updates,
        updated_at: new Date().toISOString(),
      };
      
      // Update in Firebase - the onSnapshot listener will automatically update local state
      await updateDoc(songRef, updateData);
      console.log('✅ Song updated in Firebase, waiting for listener update...');
    } catch (error) {
      console.error('Error updating song:', error);
      throw error;
    }
  },
  
  deleteSong: async (id) => {
    try {
      // Delete from Firebase - the onSnapshot listener will automatically update local state
      await deleteDoc(doc(db, 'songs', id));
      console.log('✅ Song deleted from Firebase, waiting for listener update...');
    } catch (error) {
      console.error('Error deleting song:', error);
      throw error;
    }
  },

  setTags: (tags) => set({ tags }),
  
  addTag: async (tagData) => {
    try {
      const newTag = {
        ...tagData,
        created_at: new Date().toISOString(),
      };
      
      // Add to Firebase - the onSnapshot listener will automatically update local state
      await addDoc(collection(db, 'tags'), newTag);
      console.log('✅ Tag added to Firebase, waiting for listener update...');
    } catch (error) {
      console.error('Error adding tag:', error);
      throw error;
    }
  },
  
  deleteTag: async (id) => {
    try {
      // Delete from Firebase - the onSnapshot listener will automatically update local state
      await deleteDoc(doc(db, 'tags', id));
      console.log('✅ Tag deleted from Firebase, waiting for listener update...');
    } catch (error) {
      console.error('Error deleting tag:', error);
      throw error;
    }
  },

  setLanguageFilter: (filter) => set({ languageFilter: filter }),
  setScriptType: (script) => set({ scriptType: script }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  login: async (username, password) => {
    // Fixed credentials: Yael/Yael
    if (username === 'Yael' && password === 'Yael') {
      set({ isAdminLoggedIn: true });
      await AsyncStorage.setItem('isAdminLoggedIn', 'true');
      return true;
    }
    return false;
  },

  logout: async () => {
    set({ isAdminLoggedIn: false });
    await AsyncStorage.removeItem('isAdminLoggedIn');
  },

  seedFirebaseData: async () => {
    try {
      console.log('Seeding Firebase with initial data...');
      
      // Set a timeout for Firebase operations
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Firebase timeout')), 5000)
      );
      
      const seedPromise = (async () => {
        // Check if data already exists
        const songsSnapshot = await getDocs(collection(db, 'songs'));
        const tagsSnapshot = await getDocs(collection(db, 'tags'));
        
        if (songsSnapshot.empty) {
          console.log('Adding songs to Firebase...');
          for (const song of mockSongs) {
            const { id, ...songData } = song;
            await addDoc(collection(db, 'songs'), songData);
          }
          console.log(`✅ Added ${mockSongs.length} songs to Firebase`);
        } else {
          console.log('Songs already exist in Firebase');
        }
        
        if (tagsSnapshot.empty) {
          console.log('Adding tags to Firebase...');
          for (const tag of mockTags) {
            const { id, ...tagData } = tag;
            await addDoc(collection(db, 'tags'), tagData);
          }
          console.log(`✅ Added ${mockTags.length} tags to Firebase`);
        } else {
          console.log('Tags already exist in Firebase');
        }
      })();
      
      await Promise.race([seedPromise, timeoutPromise]);
    } catch (error) {
      console.warn('Firebase seeding failed or timed out:', error);
      throw error; // Re-throw to trigger fallback
    }
  },

  initializeFirestoreListeners: () => {
    try {
      // Listen to songs collection
      const songsQuery = query(collection(db, 'songs'));
      onSnapshot(songsQuery, (snapshot) => {
        const songsMap = new Map<string, Song>();
        
        // Use Map to ensure no duplicates by ID
        snapshot.docs.forEach((doc) => {
          if (doc.id) {
            songsMap.set(doc.id, {
              id: doc.id,
              ...doc.data(),
            } as Song);
          }
        });
        
        const songs = Array.from(songsMap.values());
        set({ songs, isLoading: false });
        console.log(`✅ Loaded ${songs.length} songs from Firebase (deduplicated)`);
      });

      // Listen to tags collection
      const tagsQuery = query(collection(db, 'tags'));
      onSnapshot(tagsQuery, (snapshot) => {
        const tagsMap = new Map<string, Tag>();
        
        // Use Map to ensure no duplicates by ID
        snapshot.docs.forEach((doc) => {
          if (doc.id) {
            tagsMap.set(doc.id, {
              id: doc.id,
              ...doc.data(),
            } as Tag);
          }
        });
        
        const tags = Array.from(tagsMap.values());
        set({ tags });
        console.log(`✅ Loaded ${tags.length} tags from Firebase (deduplicated)`);
      });
    } catch (error) {
      console.error('Error setting up Firestore listeners:', error);
      // Fallback to mock data if Firebase fails
      set({ songs: mockSongs, tags: mockTags, isLoading: false });
    }
  },

  initialize: async () => {
    try {
      set({ isLoading: true });
      
      // Check admin login status
      const isLoggedIn = await AsyncStorage.getItem('isAdminLoggedIn');
      if (isLoggedIn === 'true') {
        set({ isAdminLoggedIn: true });
      }
      
      // Try to seed Firebase if empty (one-time operation)
      try {
        await get().seedFirebaseData();
        // Set up real-time listeners
        get().initializeFirestoreListeners();
      } catch (firebaseError) {
        console.warn('Firebase not available, using local data:', firebaseError);
        // Fallback to mock data if Firebase fails
        set({ songs: mockSongs, tags: mockTags, isLoading: false });
      }
      
    } catch (error) {
      console.error('Failed to initialize app:', error);
      // Fallback to mock data
      set({ songs: mockSongs, tags: mockTags, isLoading: false });
    }
  },
}));
