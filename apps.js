/* KALAS APPS: the list of apps on the website.
   To add an app, copy one { ... } block, paste it above the others and change the words.

   status  "live" = full section with download buttons.   "soon" = one row marked Coming soon.
   files   Only for live apps, one line per platform:
           { on: "android", need: "Android 9+", url: "https://...", ta: "how to install", en: "how to install" }
           on is android, windows, mac, ipad, iphone or web. For Windows add bit: 64 or bit: 32. Without a url the platform says Coming soon.
           With one url the Download button downloads at once. With more it asks which platform.
   image   Optional screenshot, such as "images/saavi.png" (upload the picture to the images folder).
   icon    The app's own icon, 512 x 512, in the icons folder. One letter such as "அ" also works.
   color   The main colour of that icon.

   This file is public. Leave an app out completely if people should not know about it yet. */
window.KALAS_APPS = [
  {
    id: "kalas-tamil", name: "Kalas_Tamil", status: "live", icon: "icons/kalas-tamil.webp", color: "#c22a4b", demo: "typing",
    ta: "தட்டச்சுப் பயிற்சியில் கற்ற அதே பழைய தட்டச்சு (Old Typewriter) முறையில் தமிழில் அடியுங்கள். எழுத்துகள் யூனிகோடில் வருவதால் தனி எழுத்துரு தேவையில்லை.",
    en: "Type Tamil with the same Old Typewriter layout taught in typing classes. The text is plain Unicode, so it needs no special font.",
    noteTa: "இலவசம். சோதனைப் பதிப்பு (beta).", noteEn: "Free. Beta version.",
    platforms: "Android 9+, Windows 10+, macOS 12+",
    files: [
      { on: "android", need: "Android 9+", url: "https://github.com/kalusulingam93/kalas-tamil-ime/releases/download/v0.1.2-beta/Kalas_Tamil-Android.apk",
        ta: "இறங்கிய APK ஃபைலைத் திறந்து நிறுவுங்கள். பிறகு Kalas_Tamil (OT) ஆப்பைத் திறந்து, அதில் உள்ள இரண்டு பொத்தான்களை அழுத்துங்கள்.",
        en: "Open the APK file to install it. Then open the Kalas_Tamil (OT) app and press its two buttons." },
      { on: "windows", bit: 64, need: "Windows 10+", url: "https://github.com/kalusulingam93/kalas-tamil-ime/releases/download/v0.1.2-beta/Kalas_Tamil-Windows-Setup.exe",
        ta: "இறங்கிய Setup ஃபைலை இயக்குங்கள். பிறகு Win + Space அழுத்தி கீபோர்டை மாற்றுங்கள். இதில் இன்னும் டிஜிட்டல் கையொப்பம் இல்லாததால் Windows எச்சரிக்கை காட்டலாம்.",
        en: "Run the setup file, then press Win + Space to switch keyboards. It is not digitally signed yet, so Windows may show a warning." },
      { on: "windows", bit: 32, need: "Windows 10+", url: "https://github.com/kalusulingam93/kalas-tamil-ime/releases/download/v0.1.2-beta/Kalas_Tamil-Windows-Setup.exe",
        ta: "இறங்கிய Setup ஃபைலை இயக்குங்கள். பிறகு Win + Space அழுத்தி கீபோர்டை மாற்றுங்கள். 32-bit Windows-க்கு இது புதியது; பிழை வந்தால் எங்களுக்கு எழுதுங்கள். டிஜிட்டல் கையொப்பம் இன்னும் இல்லாததால் Windows எச்சரிக்கை காட்டலாம்.",
        en: "Run the setup file, then press Win + Space to switch keyboards. 32-bit support is new, so please write to us about any problem. It is not digitally signed yet, so Windows may show a warning." },
      { on: "mac", need: "macOS 12+, Apple chip / Intel", url: "https://kalas-apps.github.io/downloads/Kalas_Tamil-Mac.dmg",
        ta: "DMG-ஐத் திறந்து, Kalas_Tamil (OT)-ஐ Input Methods folder மீது இழுத்து விடுங்கள். Sign out செய்து மீண்டும் sign in செய்யுங்கள். பிறகு System Settings > Keyboard > Input Sources-இல் சேருங்கள். Apple கையொப்பம் இன்னும் இல்லாததால் macOS தடுக்கலாம்.",
        en: "Open the DMG and drag Kalas_Tamil (OT) onto the Input Methods folder. Sign out and in again, then add it in System Settings > Keyboard > Input Sources. It is not signed with Apple yet, so macOS may block it." }
    ]
  },
  {
    id: "vegam", name: "Vegam", status: "live", icon: "icons/vegam.webp", color: "#00937a",
    ta: "இன்டர்நெட் இல்லாமலே ஃபோன், கம்ப்யூட்டருக்கு இடையே Wi-Fi அல்லது hotspot வழியாக வேகமாக ஃபைல் அனுப்பலாம். கணக்கு தேவையில்லை; ஃபைல்கள் வேறு எந்த server-க்கும் செல்லாது.",
    en: "Send files quickly between phones and computers over Wi-Fi or a hotspot, with no internet needed. No account, and your files never go to a server.",
    noteTa: "இலவசம். சோதனைப் பதிப்பு (beta). அனுப்பும், பெறும் இரண்டு சாதனங்களிலும் நிறுவ வேண்டும்.", noteEn: "Free. Beta version. Install it on both the sending and the receiving device.",
    platforms: "Android 10+, Windows 10+, macOS",
    files: [
      { on: "android", need: "Android 10+", url: "https://github.com/kalusulingam93/vegam/releases/latest/download/Vegam-Android.apk",
        ta: "இறங்கிய APK ஃபைலைத் திறந்து நிறுவுங்கள். \"Install unknown apps\" என்று கேட்டால் அனுமதியுங்கள்.",
        en: "Open the APK file to install it. If your phone asks about \"Install unknown apps\", allow it." },
      { on: "windows", bit: 64, need: "Windows 10+", url: "https://github.com/kalusulingam93/vegam/releases/latest/download/Vegam-Windows-Setup.exe",
        ta: "இறங்கிய Setup ஃபைலை இயக்குங்கள். Windows firewall கேட்டால் Private, Public இரண்டையும் அனுமதியுங்கள். டிஜிட்டல் கையொப்பம் இன்னும் இல்லாததால் Windows எச்சரிக்கை காட்டலாம்.",
        en: "Run the setup file. If Windows firewall asks, allow both Private and Public networks. It is not digitally signed yet, so Windows may show a warning." },
      { on: "windows", bit: 32, need: "Windows 10", url: "https://github.com/kalusulingam93/vegam/releases/latest/download/Vegam-Windows-32bit-Setup.exe",
        ta: "பழைய 32-bit கம்ப்யூட்டருக்கு மட்டும். Setup ஃபைலை இயக்குங்கள். Windows firewall கேட்டால் Private, Public இரண்டையும் அனுமதியுங்கள். டிஜிட்டல் கையொப்பம் இன்னும் இல்லாததால் Windows எச்சரிக்கை காட்டலாம்.",
        en: "Only for old 32-bit computers. Run the setup file. If Windows firewall asks, allow both Private and Public networks. It is not digitally signed yet, so Windows may show a warning." },
      { on: "mac", need: "Apple chip (M1+)", url: "https://github.com/kalusulingam93/vegam/releases/latest/download/Vegam-Mac-arm64.dmg",
        ta: "DMG-ஐத் திறந்து, Vegam-ஐ Applications folder மீது இழுத்து விடுங்கள். macOS தடுத்தால் System Settings > Privacy & Security > Open Anyway அழுத்துங்கள். Local network அனுமதி கேட்டால் Allow கொடுங்கள்.",
        en: "Open the DMG and drag Vegam to Applications. If macOS blocks it, choose System Settings > Privacy & Security > Open Anyway. Allow local network access when asked." },
      { on: "mac", need: "Intel", url: "https://github.com/kalusulingam93/vegam/releases/latest/download/Vegam-Mac-x64.dmg",
        ta: "பழைய Intel Mac-க்கு மட்டும். DMG-ஐத் திறந்து, Vegam-ஐ Applications folder மீது இழுத்து விடுங்கள். macOS தடுத்தால் System Settings > Privacy & Security > Open Anyway அழுத்துங்கள். Local network அனுமதி கேட்டால் Allow கொடுங்கள்.",
        en: "Only for older Intel Macs. Open the DMG and drag Vegam to Applications. If macOS blocks it, choose System Settings > Privacy & Security > Open Anyway. Allow local network access when asked." }
    ]
  },
  { id: "kalaswrite", name: "KalasWrite", status: "soon", icon: "icons/kalaswrite.webp", color: "#2a5fe8", platforms: "Windows, Mac",
    ta: "Word ஃபைல்களைத் திறந்து, தமிழில் எழுதி, Word அல்லது PDF ஆகச் சேமிக்கலாம்.",
    en: "Open Word files, write in Tamil, and save as Word or PDF." },
  { id: "kalascalc", name: "KalasCalc", status: "soon", icon: "icons/kalascalc.webp", color: "#0d8f8f", platforms: "Windows, Mac, Web",
    ta: "Excel ஃபைல்களைத் திறக்கலாம், கணக்கிடலாம், சேமிக்கலாம்.",
    en: "Open, calculate and save Excel files." },
  { id: "saavi", name: "Saavi", status: "soon", icon: "icons/saavi.webp", color: "#1668ad", platforms: "Android",
    ta: "பாஸ்வேர்டு, PIN, வங்கி விவரங்களை ஃபோனிலேயே பாதுகாப்பாக வைக்கலாம்.",
    en: "Keep passwords, PINs and bank details safely on your phone." },
  { id: "theervai", name: "Theervai", status: "soon", icon: "icons/theervai.webp", color: "#b85c0a", platforms: "Android",
    ta: "நில அளவு, மதிப்பு, செலவு ஆகியவற்றை எளிதாகக் கணக்கிடலாம்.",
    en: "Calculate land area, value and costs with ease." },
  { id: "ninaivu", name: "Ninaivu", status: "soon", icon: "icons/ninaivu.webp", color: "#6b3fe0", platforms: "Android",
    ta: "செய்ய வேண்டியதைச் சொல்லுங்கள். சரியான நேரத்தில் நினைவூட்டும்.",
    en: "Say what you need to do, and it reminds you on time." },
  { id: "village", name: "TN Village Search", status: "soon", icon: "icons/village.webp", color: "#1c8f58", platforms: "Android",
    ta: "தமிழ்நாட்டின் கிராமங்களை நொடியில் தேடிக் கண்டுபிடிக்கலாம்.",
    en: "Find any Tamil Nadu village in seconds." }
];
