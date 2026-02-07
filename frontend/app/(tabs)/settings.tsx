import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../store/useAppStoreFirebase';

export default function SettingsScreen() {
  const router = useRouter();
  const { isAdminLoggedIn, logout } = useAppStore();

  const handleAdminPress = () => {
    if (isAdminLoggedIn) {
      router.push('/(admin)/dashboard');
    } else {
      router.push('/admin-login');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            logout();
            Alert.alert('Success', 'Logged out successfully');
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Admin</Text>
        
        <TouchableOpacity style={styles.settingItem} onPress={handleAdminPress}>
          <Ionicons name="shield-checkmark" size={24} color="#4A90E2" />
          <Text style={styles.settingText}>
            {isAdminLoggedIn ? 'Admin Dashboard' : 'Admin Login'}
          </Text>
          <Ionicons name="chevron-forward" size={24} color="#CCC" />
        </TouchableOpacity>

        {isAdminLoggedIn && (
          <TouchableOpacity style={styles.settingItem} onPress={handleLogout}>
            <Ionicons name="log-out" size={24} color="#E74C3C" />
            <Text style={[styles.settingText, styles.logoutText]}>Logout</Text>
            <Ionicons name="chevron-forward" size={24} color="#CCC" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        
        <View style={styles.settingItem}>
          <Ionicons name="information-circle" size={24} color="#888" />
          <View style={styles.settingTextContainer}>
            <Text style={styles.settingText}>Version</Text>
            <Text style={styles.settingSubtext}>1.0.0</Text>
          </View>
        </View>

        <View style={styles.settingItem}>
          <Ionicons name="musical-notes" size={24} color="#888" />
          <View style={styles.settingTextContainer}>
            <Text style={styles.settingText}>Hymn & Heart</Text>
            <Text style={styles.settingSubtext}>Christian Lyrics</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  section: {
    marginTop: 16,
    backgroundColor: '#FFF',
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888',
    paddingHorizontal: 16,
    paddingVertical: 8,
    textTransform: 'uppercase',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  settingText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
  settingTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  settingSubtext: {
    fontSize: 14,
    color: '#888',
    marginTop: 2,
  },
  logoutText: {
    color: '#E74C3C',
  },
});
