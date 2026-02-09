# ⚠️ Firestore Setup Required

## Current Status:
- ✅ Firebase config is correct
- ✅ App is trying to connect to Firestore  
- ❌ Firestore requests are failing (database not enabled or wrong security rules)

## Action Required:

### Step 1: Enable Firestore Database

1. Go to: https://console.firebase.google.com/project/lyrics-fefa9
2. Click **Firestore Database** in the left sidebar
3. Click **"Create database"**
4. Choose location: **us-central** (or closest to you)
5. Start in **TEST MODE** (for now - we'll secure it later)
6. Click **Enable**

### Step 2: Set Security Rules

After creating the database, go to the **Rules** tab and paste this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anyone to read
    match /{document=**} {
      allow read: if true;
      allow write: if true;  // TEST MODE - Change this later!
    }
  }
}
```

Click **Publish**.

### Step 3: Test the Connection

Once you've done the above:
1. Refresh the app: https://lyrics-admin-deploy.preview.emergentagent.com
2. Check browser console (F12 → Console tab)
3. You should see: "✅ Loaded X songs from Firebase"
4. All 9 hymns will automatically upload to Firestore!

---

## 🔒 Production Security Rules (Apply After Testing):

Once everything works, update rules to this for better security:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Anyone can read songs and tags
    match /songs/{songId} {
      allow read: if true;
      allow write: if false;  // Only allow through authenticated admin
    }
    
    match /tags/{tagId} {
      allow read: if true;
      allow write: if false;
    }
  }
}
```

Note: With these rules, only the app can write (not public), but you'll need to implement proper Firebase Auth for admin writes in production.

---

## 🐛 Current Issue:

The console logs show:
```
log: Seeding Firebase with initial data...
REQUEST FAILED: https://firestore.googleapis.com/... - net::ERR_ABORTED
```

This means:
- ✅ Firebase SDK is initialized correctly
- ✅ App is trying to seed data
- ❌ Firestore database doesn't exist or rules are blocking

**Fix:** Follow Step 1 & 2 above!

---

## 🎯 After Firestore is Enabled:

The app will:
1. ✅ Connect to Firestore
2. ✅ Check if songs collection is empty
3. ✅ Auto-upload all 9 Christian hymns
4. ✅ Set up real-time listeners
5. ✅ Any admin changes will sync instantly!

---

**Need help?** Just let me know once you've enabled Firestore, and I'll verify it's working! 🙏
