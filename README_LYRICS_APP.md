# Lyrics App - Christian Hymns Collection

## 🎵 Overview

A fully functional Android lyrics browsing app with an admin panel for managing Christian hymns in multiple languages (English, Hindi, Marathi). Built with Expo React Native.

## ✅ Completed Features

### User Features (No Login Required)
- ✅ **Global Search** - Search songs across all languages and scripts
- ✅ **Auto-suggest Search** - Real-time dropdown results while typing
- ✅ **Language Filter** - Filter by All, English, Hindi, or Marathi
- ✅ **Alphabet Browsing** - Browse songs by first letter (A-Z or Devanagari)
- ✅ **Script Toggle** - Switch between English and Devanagari lyrics view
- ✅ **Song Detail View** - View full lyrics with preserved formatting
- ✅ **Cross-script Search** - Searches work across English + Devanagari + transliteration keywords

### Admin Features (Login Required)
- ✅ **Admin Login** - Fixed credentials (Username: `Yael`, Password: `Yael`)
- ✅ **Dashboard** - View all songs, edit, and delete
- ✅ **Notes-Style Editor** - Quick song entry (first line = title, rest = lyrics)
- ✅ **Structured Form** - Detailed song entry with separate fields
- ✅ **Edit Songs** - Full inline editing of any song
- ✅ **Tag Management** - Create and delete tags (not yet assigned to songs)
- ✅ **Persistent Storage** - Data saved to device using AsyncStorage

## 📱 App Structure

### Navigation
```
Main Tabs:
├── Lyrics (Home)
│   ├── Search Bar
│   ├── Language Filter
│   ├── Alphabet Grid
│   └── Script Selector
└── Settings
    ├── Admin Login
    └── App Info

After Admin Login:
├── Dashboard (View/Edit/Delete Songs)
├── Add Song (Notes + Structured modes)
└── Tags (Create/Delete Tags)
```

## 🎵 Pre-loaded Christian Hymns

### English Hymns
1. **Amazing Grace** - Classic worship hymn
2. **How Great Thou Art** - Praise hymn
3. **Holy Holy Holy** - Trinity hymn
4. **Great Is Thy Faithfulness** - Morning worship

### Hindi Hymns (बिलिंगुअल)
5. **Yeshu Naam Sunaao** (येशु नाम सुनाओ) - English + Devanagari
6. **Prabhu Ji Tum Itne Bade Ho** (प्रभु जी तुम इतने बड़े हो) - English + Devanagari
7. **Khushi Khushi Mana Lo** (खुशी खुशी मना लो) - Christmas song

### Marathi Hymns (मराठी)
8. **Majha Yeshu Raja** (माझा येशू राजा) - Worship song
9. **Prabhu Yesu Tujhe Dhanyavaad** (प्रभू येसू तुझे धन्यवाद) - Thanksgiving

## 🔑 Admin Credentials

- **Username:** `Yael`
- **Password:** `Yael`

## 🚀 How to Use

### For Users:
1. **Browse by Alphabet:**
   - Select language filter (All/English/Hindi/Marathi)
   - Tap any alphabet letter to see songs
   - View song details by tapping

2. **Search Songs:**
   - Type in search bar
   - Results appear in dropdown
   - Works across all languages

3. **Toggle Script:**
   - On song detail page
   - Switch between English/Devanagari
   - Only shows if both versions exist

### For Admin:
1. **Login:**
   - Go to Settings → Admin Login
   - Enter credentials: Yael/Yael

2. **Add Song (Notes Style - Fastest):**
   - Go to "Add Song" tab
   - First line = Song title
   - Rest = Lyrics
   - Blank lines = Stanza breaks
   - Tap "Save Song"

3. **Add Song (Structured):**
   - Switch to "Structured" mode
   - Fill in title (English/Devanagari)
   - Fill in lyrics (English/Devanagari)
   - Select language
   - Tap "Save Song"

4. **Edit/Delete Songs:**
   - Go to Dashboard
   - Tap edit icon to modify
   - Tap trash icon to delete

5. **Manage Tags:**
   - Go to Tags tab
   - Tap + button to add new tag
   - Tap trash icon to delete tag

## 📱 Technology Stack

- **Frontend:** Expo React Native
- **State Management:** Zustand
- **Storage:** AsyncStorage (local device storage)
- **Navigation:** Expo Router (file-based)
- **UI:** React Native core components + Expo vector icons

## 🔄 Data Flow

1. **Initial Load:**
   - App loads mock data with 9 Christian hymns
   - Data stored in Zustand store
   - AsyncStorage checked for saved data

2. **Adding Songs:**
   - Admin adds song via Notes or Structured form
   - Zustand store updated
   - Data saved to AsyncStorage
   - Immediately visible to all users

3. **Search/Filter:**
   - Real-time filtering in Zustand store
   - No backend calls (all local)
   - Fast and responsive

## 🔮 Firebase Integration (Ready)

The app is **ready for Firebase integration**. To connect:

1. Follow `/app/FIREBASE_SETUP_GUIDE.md`
2. Get Firebase config from console
3. Replace `useAppStore` with Firebase calls:
   - `addSong` → `firestore.collection('songs').add()`
   - `updateSong` → `firestore.collection('songs').doc(id).update()`
   - `deleteSong` → `firestore.collection('songs').doc(id).delete()`
4. Add real-time listeners for live updates

## 📝 Data Structure

### Song Schema
```typescript
{
  id: string;
  title_primary: string;        // Main title
  title_english?: string;        // English title
  title_devanagari?: string;     // देवनागरी title
  lyrics_english?: string;       // English lyrics
  lyrics_devanagari?: string;    // देवनागरी lyrics
  song_language: 'English' | 'Hindi' | 'Marathi';
  tags: string[];                // Tag IDs
  search_keywords: string[];     // For search optimization
  created_at: string;
  updated_at: string;
}
```

### Tag Schema
```typescript
{
  id: string;
  name: string;
  created_at: string;
}
```

## 🎨 Design Highlights

- **Clean UI** - Minimal, easy to navigate
- **Mobile-First** - Optimized for thumb navigation
- **Readable Typography** - Large text for lyrics
- **Smart Filters** - Context-aware alphabet grid
- **Responsive** - Works on all Android screen sizes

## ⚡ Performance

- **Fast Search** - Client-side filtering
- **No Loading Delays** - All data local
- **Smooth Animations** - Native performance
- **Small Bundle** - Minimal dependencies

## 🔐 Security

- **Local Storage** - No data sent to servers
- **Fixed Admin** - Single hardcoded admin user
- **No Signup** - Admin credentials set in code
- **Logout** - Clear admin session

## 📦 File Structure

```
/app/frontend/
├── app/
│   ├── _layout.tsx                 # Root layout
│   ├── index.tsx                   # Redirect to home
│   ├── (tabs)/
│   │   ├── _layout.tsx            # Tab navigation
│   │   ├── home.tsx               # Main browsing screen
│   │   └── settings.tsx           # Settings screen
│   ├── (admin)/
│   │   ├── _layout.tsx            # Admin tab navigation
│   │   ├── dashboard.tsx          # Song management
│   │   ├── add-song.tsx           # Add new songs
│   │   └── tags.tsx               # Tag management
│   ├── song-list.tsx              # Songs by alphabet
│   ├── song-detail.tsx            # Song lyrics view
│   └── admin-login.tsx            # Admin login
├── store/
│   └── useAppStore.ts             # Zustand state management
├── data/
│   └── mockSongs.ts               # Initial hymns data
└── types/
    └── index.ts                   # TypeScript types
```

## 🐛 Known Limitations

1. **Tags not assignable yet** - Tags created but not linked to songs (TODO)
2. **No Firebase yet** - Using local storage only
3. **Single admin** - Only one fixed admin account
4. **No offline sync** - Changes only on device

## 🚀 Next Steps (Firebase Integration)

When you're ready to add Firebase:

1. ✅ Firebase project created
2. ✅ Get Firebase config
3. ⏳ Install Firebase SDKs:
   ```bash
   yarn add firebase
   ```
4. ⏳ Replace AsyncStorage with Firestore
5. ⏳ Add real-time listeners
6. ⏳ Enable Firebase Authentication for admin

## 📱 Testing

**Try these flows:**

1. **Browse Songs:**
   - Home → Tap "A" → See "Amazing Grace" → Tap → View lyrics

2. **Search:**
   - Home → Type "grace" → See "Amazing Grace" in dropdown → Tap

3. **Filter by Language:**
   - Home → Tap "Hindi" → See Devanagari alphabet → Browse Hindi songs

4. **Admin Flow:**
   - Settings → Admin Login → Username: Yael, Password: Yael
   - Dashboard → See all songs → Edit/Delete
   - Add Song → Notes style → Add new hymn
   - Tags → Create tags

5. **Script Toggle:**
   - Find Hindi song → View detail → Toggle English ↔ Devanagari

## 🎯 App Status

✅ **FULLY FUNCTIONAL MVP**
- All core features working
- 9 Christian hymns pre-loaded
- Admin panel operational
- Search + Browse working perfectly
- Ready for Firebase when you are!

## 🙏 Credits

Built with love for Christian hymn lovers. May this app bring glory to God! 🙏✝️
