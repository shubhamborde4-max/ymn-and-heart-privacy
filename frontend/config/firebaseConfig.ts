import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Firebase web configuration
// Note: This is safe to expose in client-side code
const firebaseConfig = {
  apiKey: "AIzaSyDQqwxOBqV8KrKJ7Y0a8zXiRXBxKvYx9xE",
  authDomain: "lyrics-fefa9.firebaseapp.com",
  projectId: "lyrics-fefa9",
  storageBucket: "lyrics-fefa9.firebasestorage.app",
  messagingSenderId: "105358252649135776703",
  appId: "1:105358252649135776703:web:abc123def456"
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
