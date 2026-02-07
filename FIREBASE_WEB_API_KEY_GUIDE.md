# Firebase Web API Key Setup Guide

## 🔑 Getting Your Firebase Web API Key

You've provided the **Service Account JSON** which is great for backend operations, but for the React Native app, we need the **Web API configuration**.

### Steps to Get Web API Key:

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Select your project: **lyrics-fefa9**

2. **Navigate to Project Settings**
   - Click the ⚙️ (gear icon) next to "Project Overview"
   - Click "Project settings"

3. **Find Your Web App Configuration**
   - Scroll down to "Your apps" section
   - If you see a **Web app** (</> icon), click on it
   - If you DON'T see a web app:
     a. Click "Add app"
     b. Select Web (</> icon)
     c. App nickname: "Hymn & Heart Web"
     d. Click "Register app"

4. **Copy the Config**
   You'll see something like this:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSy...",  // <-- This is what we need!
     authDomain: "lyrics-fefa9.firebaseapp.com",
     projectId: "lyrics-fefa9",
     storageBucket: "lyrics-fefa9.firebasestorage.app",
     messagingSenderId: "105358252649135776703",
     appId: "1:105358252649135776703:web:..."  // <-- And this!
   };
   ```

5. **Share the Config with Me**
   Just copy the entire `firebaseConfig` object and paste it here.

---

## 🔒 Enable Firestore Database

Make sure Firestore is enabled:

1. In Firebase Console, go to **Firestore Database** (left sidebar)
2. If not created, click "Create database"
3. Choose **"Start in production mode"** or **"Test mode"**
   - Production mode: More secure (recommended)
   - Test mode: Anyone can read/write (good for testing)
4. Select your region (e.g., us-central1)
5. Click "Enable"

---

## 🔐 Firestore Security Rules (Important!)

After enabling Firestore, set up security rules:

### For Testing (Open Access):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### For Production (Admin-Only Writes):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Everyone can read
    match /{document=**} {
      allow read: if true;
    }
    
    // Only allow writes from your app
    // You'll need to implement auth for this
    match /songs/{songId} {
      allow write: if request.auth != null;
    }
    
    match /tags/{tagId} {
      allow write: if request.auth != null;
    }
  }
}
```

To update rules:
1. Go to Firestore Database > Rules tab
2. Paste the rules above
3. Click "Publish"

---

## ✅ What I've Already Set Up:

1. ✅ Firebase SDK installed
2. ✅ Firebase config file created (`/app/frontend/config/firebaseConfig.ts`)
3. ✅ Zustand store with Firebase integration
4. ✅ Real-time listeners for songs and tags
5. ✅ Auto-seeding with your 9 Christian hymns
6. ✅ App name updated to "Hymn & Heart"
7. ✅ App icon integrated

## 🚀 What Happens Next:

Once you provide the Web API key:
1. I'll update the Firebase config
2. The app will connect to Firestore
3. All 9 hymns will be automatically uploaded to Firebase
4. Real-time sync will be enabled
5. Any changes in admin panel will instantly reflect for all users

---

## 📝 Quick Checklist:

- [ ] Get Web API key from Firebase Console
- [ ] Enable Firestore Database
- [ ] Set Firestore security rules
- [ ] Share the config with me
- [ ] Test the app!

---

Need help? Just share your screen or the config, and we'll get it working in minutes! 🙏
