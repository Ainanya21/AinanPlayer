<div align="center">

# <img src="docs/images/logo.png" width="38" height="38" align="absmiddle" alt="Logo" /> AinanPlayer
### Modern Windows 11 Media Aggregation, Music, Live TV & 4K Player

[![Stable Release](https://img.shields.io/badge/Release-v5.2.1-0078D6?style=flat-square&logo=github)](https://github.com/Ainanya21/AinanPlayer/releases/tag/v5.2.1)
[![Windows Beta](https://img.shields.io/badge/Windows_Beta-v6.0.0-E0245E?style=flat-square&logo=windows)](https://ainanya21.github.io/AinanPlayer/)
[![iOS Beta](https://img.shields.io/badge/iOS_Beta-v2.6.0-black?style=flat-square&logo=apple)](https://ainanya21.github.io/AinanPlayer/)
[![Android Beta](https://img.shields.io/badge/Android_Beta-v2.6.2-3DDC84?style=flat-square&logo=android&logoColor=white)](https://ainanya21.github.io/AinanPlayer/)
[![Platform](https://img.shields.io/badge/Platform-Windows%2010%20%7C%2011-0078D6?style=flat-square&logo=windows)](https://github.com/Ainanya21/AinanPlayer)
[![Framework](https://img.shields.io/badge/UI-WinUI%203%20%2F%20Windows%20App%20SDK%202.7-8860D0?style=flat-square&logo=microsoft)](https://github.com/Ainanya21/AinanPlayer)
[![.NET](https://img.shields.io/badge/.NET-8.0%20LTS-512BD4?style=flat-square&logo=dotnet)](https://dotnet.microsoft.com/)
[![Telegram Channel](https://img.shields.io/badge/Telegram-Channel-2CA5E0?style=flat-square&logo=telegram)](https://t.me/AinanPlayer)
[![Telegram Group](https://img.shields.io/badge/Telegram-Group-2CA5E0?style=flat-square&logo=telegram)](https://t.me/AinanPlayerChat)
[![Official Website](https://img.shields.io/badge/Official%20Site-ainanya21.github.io%2FAinanPlayer-2D7CF7?style=flat-square&logo=googlechrome&logoColor=white)](https://ainanya21.github.io/AinanPlayer/)

🌐 **[English](README.md)** | **[简体中文](README_zh.md)**

🌍 [**Official Website**](https://ainanya21.github.io/AinanPlayer/) • [**Download**](#download--installation) • [**User Guide**](docs/USER_GUIDE.md) • [**Screenshots**](#interface-preview) • [**Features**](#key-features) • [**Requirements**](#system-requirements) • [**Cloud Authorization**](#cloud-drive-authorization) • [**Media Servers**](#media-server-configuration--integration) • [**Community**](#community--feedback) • [**Disclaimer**](#disclaimer) • [**Support**](#support-the-project) • [**Credits**](#credits--acknowledgments)

</div>

---

## Interface Preview

<div align="center">

### Home Hero Banner & Watch History (Theme Switch · Multi-Ratings)
![Home Recommendations](docs/images/screenshot_home.png)

<br/>

### Media Details & Multi-Source Episode Selection (ClearLogo · Ratings · Resource Badges)
![Media Details](docs/images/screenshot_detail.png)

<br/>

### Cast, Crew, Stills & Similar Recommendations (Immersive Horizontal Rails)
![Cast & Recommendations](docs/images/screenshot_detail_2.png)

<br/>

### Brand-New Music Section (Multi-Source Search · Background Audio)
![Music Section](docs/images/screenshot_music.png)

<br/>

### IPTV Live TV & Real-Time EPG (Custom M3U/TXT Playlists · Instant Line Switching)
![IPTV Live TV](docs/images/screenshot_live.png)

<br/>

### 4K Hardware Playback & Styled Danmaku (High FPS)
![Video Player](docs/images/screenshot_player.png)

</div>

---

## Key Features

* **Native WinUI 3 + Fluent 2**:
  * Built on Windows App SDK 2.7 with smooth unified transitions.
  * Dedicated **Light / Dark sliding toggle** right on the top bar beside Home, plus 4 hot-swappable app icon styles (**Classic Blue**, **Aurora Pink**, **Obsidian Dark**, **Neon Cyber**).
* **Three Upgraded Playback Engines & Dual-Mode Architecture**:
  * Built-in **MPV ([Yaozhil/mpv-Yaozhi](https://github.com/Yaozhil/mpv-Yaozhi)) / LibVLC / Native MediaFoundation** engines upgraded for out-of-the-box 4K UHD, HEVC/H.265, HDR, Dolby Vision, and 60/120FPS hardware decoding.
  * Optional external `mpv.exe` support to inherit custom `mpv.conf`, Anime4K / FSRCNNX shaders, and Lua scripts; supports 0.5x–3.0x speed and persistent global volume.
* **Styled Danmaku**:
  * Smooth high-framerate styled danmaku playback with low resource usage.
  * Supports **4 custom Danmaku API slots** with deep compatibility, speed-sync scroll fixes, and color danmaku filtering.
* **Dedicated Music Section & Background Audio Engine**:
  * Upgraded from Favorites into a full Music hub (video favorites remain in Tracker → Favorites), featuring discovery playlists, multi-source search, likes, queue, and source management.
  * Includes floating frosted Mini bar, ambient fullscreen player, clickable LRC synced lyrics, audio spectrum visualizer, quality badges, quick MV playback, and responsive widescreen layout.
* **Tracker Hub & Multi-Device Cloud Sync**:
  * Unified tracker and release calendar with persistent view preferences.
  * Official cloud account system (register, login, avatar) with incremental multi-device sync for watch history, favorites, watchlist, music likes, subscriptions, and preferences.
* **Native Media Server Integration (Emby / Jellyfin / Plex / fnOS 飞牛影视)**:
  * Asynchronous parallel search across self-hosted servers and online sources, direct streaming through MPV hardware decoding with bidirectional progress sync, and custom icon library subscriptions.
* **Metadata, Multi-Source Ratings & Resource Badges**:
  * Detail pages feature ClearLogo artwork, IMDb / Trakt / TMDB / Douban ratings, high-res stills, and cast rows.
  * Import community Resource Badge repositories with one click to display 4K, HDR, DV, Atmos, and codec badges on episodes and inside the player.
* **Universal Spiders, Cloud Drives & Subtitle Aggregation**:
  * Supports CatVod / CMS ecosystems, encrypted `.js.md5` / Base64 subscriptions, embedded QR-code cloud authorization (Quark, UC, Alibaba, Baidu, 115), and multi-source subtitle search/extraction (ASSRT, SubHD, Zimuku).
* **IPTV Live TV, Stream Management & EPG**:
  * Import custom M3U / TXT playlists or local files (zero bundled streams), with automatic grouping, channel logos, real-time EPG schedules, multi-line switching, and `Ctrl + U` direct link push playback.

---

## System Requirements

* **Operating System**: Windows 10 (1809 / Build 17763+) or Windows 11 (64-bit)
* **Runtime Dependencies**: Fully self-contained (.NET 8 and Windows App SDK bundled)
* **Playback Engine**: Upgraded built-in MPV / LibVLC / Native trio, plus optional external Yaozhi-MPV path under Settings → Playback Settings.

---

## Download & Installation

Visit the [**Releases Page**](https://github.com/Ainanya21/AinanPlayer/releases) to download:

| Package Type | Description | Recommended Usage |
| :--- | :--- | :--- |
| **`AinanPlayer_v5.2.1_Setup.exe`** | Modern setup wizard with custom install path and desktop shortcut | **Official Stable Release (正式稳定版)**; recommended for all users |
| **`AinanPlayer_v5.2.1_Portable.zip`** | Portable standalone green archive | Extract and run directly; ideal for USB drives |
| **`AinanPlayer_v6.0.0 (Beta)`** | Latest Windows Beta (Music hub, Styled Danmaku, Cloud Sync, fnOS) | **Windows Insider Beta (捐赠专属内测版)**; available via official website |
| **`AinanPlayer_iOS_v2.6.0 (Beta)`** | iOS IPA package (no TestFlight; self-signing via TrollStore / AltStore / certificates) | **iOS Insider Beta (iOS 内测版)**; available via official website |
| **`AinanPlayer_Android_v2.6.2 (Beta)`** | Android APK phone & tablet package (no TV build; adapted for Pad UI) | **Android Insider Beta (Android 内测版)**; available via official website |

---

## Cloud Drive Authorization

1. Open AinanPlayer and go to Settings → Cloud Storage Authorization.
2. Scan the QR code using your mobile app (Quark / UC / Alibaba / Baidu / 115).
3. High-speed direct 4K links are then resolved automatically during playback.

---

## Media Server Configuration & Integration

AinanPlayer natively supports **Emby**, **Jellyfin**, **Plex**, and **fnOS (飞牛影视)**:

1. Go to **Settings → Subscription Management**, click **Add Media Server**, and pick your server type.
2. Enter server URL, port, and credentials (username/password or API Key; `X-Plex-Token` for Plex).
3. Click **Test Connection** and save to sync libraries, direct-stream via MPV, and search concurrently with online sources.
4. Customize server icons using built-in brand icons or Quantumult X / Loon JSON icon subscriptions.

---

## Community & Feedback

* **Official Telegram Channel**: [https://t.me/AinanPlayer](https://t.me/AinanPlayer)
* **Telegram Discussion Group**: [https://t.me/AinanPlayerChat](https://t.me/AinanPlayerChat)

---

## Playback Engine & Customization

1. **Built-in Trio**: Switch seamlessly between built-in MPV, LibVLC, and Native MediaFoundation under **Settings → Playback Settings**.
2. **External Yaozhi-MPV**: Enable external playback and point to your custom `mpv.exe` to load personal shaders, scripts, and configs.
3. **Appearance**: Toggle Light/Dark mode right from the top bar slider, and customize accent colors or 4 app icon styles under **Settings → Appearance**.

---

## Support the Project

| WeChat Pay (微信) | Alipay (支付宝) |
| :---: | :---: |
| <img src="docs/wechat_pay.jpg" width="220" alt="WeChat Pay QR" /> | <img src="docs/alipay.jpg" width="220" alt="Alipay QR" /> |

> Your support keeps AinanPlayer evolving. Thank you! ❤️

---

## Credits & Acknowledgments

* **[mpv](https://mpv.io/) / [mpv-Yaozhi](https://github.com/Yaozhil/mpv-Yaozhi)** & **[LibVLC](https://www.videolan.org/vlc/libvlc.html)**: High-performance video rendering and hardware decoding cores.
* **[WinUI 3](https://github.com/microsoft/WindowsAppSDK) / [Windows App SDK](https://learn.microsoft.com/windows/apps/windows-app-sdk/)**: Modern native Windows Fluent 2 UI framework.
* **[CatVodSpider / CMS Protocol Ecosystem](https://github.com/)**: Open multi-source scraping and parsing protocol ecosystem.
* **[Fastify](https://fastify.dev/) / [Node.js](https://nodejs.org/)** & **[Newtonsoft.Json](https://www.newtonsoft.com/json)**: Async microservice and JSON foundations.

---

## Disclaimer

1. **Local Tool Nature**: **AinanPlayer** is strictly a local client and media player built on WinUI 3 and open-source media engines. It **does not host, store, broadcast, or transmit** any audio, video, subtitle, or image resources.
2. **Third-Party Data Sources**: All subscriptions, crawlers, cloud accounts, and playback links are configured or imported by users from third-party sources. The developers assume no liability for third-party content or availability.
3. **Lawful Usage**: Intended solely for research, learning, and multimedia exchange in compliance with applicable laws and intellectual property rights.
4. **Copyright Notice**: Contact the respective third-party hosting service or API provider directly regarding any user-imported source concerns.
5. **Trakt Notice**: AinanPlayer uses Trakt but is not endorsed or certified by Trakt. See our [Privacy Policy](https://ainanya21.github.io/AinanPlayer/privacy.html).

---

## License

This repository hosts AinanPlayer releases and documentation only; client source code is not publicly open-sourced. Bundled third-party components remain subject to their respective open-source licenses. Unauthorized redistribution, cloning, or commercial use is prohibited.
