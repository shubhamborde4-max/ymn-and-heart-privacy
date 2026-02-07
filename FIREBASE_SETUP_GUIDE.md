# Firebase Setup Guide for Lyrics App

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project" or "Create a Project"
3. Enter project name: **lyrics-app** (or your preferred name)
4. Disable Google Analytics (not needed for this app) or enable if you want
5. Click "Create Project"

## Step 2: Register Your App

### For Android:
1. In Firebase Console, click the **Android icon** to add an Android app
2. Enter Android package name: `com.lyricsapp` (you can change this)
3. App nickname: "Lyrics App"
4. Skip the SHA-1 for now (not needed immediately)
5. Click "Register app"
6. **Download `google-services.json`** file
7. Keep this file safe - you'll need to provide its contents to me

### For iOS (Optional, can do later):
1. Click the **iOS icon** to add an iOS app
2. Enter iOS bundle ID: `com.lyricsapp`
3. App nickname: "Lyrics App"
4. **Download `GoogleService-Info.plist`** file

## Step 3: Get Firebase Web Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps" section
3. Click "Add app" and select **Web** (</>) icon
4. App nickname: "Lyrics App Web"
5. Click "Register app"
6. You'll see Firebase configuration like this:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "lyrics-app.firebaseapp.com",
  projectId: "lyrics-app",
  storageBucket: "lyrics-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

**COPY THIS ENTIRE CONFIGURATION** - I'll need it!

## Step 4: Enable Firestore Database

1. In Firebase Console left sidebar, click **Firestore Database**
2. Click "Create database"
3. Select **"Start in test mode"** (we'll secure it later)
4. Choose a Cloud Firestore location closest to your users (e.g., us-central, asia-south1)
5. Click "Enable"

## Step 5: Enable Authentication

1. In Firebase Console left sidebar, click **Authentication**
2. Click "Get started"
3. Go to **"Sign-in method"** tab
4. Enable **Email/Password** authentication
5. Click "Save"

## Step 6: Create Admin User

1. In Authentication section, go to **"Users"** tab
2. Click "Add user"
3. Email: `admin@lyricsapp.com` (or any email you prefer)
4. Password: `Yael` (as you specified)
5. Click "Add user"
6. **Note the User UID** - I'll need this to identify admin

---

## What to Provide Me:

Once you complete the above steps, please share:

1. **Firebase Web Configuration** (the firebaseConfig object from Step 3)
2. **Admin User UID** (from Step 6)
3. **Android Package Name** (if you changed it from `com.lyricsapp`)

Example format:
```
Firebase Config:
{
  apiKey: "AIza...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
}

Admin UID: abc123xyz...
Package Name: com.lyricsapp
```

---

## Alternative: I Can Set Up Later

If you want me to proceed with the app structure first and add Firebase later, I can:
1. Create the entire app structure with mock data
2. You set up Firebase in parallel
3. Then we integrate Firebase in one go

Let me know your preference!
