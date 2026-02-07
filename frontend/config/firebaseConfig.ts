import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Firebase web configuration
// These credentials are safe to expose in client-side code
const firebaseConfig = {
  apiKey: "AIzaSyDD3G_gBlT7w72BtbImHffQ--TCuhF4C-s",
  authDomain: "lyrics-fefa9.firebaseapp.com",
  projectId: "lyrics-fefa9",
  storageBucket: "lyrics-fefa9.firebasestorage.app",
  messagingSenderId: "744287950681",
  appId: "1:744287950681:web:1e85344f77f979299d1e48",
  measurementId: "G-9FFHYXRWYF"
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
