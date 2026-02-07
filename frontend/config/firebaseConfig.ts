import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Firebase web configuration
// Note: These are safe to expose in client-side code
// TODO: Get the actual Web API key from Firebase Console > Project Settings > General > Web API Key
const firebaseConfig = {
  apiKey: "AIzaSyDQqwxOBqV8KrKJ7Y0a8zXiRXBxKvYx9xE", // Replace with actual Web API Key from Firebase Console
  authDomain: "lyrics-fefa9.firebaseapp.com",
  projectId: "lyrics-fefa9",
  storageBucket: "lyrics-fefa9.firebasestorage.app",
  messagingSenderId: "105358252649135776703",
  appId: "1:105358252649135776703:web:abc123" // Replace with actual app ID from Firebase Console
};

// Initialize Firebase only once
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
