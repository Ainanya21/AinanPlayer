<div align="center">

# <img src="docs/images/logo.png" width="38" height="38" align="absmiddle" alt="Logo" /> AinanPlayer
### 现代化 Windows 11 影视聚合 · 音乐 · 直播与 4K 硬解播放平台

[![正式稳定版](https://img.shields.io/badge/正式稳定版-v5.2.1-0078D6?style=flat-square&logo=github)](https://github.com/Ainanya21/AinanPlayer/releases/tag/v5.2.1)
[![Windows 内测版](https://img.shields.io/badge/Windows_内测版-v6.0.0-E0245E?style=flat-square&logo=windows)](https://ainanya21.github.io/AinanPlayer/)
[![iOS 内测版](https://img.shields.io/badge/iOS_内测版-v2.6.0-black?style=flat-square&logo=apple)](https://ainanya21.github.io/AinanPlayer/)
[![Android 内测版](https://img.shields.io/badge/Android_内测版-v2.6.2-3DDC84?style=flat-square&logo=android&logoColor=white)](https://ainanya21.github.io/AinanPlayer/)
[![Platform](https://img.shields.io/badge/Platform-Windows%2010%20%7C%2011-0078D6?style=flat-square&logo=windows)](https://github.com/Ainanya21/AinanPlayer)
[![Framework](https://img.shields.io/badge/UI-WinUI%203%20%2F%20Windows%20App%20SDK%201.6-8860D0?style=flat-square&logo=microsoft)](https://github.com/Ainanya21/AinanPlayer)
[![.NET](https://img.shields.io/badge/.NET-8.0%20LTS-512BD4?style=flat-square&logo=dotnet)](https://dotnet.microsoft.com/)
[![Telegram Channel](https://img.shields.io/badge/Telegram-Channel-2CA5E0?style=flat-square&logo=telegram)](https://t.me/AinanPlayer)
[![Telegram Group](https://img.shields.io/badge/Telegram-Group-2CA5E0?style=flat-square&logo=telegram)](https://t.me/AinanPlayerChat)
[![Official Website](https://img.shields.io/badge/官网主页-ainanya21.github.io%2FAinanPlayer-2D7CF7?style=flat-square&logo=googlechrome&logoColor=white)](https://ainanya21.github.io/AinanPlayer/)

🌐 **[English](README.md)** | **[简体中文](README_zh.md)**

🌍 [**官方网站**](https://ainanya21.github.io/AinanPlayer/) • [**下载体验**](#下载与安装) • [**使用指南**](docs/USER_GUIDE.md) • [**界面预览**](#界面预览) • [**核心亮点**](#核心亮点) • [**环境要求**](#运行环境要求) • [**配置中心**](#配置中心与网盘授权) • [**媒体服务器**](#媒体服务器配置与使用) • [**社区交流**](#交流与社区反馈) • [**免责声明**](#免责声明) • [**支持项目**](#支持项目) • [**来源与许可**](#来源与许可)

</div>

---

## 界面预览

<div align="center">

### 首页全景海报与历史续播 (深浅色切换 · 多源评分)
![首页推荐](docs/images/screenshot_home.png)

<br/>

### 影视详情与多线路极速选集 (ClearLogo · 多评分徽章 · 资源徽章)
![影视详情](docs/images/screenshot_detail.png)

<br/>

### 演职员表、高清剧照与相似推荐 (沉浸式横向卡片流与平滑翻页)
![演职员与推荐](docs/images/screenshot_detail_2.png)

<br/>

### 全新「音乐」板块 (多源聚合搜索 · 独立后台音频 )
![音乐板块](docs/images/screenshot_music.png)

<br/>

### IPTV 电视直播与实时 EPG (自定义 M3U/TXT 订阅 · 多线路秒切)
![电视直播](docs/images/screenshot_live.png)

<br/>

### 4K 硬解与花式弹幕播放 (低占用高帧率)
![极速播放](docs/images/screenshot_player.png)

</div>

---

## 核心亮点

* **原生 WinUI 3 + Fluent 2**：
  * 基于 Windows App SDK 1.6 构建，全局统一流畅过渡动效。
  * 顶栏首页左侧配备**深浅色滑动切换开关**（浅色 / 深色无缝实时切换），并支持「经典蔚蓝」、「幻彩粉紫」、「曜石银黑」、「霓虹暗夜」4 款应用图标风格一键热切换。
* **三大播放内核升级 & 双模式架构**：
  * 内置 **MPV（[Yaozhil/mpv-Yaozhi](https://github.com/Yaozhil/mpv-Yaozhi)）/ LibVLC / 系统原生** 三大播放内核全面升级，开箱即享 4K UHD、HEVC/H.265、HDR、杜比视界与 60/120FPS 硬件解码。
  * 支持自定义外置 `mpv.exe` 路径，完整继承个人 `mpv.conf`、Anime4K / FSRCNNX 超分着色器与 Lua 插件；支持 0.5x–3.0x 倍速播放与全局音量记忆。
* **花式弹幕**：
  * 流畅支持高级花式弹幕，低占用高帧率。
  * 支持 **4 路自定义弹幕 API 槽位** 聚合匹配，内置倍速滚动修正与彩色弹幕过滤。
* **全新「音乐」板块与独立后台音频内核**：
  * 原顶栏收藏升级为独立音乐板块（影视收藏保留于「追剧 → 收藏」），涵盖发现推荐、分类筛选、多源聚合搜索、喜欢列表、播放队列与音乐源管理。
  * 配备悬浮毛玻璃 Mini 栏、流光背景全屏播放页、LRC 时间轴滚动歌词（点击跳转）、声波视觉舞台、音质徽章与快捷观看 MV；宽屏全屏自适应布局。
* **「追剧」中心与账号多端云同步**：
  * 集成追剧管理与追更日历，支持视图与显示偏好重启记忆。
  * 支持官方账号注册、登录与自定义头像，历史进度、收藏、待看、音乐喜欢、订阅源与偏好设置多端增量同步。
* **原生媒体服务器集成（Emby / Jellyfin / Plex / 飞牛影视）**：
  * 私人媒体库与全网爬虫源异步并发聚合搜索，原画直链直通 MPV 硬件解码并双向同步播放进度。
  * 支持官方品牌图标与第三方图标库订阅（Quantumult X / Loon JSON 规则）自由换标。
* **元数据与评分 · 资源徽章系统**：
  * 详情页整合 ClearLogo、IMDb / Trakt / TMDB / 豆瓣等多源评分徽章、剧照行与演职员表。
  * 支持接入开源资源徽章仓库一键添加/切换样式，在详情页剧集与播放页实时展示 4K、HDR、DV、Atmos、编码规格角标。
* **万能多引擎爬虫 · 网盘直解 · 字幕聚合**：
  * 兼容 猫源 / CMS 生态、加密 `.js.md5` / Base64 订阅与多端口隔离加载；内嵌配置中心支持夸克、UC、阿里、百度、115 网盘扫码授权与 4K 秒播。
  * 聚合射手网 (ASSRT)、SubHD、字幕库 (Zimuku)，支持 ZIP/RAR/7Z/GZ 字幕包自动解压与挂载。
* **IPTV 电视直播、流播源管理与 EPG**：
  * 支持自定义导入 M3U / TXT 直播源或本地列表（零内置第三方流），自动分类与匹配台标、实时 EPG 节目单预览与多线路秒切。
  * 流播页支持独立源管理与切流防闪退，支持首页推送直链/网盘分享链接秒播（`Ctrl + U`）。

---

## 运行环境要求

* **操作系统**：Windows 10（1809 / 17763 及以上）或 Windows 11（64位）
* **依赖环境**：安装包已自包含全部运行依赖（.NET 8 与 Windows App SDK），解压或安装后即开即用
* **播放器内核**：内置便携版 MPV / LibVLC / 系统原生三内核；亦可在「设置 → 播放设置」中指定外部独立 Yaozhi-MPV 路径

---

## 下载与安装

进入 [**Releases 发布页面**](https://github.com/Ainanya21/AinanPlayer/releases) 下载最新安装包：

| 文件类型 | 说明 | 适用场景 |
| :--- | :--- | :--- |
| **`AinanPlayer_v5.2.1_Setup.exe`** | 现代图形化安装向导，支持自定义路径、桌面快捷方式 | **官方正式稳定版**，推荐大众用户日常观影使用 |
| **`AinanPlayer_v5.2.1_Portable.zip`** | 绿色免安装解压即用版 | 适合便携 U 盘或快速体验 |
| **`AinanPlayer_v6.0.0 (Beta)`** | 最新 Windows 内测版（音乐板块、花式弹幕、账号云同步、飞牛影视等） | **Windows 捐赠专属内测版**，前往官网了解获取 |
| **`AinanPlayer_iOS_v2.6.0 (Beta)`** | iOS IPA 安装包（无 TF 链接，提供 IPA 文件需自行签名安装，如巨魔/证书/AltStore） | **iOS 捐赠专属内测版**，前往官网了解获取 |
| **`AinanPlayer_Android_v2.6.2 (Beta)`** | Android APK 手机与平板安装包（暂无 TV 电视版，已深度适配 Pad UI） | **Android 捐赠专属内测版**，前往官网了解获取 |

---

## 配置中心与网盘授权

为了畅快播放网盘 4K 原画资源（如至臻、玩偶、指南等聚合源），请先完成网盘授权：

1. 打开 AinanPlayer，前往「设置 → 网盘授权与配置中心」。
2. 使用手机对应网盘 APP（夸克 / UC / 阿里云盘 / 百度网盘 / 115）扫码登录。
3. 授权成功后，后端将在播放 4K 资源时自动转存并换取高速原画直链。

---

## 媒体服务器配置与使用

AinanPlayer 原生支持 **Emby**、**Jellyfin**、**Plex** 与 **飞牛影视** 主流媒体服务器：

### 1. 添加媒体服务器
1. 前往 **「设置 → 订阅源管理」** 中的媒体服务器区域，点击 **「添加媒体服务器」**。
2. 选择服务器类型（Emby / Jellyfin / Plex / 飞牛影视），填写服务器地址、端口与凭据：
   - **Emby / Jellyfin / 飞牛影视**：支持用户名与密码登录，或 API Key 密钥接入。
   - **Plex**：支持填写服务器地址与 `X-Plex-Token`。
3. 点击 **「测试连接」** 并保存，即可自动同步媒体库结构与观影进度。

### 2. 图标库订阅与原画直链播放
* 内置官方品牌图标，并支持导入 Quantumult X / Loon JSON 图标库订阅自由搜索换标。
* 搜索时私有媒体服务器与网络爬虫源异步并发检索，原画直链直通 MPV 硬件解码，完整保留 4K HDR、多音轨及特效字幕。

---

## 交流与社区反馈

欢迎加入官方社区交流群与频道，获取最新源更新资讯与版本通知：

* **Telegram 官方频道**：[https://t.me/AinanPlayer](https://t.me/AinanPlayer)
* **Telegram 交流群组**：[https://t.me/AinanPlayerChat](https://t.me/AinanPlayerChat)

---

## 播放器内核与个性化设置

1. **默认内置三内核**：安装或解压后开箱即用，可在 **「设置 → 播放设置」** 中自由切换内置 MPV、LibVLC 与系统原生内核。
2. **自定义外部 Yaozhi-MPV**：在「播放设置」中开启外部播放器并指定本地 `mpv.exe` 路径，即可加载自定义着色器滤镜、Lua 脚本与个性化配置。
3. **个性化外观**：通过顶栏首页左侧深浅色滑条实时切换明暗模式；在「设置 → 外观与个性化」中切换强调色与 4 款应用图标风格。

---

## 支持项目

如果 **AinanPlayer** 有幸改善了你的观影与播放体验，非常欢迎在能力范围内支持开发者。

| 微信赞赏 (WeChat Pay) | 支付宝收款 (Alipay) |
| :---: | :---: |
| <img src="docs/wechat_pay.jpg" width="220" alt="微信赞赏码" /> | <img src="docs/alipay.jpg" width="220" alt="支付宝收款码" /> |

> 你的支持可以让我更好地持续维护与开发本项目，不断完善多源生态与极致的播放体验，非常感谢大家的支持与喜爱！❤️

---

## 来源与许可

本项目参考或集成了以下优秀开源项目及社区成果，在此致以诚挚感谢：

* **[mpv](https://mpv.io/) / [mpv-Yaozhi](https://github.com/Yaozhil/mpv-Yaozhi)** & **[LibVLC](https://www.videolan.org/vlc/libvlc.html)**：高性能视频渲染与硬件加速解码核心。
* **[WinUI 3](https://github.com/microsoft/WindowsAppSDK) / [Windows App SDK](https://learn.microsoft.com/windows/apps/windows-app-sdk/)**：微软现代 Windows 原生 Fluent 2 视觉体系与 UI 框架。
* **[CatVodSpider / CMS 协议生态](https://github.com/)**：开放影视爬虫与多源解析协议生态。
* **[Fastify](https://fastify.dev/) / [Node.js](https://nodejs.org/)** & **[Newtonsoft.Json](https://www.newtonsoft.com/json)**：高性能异步服务与序列化基础库。

---

## 免责声明

1. **纯本地工具属性**：**AinanPlayer** 仅为一款基于 WinUI 3 与第三方开源多媒体内核构建的本地音视频播放工具与接口解析客户端，软件本体**不提供、不存储、不发布、不传播**任何音频、视频、字幕或图片资源，亦不架设任何媒体流服务器。
2. **数据源免责**：软件内所有展示的订阅源、站点规则、网盘转存服务及视频播放链接均由使用者**自行配置、自定义导入或来源于第三方公开网络接口**。开发者不对任何第三方接口与内容的合法性、真实性、准确性、有效性或可用性承担任何直接或连带法律责任。
3. **合法合规使用**：本项目仅供计算机技术研究、编程学习与多媒体解码交流使用。请广大使用者严格遵守所在国家与地区的法律法规，尊重原创与知识产权。严禁将本软件用于任何形式的商业盈利、非法传播或侵权行为。
4. **版权保护**：若任何第三方机构或个人认为用户自行导入的第三方源侵犯了其合法权益，请依法向对应网络内容的源服务提供商或接口维护者提出维权主张。
5. **Trakt 声明**：AinanPlayer uses Trakt but is not endorsed or certified by Trakt.（详见[隐私政策](https://ainanya21.github.io/AinanPlayer/privacy.html)）

---

## 许可说明

本仓库用于发布 AinanPlayer 安装包与说明文档，不包含客户端源代码。软件中集成的第三方组件遵循其各自开源协议；未经授权请勿反编译、搬运或用于商业用途。
