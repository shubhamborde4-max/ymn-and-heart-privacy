# How to Host Your Privacy Policy on GitHub Pages (FREE)

## Step-by-Step Guide

### Step 1: Create a GitHub Account (if you don't have one)
1. Go to https://github.com
2. Click "Sign up" and create a free account

### Step 2: Create a New Repository
1. Click the **"+"** button in the top-right corner
2. Select **"New repository"**
3. Fill in these details:
   - **Repository name:** `hymn-and-heart-privacy` (or any name you prefer)
   - **Description:** Privacy Policy for Hymn & Heart App
   - **Visibility:** **Public** (required for free GitHub Pages)
   - ✅ Check **"Add a README file"**
4. Click **"Create repository"**

### Step 3: Upload the Privacy Policy File
1. In your new repository, click **"Add file"** → **"Upload files"**
2. Drag and drop the `privacy-policy.html` file (provided below)
3. **Important:** Rename the file to `index.html` before uploading, OR upload as `privacy-policy.html`
4. Add a commit message like "Add privacy policy"
5. Click **"Commit changes"**

### Step 4: Enable GitHub Pages
1. Go to your repository **Settings** (gear icon)
2. Scroll down to **"Pages"** in the left sidebar
3. Under **"Source"**, select:
   - Branch: **main**
   - Folder: **/ (root)**
4. Click **"Save"**

### Step 5: Wait & Get Your URL
1. Wait 1-2 minutes for GitHub to deploy
2. Refresh the page
3. You'll see: **"Your site is live at https://YOUR-USERNAME.github.io/hymn-and-heart-privacy/"**
4. Click the link to verify it works

---

## Your Privacy Policy URL Will Be:
```
https://YOUR-USERNAME.github.io/hymn-and-heart-privacy/privacy-policy.html
```
OR if you renamed to index.html:
```
https://YOUR-USERNAME.github.io/hymn-and-heart-privacy/
```

---

## Using in Google Play Console
1. Go to **Google Play Console** → Your App → **Store listing**
2. Find the **Privacy Policy URL** field
3. Paste your GitHub Pages URL
4. Save changes

---

## Privacy Policy File Location
The privacy policy file is located at:
```
/app/privacy-policy.html
```

You can copy this file directly to your GitHub repository.

---

## Alternative: Quick Paste Method

You can also create the file directly on GitHub:

1. In your repository, click **"Add file"** → **"Create new file"**
2. Name it `index.html`
3. Copy and paste the entire HTML content from `privacy-policy.html`
4. Click **"Commit new file"**

---

## Troubleshooting

**Page not loading?**
- Make sure repository is **Public**
- Wait 2-3 minutes after enabling Pages
- Check Settings → Pages for any errors

**404 Error?**
- Verify the file is named exactly `index.html` or use the full path
- Check the branch is set to `main`

---

Done! Your privacy policy is now hosted for free and will work permanently on GitHub Pages.
