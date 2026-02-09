# Build Your APK/AAB for Google Play Store

## Quick Summary

To build your app for Google Play Store, you need:
1. **An Expo account** (free)
2. **EAS CLI** installed
3. Run the build command

---

## Step-by-Step Instructions

### Step 1: Create an Expo Account
1. Go to https://expo.dev
2. Click **"Sign Up"** (it's free)
3. Create your account

### Step 2: Install EAS CLI
Open your terminal and run:
```bash
npm install -g eas-cli
```

### Step 3: Login to Expo
```bash
eas login
```
Enter your Expo credentials when prompted.

### Step 4: Navigate to Your Project
```bash
cd /path/to/your/project/frontend
```

### Step 5: Build the App

#### For Testing (APK - can be installed directly):
```bash
eas build --platform android --profile preview
```
This creates an APK file you can directly install on any Android device for testing.

#### For Play Store (AAB - required for Play Store):
```bash
eas build --platform android --profile production
```
This creates an AAB file required for Google Play Store submission.

### Step 6: Download Your Build
1. After the build completes (5-15 minutes), you'll get a link
2. Download the `.apk` or `.aab` file
3. The file will also be available in your Expo dashboard at https://expo.dev

---

## What Gets Built

| Profile | File Type | Use Case |
|---------|-----------|----------|
| `preview` | `.apk` | Direct device installation, testing |
| `production` | `.aab` | Google Play Store upload |

---

## Common Issues & Solutions

### "eas: command not found"
Run: `npm install -g eas-cli`

### "Not logged in"
Run: `eas login` and enter your credentials

### Build fails with Firebase error
Make sure your `google-services.json` is properly configured (optional for this app since we use web SDK)

---

## Your Build Configurations

Your app is already configured with:
- **App Name:** Hymn & Heart
- **Package Name:** com.hymnheart.app
- **Version:** 1.0.0

These can be changed in `/app/frontend/app.json`.

---

## After Building

### For APK (Testing):
1. Transfer the APK to your Android device
2. Enable "Install from unknown sources" in settings
3. Open and install the APK

### For AAB (Play Store):
1. Go to [Google Play Console](https://play.google.com/console)
2. Create/Select your app
3. Go to **Production** → **Create new release**
4. Upload your `.aab` file
5. Fill in release notes
6. Submit for review

---

## Build Commands Reference

```bash
# APK for testing
eas build --platform android --profile preview

# AAB for Play Store
eas build --platform android --profile production

# Check build status
eas build:list

# View build logs
eas build:view
```

---

Good luck with your app launch! 🎉
