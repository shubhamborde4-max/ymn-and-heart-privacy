import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from '../store/useAppStoreFirebase';
import { ScriptType } from '../types';

export default function SongDetailScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const { songs } = useAppStore();
  
  const song = useMemo(() => {
    return songs.find((s) => s.id === params.id);
  }, [songs, params.id]);

  const hasEnglishLyrics = !!song?.lyrics_english;
  const hasDevanagariLyrics = !!song?.lyrics_devanagari;
  
  // Auto-select script based on available lyrics
  const defaultScript: ScriptType = hasEnglishLyrics ? 'English' : 'Devanagari';
  const [currentScript, setCurrentScript] = useState<ScriptType>(defaultScript);
  
  // Simple zoom with buttons
  const [fontSize, setFontSize] = useState(16);
  
  const handleZoomIn = () => {
    setFontSize(prev => Math.min(prev + 2, 32)); // Max 32
  };
  
  const handleZoomOut = () => {
    setFontSize(prev => Math.max(prev - 2, 12)); // Min 12
  };
  
  const handleResetZoom = () => {
    setFontSize(16);
  };

  if (!song) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={64} color="#E74C3C" />
          <Text style={styles.errorText}>Song not found</Text>
        </View>
      </View>
    );
  }

  const canToggleScript = hasEnglishLyrics && hasDevanagariLyrics;

  const displayTitle =
    currentScript === 'Devanagari' && song.title_devanagari
      ? song.title_devanagari
      : song.title_english || song.title_primary;

  const displayLyrics =
    currentScript === 'Devanagari' && song.lyrics_devanagari
      ? song.lyrics_devanagari
      : song.lyrics_english || song.lyrics_devanagari || '';

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Song Header */}
        <View style={styles.header}>
          <Text style={styles.title}>{displayTitle}</Text>
          <View style={styles.metaContainer}>
            <View style={styles.metaChip}>
              <Ionicons name="language" size={14} color="#4A90E2" />
              <Text style={styles.metaText}>{song.song_language}</Text>
            </View>
          </View>
        </View>

        {/* Script Toggle */}
        {canToggleScript && (
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                currentScript === 'English' && styles.toggleButtonActive,
              ]}
              onPress={() => setCurrentScript('English')}
            >
              <Text
                style={[
                  styles.toggleText,
                  currentScript === 'English' && styles.toggleTextActive,
                ]}
              >
                English
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                currentScript === 'Devanagari' && styles.toggleButtonActive,
              ]}
              onPress={() => setCurrentScript('Devanagari')}
            >
              <Text
                style={[
                  styles.toggleText,
                  currentScript === 'Devanagari' && styles.toggleTextActive,
                ]}
              >
                Devanagari
              </Text>
            </TouchableOpacity>
          </View>
        )}
        
        {/* Easy Zoom Controls with Buttons */}
        <View style={styles.zoomControls}>
          <TouchableOpacity 
            style={[styles.zoomButton, fontSize <= 12 && styles.zoomButtonDisabled]}
            onPress={handleZoomOut}
            disabled={fontSize <= 12}
          >
            <Ionicons name="remove-circle" size={32} color={fontSize <= 12 ? '#CCC' : '#4A90E2'} />
          </TouchableOpacity>
          
          <View style={styles.zoomInfo}>
            <Text style={styles.zoomLabel}>Text Size</Text>
            <Text style={styles.zoomValue}>{fontSize}px</Text>
          </View>
          
          <TouchableOpacity 
            style={[styles.zoomButton, fontSize >= 32 && styles.zoomButtonDisabled]}
            onPress={handleZoomIn}
            disabled={fontSize >= 32}
          >
            <Ionicons name="add-circle" size={32} color={fontSize >= 32 ? '#CCC' : '#4A90E2'} />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={handleResetZoom} style={styles.resetButton}>
            <Ionicons name="refresh" size={20} color="#4A90E2" />
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
        </View>

        {/* Lyrics with Dynamic Font Size */}
        <View style={styles.lyricsContainer}>
          {displayLyrics ? (
            <Text style={[styles.lyricsText, { fontSize: fontSize, lineHeight: fontSize * 1.75 }]}>
              {displayLyrics}
            </Text>
          ) : (
            <View style={styles.noLyricsContainer}>
              <Ionicons name="document-text-outline" size={48} color="#CCC" />
              <Text style={styles.noLyricsText}>
                Lyrics not available in {currentScript} script
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFF',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  metaContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  metaText: {
    fontSize: 12,
    color: '#4A90E2',
    marginLeft: 4,
    fontWeight: '500',
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 16,
    gap: 8,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#4A90E2',
  },
  toggleText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  toggleTextActive: {
    color: '#FFF',
    fontWeight: '600',
  },
  zoomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  zoomButton: {
    padding: 4,
  },
  zoomButtonDisabled: {
    opacity: 0.3,
  },
  zoomInfo: {
    alignItems: 'center',
    minWidth: 80,
  },
  zoomLabel: {
    fontSize: 11,
    color: '#666',
    marginBottom: 2,
  },
  zoomValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#E3F2FD',
  },
  resetText: {
    fontSize: 13,
    color: '#4A90E2',
    fontWeight: '600',
  },
  lyricsContainer: {
    backgroundColor: '#FFF',
    margin: 16,
    padding: 20,
    borderRadius: 8,
    minHeight: 300,
  },
  lyricsText: {
    fontSize: 16,
    lineHeight: 28,
    color: '#333',
  },
  noLyricsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  noLyricsText: {
    fontSize: 16,
    color: '#AAA',
    marginTop: 16,
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E74C3C',
    marginTop: 16,
  },
});
