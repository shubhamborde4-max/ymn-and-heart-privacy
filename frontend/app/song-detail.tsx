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
import { GestureHandlerRootView, PinchGestureHandler } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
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
  
  // Zoom functionality
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  
  const pinchHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      scale.value = savedScale.value * event.scale;
    },
    onEnd: () => {
      savedScale.value = scale.value;
    },
  });
  
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: Math.min(Math.max(scale.value, 0.8), 3) }],
    };
  });
  
  const handleResetZoom = () => {
    scale.value = withSpring(1);
    savedScale.value = 1;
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
    <GestureHandlerRootView style={{ flex: 1 }}>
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
          
          {/* Zoom Controls */}
          <View style={styles.zoomControls}>
            <Ionicons name="search" size={16} color="#666" />
            <Text style={styles.zoomHint}>Pinch to zoom lyrics</Text>
            <TouchableOpacity onPress={handleResetZoom} style={styles.resetButton}>
              <Ionicons name="refresh" size={16} color="#4A90E2" />
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
          </View>

          {/* Lyrics with Zoom */}
          <PinchGestureHandler onGestureEvent={pinchHandler}>
            <Animated.View style={[styles.lyricsContainer, animatedStyle]}>
              {displayLyrics ? (
                <Text style={styles.lyricsText}>{displayLyrics}</Text>
              ) : (
                <View style={styles.noLyricsContainer}>
                  <Ionicons name="document-text-outline" size={48} color="#CCC" />
                  <Text style={styles.noLyricsText}>
                    Lyrics not available in {currentScript} script
                  </Text>
                </View>
              )}
            </Animated.View>
          </PinchGestureHandler>
        </ScrollView>
      </View>
    </GestureHandlerRootView>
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
    paddingVertical: 8,
    paddingHorizontal: 16,
    gap: 8,
  },
  zoomHint: {
    fontSize: 12,
    color: '#666',
    flex: 1,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: '#E3F2FD',
  },
  resetText: {
    fontSize: 12,
    color: '#4A90E2',
    fontWeight: '500',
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
