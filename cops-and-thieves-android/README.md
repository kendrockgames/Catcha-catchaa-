# Cops and Thieves: Android app (Capacitor)

## Easiest: build the APK in the cloud (no Android Studio)
1. Create a free GitHub account and a new empty repository.
2. Upload every file in this folder (keep the .github folder).
3. Open the repo's Actions tab. The "Build Android APK" job runs by itself (about 5 min).
4. Open the finished run, download the artifact "cops-and-thieves-apk", unzip it.
5. Send app-debug.apk to your phone, allow "install unknown apps", and install.

## Or build on your computer
Needs Node 20+, JDK 17 and Android Studio.
    npm install
    npm run prep
    npx cap add android
    node patch-android.js
    npx cap sync android
    npx cap open android      # press Run with your phone plugged in (USB debugging on)

After editing www/index.html later, run: npm run sync
