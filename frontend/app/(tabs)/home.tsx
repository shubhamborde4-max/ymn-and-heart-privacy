import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../store/useAppStoreFirebase';
import { LanguageFilter, ScriptType } from '../../types';

const ENGLISH_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const DEVANAGARI_ALPHABET = [
  'अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ',
  'क', 'ख', 'ग', 'घ', 'ङ',
  'च', 'छ', 'ज', 'झ', 'ञ',
  'ट', 'ठ', 'ड', 'ढ', 'ण',
  'त', 'थ', 'द', 'ध', 'न',
  'प', 'फ', 'ब', 'भ', 'म',
  'य', 'र', 'ल', 'व', 'श', 'ष', 'स', 'ह'
];

const LANGUAGE_OPTIONS: LanguageFilter[] = ['All', 'English', 'Hindi', 'Marathi'];

export default function HomeScreen() {
  const router = useRouter();
  const {
    songs,
    languageFilter,
    scriptType,
    searchQuery,
    setLanguageFilter,
    setScriptType,
    setSearchQuery,
  } = useAppStore();

  const [showSearchResults, setShowSearchResults] = useState(false);

  // Determine alphabet based on script selection
  const alphabet = useMemo(() => {
    if (scriptType === 'Devanagari' && (languageFilter === 'Hindi' || languageFilter === 'Marathi')) {
      return DEVANAGARI_ALPHABET;
    }
    return ENGLISH_ALPHABET;
  }, [scriptType, languageFilter]);

  // Search functionality
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    return songs.filter((song) => {
      return (
        song.title_primary?.toLowerCase().includes(query) ||
        song.title_english?.toLowerCase().includes(query) ||
        song.title_devanagari?.toLowerCase().includes(query) ||
        song.lyrics_english?.toLowerCase().includes(query) ||
        song.lyrics_devanagari?.toLowerCase().includes(query) ||
        song.search_keywords.some((keyword) => keyword.toLowerCase().includes(query))
      );
    });
  }, [searchQuery, songs]);

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
    setShowSearchResults(text.trim().length > 0);
  };

  const handleAlphabetPress = (letter: string) => {
    router.push({
      pathname: '/song-list',
      params: { letter, script: scriptType, language: languageFilter },
    });
  };

  const handleSongPress = (songId: string) => {
    setShowSearchResults(false);
    setSearchQuery('');
    router.push({
      pathname: '/song-detail',
      params: { id: songId },
    });
  };

  const handleLanguageChange = (lang: LanguageFilter) => {
    setLanguageFilter(lang);
    // Reset to English script when switching language
    if (lang === 'English' || lang === 'All') {
      setScriptType('English');
    }
  };

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search songs, lyrics..."
          value={searchQuery}
          onChangeText={handleSearchChange}
          placeholderTextColor="#999"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => handleSearchChange('')}>
            <Ionicons name="close-circle" size={20} color="#888" />
          </TouchableOpacity>
        )}
      </View>

      {/* Search Results Dropdown */}
      {showSearchResults && (
        <View style={styles.searchResults}>
          <ScrollView style={styles.resultsScroll}>
            {searchResults.length > 0 ? (
              searchResults.map((song, index) => (
                <TouchableOpacity
                  key={song.id || `song-${index}`}
                  style={styles.resultItem}
                  onPress={() => handleSongPress(song.id)}
                >
                  <Ionicons name="musical-note" size={16} color="#4A90E2" />
                  <Text style={styles.resultText}>{song.title_primary}</Text>
                  <Text style={styles.resultLanguage}>({song.song_language})</Text>
                </TouchableOpacity>
              ))
            ) : (
              <Text style={styles.noResults}>No songs found</Text>
            )}
          </ScrollView>
        </View>
      )}

      {/* Language Filter */}
      <View style={styles.filterSection}>
        <Text style={styles.filterLabel}>Song Language:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {LANGUAGE_OPTIONS.map((lang, index) => (
            <TouchableOpacity
              key={`lang-${lang}-${index}`}
              style={[
                styles.filterChip,
                languageFilter === lang && styles.filterChipActive,
              ]}
              onPress={() => handleLanguageChange(lang)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  languageFilter === lang && styles.filterChipTextActive,
                ]}
              >
                {lang}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Alphabet Grid */}
      <View style={styles.alphabetSection}>
        <Text style={styles.sectionTitle}>Browse by Alphabet</Text>
        <View style={styles.alphabetGrid}>
          {alphabet.map((letter, index) => (
            <TouchableOpacity
              key={`${letter}-${index}`}
              style={styles.alphabetButton}
              onPress={() => handleAlphabetPress(letter)}
            >
              <Text style={styles.alphabetText}>{letter}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Script Selector */}
      {(languageFilter === 'Hindi' || languageFilter === 'Marathi' || languageFilter === 'All') && (
        <View style={styles.scriptSection}>
          <Text style={styles.filterLabel}>Lyrics Script:</Text>
          <View style={styles.scriptButtons}>
            <TouchableOpacity
              style={[
                styles.scriptButton,
                scriptType === 'English' && styles.scriptButtonActive,
              ]}
              onPress={() => setScriptType('English')}
            >
              <Text
                style={[
                  styles.scriptButtonText,
                  scriptType === 'English' && styles.scriptButtonTextActive,
                ]}
              >
                English
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.scriptButton,
                scriptType === 'Devanagari' && styles.scriptButtonActive,
              ]}
              onPress={() => setScriptType('Devanagari')}
            >
              <Text
                style={[
                  styles.scriptButtonText,
                  scriptType === 'Devanagari' && styles.scriptButtonTextActive,
                ]}
              >
                Devanagari
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    margin: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: '#333',
  },
  searchResults: {
    position: 'absolute',
    top: 80,
    left: 16,
    right: 16,
    maxHeight: 300,
    backgroundColor: '#FFF',
    borderRadius: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    zIndex: 1000,
  },
  resultsScroll: {
    maxHeight: 300,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  resultText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  resultLanguage: {
    fontSize: 12,
    color: '#888',
  },
  noResults: {
    padding: 16,
    textAlign: 'center',
    color: '#888',
  },
  filterSection: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#FFF',
    marginBottom: 8,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#E0E0E0',
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: '#4A90E2',
  },
  filterChipText: {
    fontSize: 14,
    color: '#666',
  },
  filterChipTextActive: {
    color: '#FFF',
    fontWeight: '600',
  },
  alphabetSection: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  alphabetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  alphabetButton: {
    width: '12%',
    aspectRatio: 1,
    backgroundColor: '#FFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    marginRight: '1.3%',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  alphabetText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4A90E2',
  },
  scriptSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  scriptButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  scriptButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
  },
  scriptButtonActive: {
    backgroundColor: '#4A90E2',
  },
  scriptButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  scriptButtonTextActive: {
    color: '#FFF',
    fontWeight: '600',
  },
});
