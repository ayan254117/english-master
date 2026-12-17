# ENGLISH MASTER

**Play More. Learn More. Speak Better.**

Offline English learning Android app for Abdul Latif (Ayan): 30 levels / 6 chapters
(lock/unlock by passing the 100-mark final exam: total ≥ 80 and every skill ≥ 50%),
per-level lesson + vocabulary + grammar + listening + speaking + reading + writing +
quiz + revision, result review with wrong-answer list, Word World (30 headings ×
105 words = 3,150 words with Bangla pronunciation and meaning), and an in-app
live check report (যাচাই রিপোর্ট). All content is bundled in the app — lessons and
words work fully offline. Progress (XP, coins, streak, exam history, learned words)
is saved on the phone in localStorage; installing an update over the old app
(same signing key, no uninstall) keeps progress.

Content database (single fixed sheet, app does not read it directly):
https://docs.google.com/spreadsheets/d/1pZk_85md-wY4PEi-jPSMa5lyrcBxtM6J-RLGPe4OJ6w/edit

## Build

GitHub Actions (`.github/workflows/build-apk.yml`) builds the APK on every push to
`main`: Node 20 + JDK 17 + Android SDK, Vite web build, Capacitor Android sync,
launcher icons generated from `resources/icon.b64.txt` (UTF-8-only push), Gradle
`assembleDebug`, artifact upload, and a GitHub Release with the APK.

Local: `npm install && npm run build && npx cap add android && python3 scripts/make-icons.py && npx cap sync android`, then build in Android Studio / Gradle.

## Signing

v1.0 is debug-signed (installable). For a signed release build, add repo secrets
`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`,
`ANDROID_KEY_PASSWORD` — the workflow then also builds a signed release APK.
Keep a backup of the keystore outside GitHub; losing it means future updates
cannot install over the old app and progress would be lost on uninstall.

Version 1.0 (versionCode 1), appId `com.ayan.englishmaster`, min Android 5.1 (API 22).
