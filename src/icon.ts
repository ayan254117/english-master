// App icon (মালিকের দেওয়া Ayan English Master icon, 512×512)।
// Repo push UTF-8 only বলে PNG-টা base64 text হিসেবে থাকে; এখানে data URI হয়।
import b64 from "./assets/app-icon.b64.txt?raw";

const appIcon = `data:image/png;base64,${b64.trim()}`;
export default appIcon;
