# Ledwall Technical Sheet Generator (PWA - Euroledwall)

This repository contains the complete Progressive Web App (PWA) for automatically calculating and generating Euroledwall technical sheets in PDF format, ready to be deployed on **GitHub Pages** and installed as an offline desktop/mobile app.

## Repository Contents
1. `index.html` - The core HTML/JS web app, including integrated calculations, PDF print layout, Manifest, and Service Worker link.
2. `manifest.json` - Web App Manifest configuration (brand colors `#00AEEF`, app naming, icons, and standalone mode).
3. `sw.js` - Service Worker enabling **100% Offline** operation and automatic caching of images and stylesheets.
4. `README.md` - This documentation file.

---

## 📌 How to Handle Images on GitHub

To ensure all diagrams and logos display correctly on the web and in exported PDFs, place the image files directly in the root directory of the repository:

### ⚠️ CRITICAL RULES FOR IMAGE NAMES ON GITHUB:
1. **No Subfolders:** Keep all image files (`LOGO.png`, `STRUTTURA.png`, `ESEMPIO1.png`, `ESEMPIO2.png`) **in the main root directory**, right next to `index.html`, `manifest.json`, and `sw.js`.
2. **Case-Sensitivity:** GitHub servers (Linux) are strictly case-sensitive. 
   - Ensure the filenames uploaded to GitHub match exact uppercase letters and extensions (`.png`): `LOGO.png`, `STRUTTURA.png`, `ESEMPIO1.png`, `ESEMPIO2.png`.

---

## 🚀 How to Publish to GitHub Pages (Step-by-Step Guide)

1. **Create a New Repository on GitHub:**
   - Go to GitHub and click **New Repository** (e.g., name it `ledwall-technical-sheet-en`).
   - Leave it as **Public** and click **Create repository**.

2. **Upload Files:**
   - Click the *"uploading an existing file"* link on your new repository page.
   - Drag and drop **ALL files from this package** (`index.html`, `manifest.json`, `sw.js`, `README.md`) and **ALL 4 images** (`LOGO.png`, `STRUTTURA.png`, `ESEMPIO1.png`, `ESEMPIO2.png`).
   - Click **Commit changes** at the bottom.

3. **Enable GitHub Pages:**
   - Go to the **Settings** tab of your repository.
   - In the left sidebar, click on **Pages**.
   - Under **Build and deployment -> Source**, select **Deploy from a branch**.
   - Under **Branch**, choose the **main** (or `master`) branch and leave the `/ (root)` folder selected. Click **Save**.

4. **Done!**
   - Within 1–2 minutes, your official Web App URL will appear at the top of the GitHub Pages section (e.g., `https://yourusername.github.io/ledwall-technical-sheet-en/`).
   - When opened from a PC or smartphone, the browser will prompt users to **"Install App"** (PWA) directly to their desktop or home screen for offline use!