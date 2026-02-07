import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from '../../store/useAppStoreFirebase';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export default function AddSongScreen() {
  const addSong = useAppStore((state) => state.addSong);
  const [editorMode, setEditorMode] = useState<'notes' | 'structured'>('notes');
  
  // Notes-style editor
  const [notesContent, setNotesContent] = useState('');
  
  // Structured form
  const [form, setForm] = useState({
    title_english: '',
    title_devanagari: '',
    lyrics_english: '',
    lyrics_devanagari: '',
    song_language: 'English' as 'English' | 'Hindi' | 'Marathi',
  });

  const handleSaveFromNotes = () => {
    if (!notesContent.trim()) {
      Alert.alert('Error', 'Please enter some content');
      return;
    }

    const lines = notesContent.split('\n');
    const titleLine = lines[0].trim();
    const lyricsLines = lines.slice(1).join('\n').trim();

    if (!titleLine) {
      Alert.alert('Error', 'First line should be the song title');
      return;
    }

    // Generate search keywords
    const keywords = [
      ...titleLine.toLowerCase().split(' '),
      ...lyricsLines.toLowerCase().split(' ').slice(0, 20),
    ].filter((k) => k.length > 2);

    addSong({
      title_primary: titleLine,
      title_english: titleLine,
      lyrics_english: lyricsLines,
      song_language: 'English',
      tags: [],
      search_keywords: keywords,
    });

    setNotesContent('');
    Alert.alert('Success', 'Song added successfully!');
  };

  const handleSaveFromStructured = () => {
    if (!form.title_english.trim() && !form.title_devanagari.trim()) {
      Alert.alert('Error', 'Please enter at least one title');
      return;
    }

    const keywords = [
      ...form.title_english.toLowerCase().split(' '),
      ...form.lyrics_english.toLowerCase().split(' ').slice(0, 20),
    ].filter((k) => k.length > 2);

    addSong({
      title_primary: form.title_english || form.title_devanagari,
      title_english: form.title_english,
      title_devanagari: form.title_devanagari,
      lyrics_english: form.lyrics_english,
      lyrics_devanagari: form.lyrics_devanagari,
      song_language: form.song_language,
      tags: [],
      search_keywords: keywords,
    });

    setForm({
      title_english: '',
      title_devanagari: '',
      lyrics_english: '',
      lyrics_devanagari: '',
      song_language: 'English',
    });
    
    Alert.alert('Success', 'Song added successfully!');
  };

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      enableOnAndroid
      enableAutomaticScroll
    >
      {/* Mode Selector */}
      <View style={styles.modeSelector}>
        <TouchableOpacity
          style={[
            styles.modeButton,
            editorMode === 'notes' && styles.modeButtonActive,
          ]}
          onPress={() => setEditorMode('notes')}
        >
          <Ionicons
            name="document-text"
            size={20}
            color={editorMode === 'notes' ? '#FFF' : '#666'}
          />
          <Text
            style={[
              styles.modeButtonText,
              editorMode === 'notes' && styles.modeButtonTextActive,
            ]}
          >
            Notes Style
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.modeButton,
            editorMode === 'structured' && styles.modeButtonActive,
          ]}
          onPress={() => setEditorMode('structured')}
        >
          <Ionicons
            name="list"
            size={20}
            color={editorMode === 'structured' ? '#FFF' : '#666'}
          />
          <Text
            style={[
              styles.modeButtonText,
              editorMode === 'structured' && styles.modeButtonTextActive,
            ]}
          >
            Structured
          </Text>
        </TouchableOpacity>
      </View>

      {/* Notes-Style Editor */}
      {editorMode === 'notes' && (
        <View style={styles.editorSection}>
          <View style={styles.infoBox}>
            <Ionicons name="information-circle" size={20} color="#4A90E2" />
            <Text style={styles.infoText}>
              First line = Title, rest = Lyrics. Use blank lines for stanzas.
            </Text>
          </View>

          <TextInput
            style={styles.notesEditor}
            placeholder="Song Title\n\nFirst verse here...\n\nSecond verse here..."
            value={notesContent}
            onChangeText={setNotesContent}
            multiline
            textAlignVertical="top"
            placeholderTextColor="#999"
          />

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSaveFromNotes}
          >
            <Ionicons name="checkmark-circle" size={20} color="#FFF" />
            <Text style={styles.saveButtonText}>Save Song</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Structured Form */}
      {editorMode === 'structured' && (
        <View style={styles.formSection}>
          <Text style={styles.inputLabel}>Title (English) *</Text>
          <TextInput
            style={styles.input}
            value={form.title_english}
            onChangeText={(text) => setForm({ ...form, title_english: text })}
            placeholder="Enter English title"
            placeholderTextColor="#999"
          />

          <Text style={styles.inputLabel}>Title (Devanagari)</Text>
          <TextInput
            style={styles.input}
            value={form.title_devanagari}
            onChangeText={(text) => setForm({ ...form, title_devanagari: text })}
            placeholder="Enter Devanagari title"
            placeholderTextColor="#999"
          />

          <Text style={styles.inputLabel}>Lyrics (English)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={form.lyrics_english}
            onChangeText={(text) => setForm({ ...form, lyrics_english: text })}
            placeholder="Enter English lyrics\n\nUse blank lines for stanzas..."
            multiline
            numberOfLines={10}
            textAlignVertical="top"
            placeholderTextColor="#999"
          />

          <Text style={styles.inputLabel}>Lyrics (Devanagari)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={form.lyrics_devanagari}
            onChangeText={(text) => setForm({ ...form, lyrics_devanagari: text })}
            placeholder="Enter Devanagari lyrics"
            multiline
            numberOfLines={10}
            textAlignVertical="top"
            placeholderTextColor="#999"
          />

          <Text style={styles.inputLabel}>Language *</Text>
          <View style={styles.languageButtons}>
            {(['English', 'Hindi', 'Marathi'] as const).map((lang, index) => (
              <TouchableOpacity
                key={`add-lang-${lang}-${index}`}
                style={[
                  styles.languageChip,
                  form.song_language === lang && styles.languageChipActive,
                ]}
                onPress={() => setForm({ ...form, song_language: lang })}
              >
                <Text
                  style={[
                    styles.languageChipText,
                    form.song_language === lang && styles.languageChipTextActive,
                  ]}
                >
                  {lang}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSaveFromStructured}
          >
            <Ionicons name="checkmark-circle" size={20} color="#FFF" />
            <Text style={styles.saveButtonText}>Save Song</Text>
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    paddingBottom: 32,
  },
  modeSelector: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  modeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#E0E0E0',
    gap: 8,
  },
  modeButtonActive: {
    backgroundColor: '#4A90E2',
  },
  modeButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  modeButtonTextActive: {
    color: '#FFF',
    fontWeight: '600',
  },
  editorSection: {
    padding: 16,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#4A90E2',
    marginLeft: 8,
    lineHeight: 20,
  },
  notesEditor: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#333',
    minHeight: 400,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  formSection: {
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
  languageChip: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
  },
  languageChipActive: {
    backgroundColor: '#4A90E2',
  },
  languageChipText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  languageChipTextActive: {
    color: '#FFF',
    fontWeight: '600',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4A90E2',
    paddingVertical: 16,
    borderRadius: 8,
    marginTop: 24,
    gap: 8,
    elevation: 2,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
