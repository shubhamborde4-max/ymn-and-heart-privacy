import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from '../store/useAppStoreFirebase';
import { Song } from '../types';

export default function SongListScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    letter: string;
    script: string;
    language: string;
  }>();
  
  const { songs } = useAppStore();
  const { letter, script, language } = params;

  const filteredSongs = useMemo(() => {
    return songs.filter((song) => {
      // Filter by language
      if (language !== 'All' && song.song_language !== language) {
        return false;
      }

      // Filter by first letter based on script
      const titleToCheck =
        script === 'Devanagari' && song.title_devanagari
          ? song.title_devanagari
          : song.title_english || song.title_primary;

      return titleToCheck?.toUpperCase().startsWith(letter.toUpperCase());
    });
  }, [songs, letter, script, language]);

  const handleSongPress = (songId: string) => {
    router.push({
      pathname: '/song-detail',
      params: { id: songId },
    });
  };

  const renderSongItem = ({ item }: { item: Song }) => {
    const displayTitle =
      script === 'Devanagari' && item.title_devanagari
        ? item.title_devanagari
        : item.title_english || item.title_primary;

    return (
      <TouchableOpacity
        style={styles.songItem}
        onPress={() => handleSongPress(item.id)}
      >
        <Ionicons name="musical-note" size={20} color="#4A90E2" />
        <View style={styles.songInfo}>
          <Text style={styles.songTitle}>{displayTitle}</Text>
          <Text style={styles.songLanguage}>{item.song_language}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#CCC" />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Songs starting with "{letter}"
        </Text>
        <Text style={styles.headerSubtitle}>
          {language} • {script} Script
        </Text>
        <Text style={styles.headerCount}>
          {filteredSongs.length} song{filteredSongs.length !== 1 ? 's' : ''}
        </Text>
      </View>

      {filteredSongs.length > 0 ? (
        <FlatList
          data={filteredSongs}
          renderItem={renderSongItem}
          keyExtractor={(item, index) => item.id || `filtered-song-${index}`}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="musical-notes-outline" size={64} color="#CCC" />
          <Text style={styles.emptyText}>No songs found</Text>
          <Text style={styles.emptySubtext}>
            Try selecting a different alphabet or language filter
          </Text>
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
  header: {
    backgroundColor: '#FFF',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 8,
  },
  headerCount: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '500',
  },
  listContent: {
    paddingVertical: 8,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  songInfo: {
    flex: 1,
    marginLeft: 12,
  },
  songTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  songLanguage: {
    fontSize: 12,
    color: '#888',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#888',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#AAA',
    marginTop: 8,
    textAlign: 'center',
  },
});
