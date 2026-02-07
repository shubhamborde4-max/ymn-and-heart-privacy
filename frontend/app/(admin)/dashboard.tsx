import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from '../../store/useAppStoreFirebase';
import { Song } from '../../types';

export default function AdminDashboardScreen() {
  const { songs, tags, deleteSong, updateSong } = useAppStore();
  const [editingSong, setEditingSong] = useState<Song | null>(null);
  const [editForm, setEditForm] = useState({
    title_english: '',
    title_devanagari: '',
    lyrics_english: '',
    lyrics_devanagari: '',
    song_language: 'English' as 'English' | 'Hindi' | 'Marathi',
  });

  const handleDeleteSong = (song: Song) => {
    Alert.alert(
      'Delete Song',
      `Are you sure you want to delete "${song.title_primary}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteSong(song.id);
            Alert.alert('Success', 'Song deleted successfully');
          },
        },
      ]
    );
  };

  const handleEditSong = (song: Song) => {
    setEditingSong(song);
    setEditForm({
      title_english: song.title_english || '',
      title_devanagari: song.title_devanagari || '',
      lyrics_english: song.lyrics_english || '',
      lyrics_devanagari: song.lyrics_devanagari || '',
      song_language: song.song_language || 'English',
    });
  };

  const handleSaveEdit = () => {
    if (!editingSong) return;

    const keywords = [
      ...editForm.title_english.toLowerCase().split(' '),
      ...editForm.lyrics_english.toLowerCase().split(' ').slice(0, 10),
    ].filter((k) => k.length > 2);

    updateSong(editingSong.id, {
      title_english: editForm.title_english,
      title_devanagari: editForm.title_devanagari,
      title_primary: editForm.title_english || editForm.title_devanagari,
      lyrics_english: editForm.lyrics_english,
      lyrics_devanagari: editForm.lyrics_devanagari,
      song_language: editForm.song_language,
      search_keywords: keywords,
    });

    setEditingSong(null);
    Alert.alert('Success', 'Song updated successfully');
  };

  const renderSongItem = ({ item }: { item: Song }) => (
    <View style={styles.songCard}>
      <View style={styles.songCardHeader}>
        <View style={styles.songCardInfo}>
          <Text style={styles.songCardTitle}>{item.title_primary}</Text>
          <Text style={styles.songCardMeta}>{item.song_language}</Text>
        </View>
        <View style={styles.songCardActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleEditSong(item)}
          >
            <Ionicons name="create" size={20} color="#4A90E2" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleDeleteSong(item)}
          >
            <Ionicons name="trash" size={20} color="#E74C3C" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="musical-notes" size={32} color="#4A90E2" />
          <Text style={styles.statNumber}>{songs.length}</Text>
          <Text style={styles.statLabel}>Total Songs</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="pricetags" size={32} color="#9B59B6" />
          <Text style={styles.statNumber}>{tags.length}</Text>
          <Text style={styles.statLabel}>Total Tags</Text>
        </View>
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>All Songs</Text>
      </View>

      <FlatList
        data={songs}
        renderItem={renderSongItem}
        keyExtractor={(item, index) => item.id || `song-${index}-${Date.now()}`}
        contentContainerStyle={styles.listContent}
      />

      {/* Edit Modal */}
      <Modal
        visible={editingSong !== null}
        animationType="slide"
        onRequestClose={() => setEditingSong(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setEditingSong(null)}>
              <Ionicons name="close" size={28} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Edit Song</Text>
            <TouchableOpacity onPress={handleSaveEdit}>
              <Ionicons name="checkmark" size={28} color="#4A90E2" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <Text style={styles.inputLabel}>Title (English)</Text>
            <TextInput
              style={styles.input}
              value={editForm.title_english}
              onChangeText={(text) =>
                setEditForm({ ...editForm, title_english: text })
              }
              placeholder="Enter English title"
            />

            <Text style={styles.inputLabel}>Title (Devanagari)</Text>
            <TextInput
              style={styles.input}
              value={editForm.title_devanagari}
              onChangeText={(text) =>
                setEditForm({ ...editForm, title_devanagari: text })
              }
              placeholder="Enter Devanagari title"
            />

            <Text style={styles.inputLabel}>Lyrics (English)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={editForm.lyrics_english}
              onChangeText={(text) =>
                setEditForm({ ...editForm, lyrics_english: text })
              }
              placeholder="Enter English lyrics"
              multiline
              numberOfLines={10}
            />

            <Text style={styles.inputLabel}>Lyrics (Devanagari)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={editForm.lyrics_devanagari}
              onChangeText={(text) =>
                setEditForm({ ...editForm, lyrics_devanagari: text })
              }
              placeholder="Enter Devanagari lyrics"
              multiline
              numberOfLines={10}
            />

            <Text style={styles.inputLabel}>Language</Text>
            <View style={styles.languageButtons}>
              {(['English', 'Hindi', 'Marathi'] as const).map((lang, index) => (
                <TouchableOpacity
                  key={`edit-lang-${lang}-${index}`}
                  style={[
                    styles.languageButton,
                    editForm.song_language === lang && styles.languageButtonActive,
                  ]}
                  onPress={() =>
                    setEditForm({ ...editForm, song_language: lang })
                  }
                >
                  <Text
                    style={[
                      styles.languageButtonText,
                      editForm.song_language === lang &&
                        styles.languageButtonTextActive,
                    ]}
                  >
                    {lang}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: '600',
    color: '#333',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  listHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF',
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  listContent: {
    padding: 16,
  },
  songCard: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  songCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  songCardInfo: {
    flex: 1,
  },
  songCardTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  songCardMeta: {
    fontSize: 12,
    color: '#888',
  },
  songCardActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  textArea: {
    minHeight: 150,
    textAlignVertical: 'top',
  },
  languageButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  languageButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
  },
  languageButtonActive: {
    backgroundColor: '#4A90E2',
  },
  languageButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  languageButtonTextActive: {
    color: '#FFF',
    fontWeight: '600',
  },
});
