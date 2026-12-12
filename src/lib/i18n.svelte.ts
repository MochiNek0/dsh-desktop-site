/**
 * 极简 i18n：一份字典 + 一个 Svelte 5 runes store。
 *
 * 不引入 i18n 库的理由：本站只有一页 + 一个 404，文案是静态的。
 *
 * 语言由**路由**决定，不由 localStorage 决定：中文在 `/`，英文在 `/en/`。
 * 之前是单 URL + 客户端切换，代价是英文文案根本进不了预渲染的 HTML ——
 * 爬虫只看得到中文，这 126 条英文翻译对搜索引擎等于不存在。
 *
 * 所以这里只留一个「当前语言」的容器，由根 layout 从路由参数写入；
 * 没有探测、没有持久化、没有重定向（那会让 `/` 分享出去后变成另一种语言）。
 */

export type Lang = "zh" | "en";

export const LANGS: Lang[] = ["zh", "en"];

type Dict = Record<string, string>;

const zh: Dict = {
  // ── 站点/导航 ──
  "site.title": "dsh desktop — dsh 桌面客户端（DeepSeek Harness），手机也能远程用",
  "site.desc":
    "dsh desktop 是 DeepSeek Harness（dsh）的开源第三方桌面客户端，支持 Windows / macOS / Linux，安装包仅几 MB。手机扫码即可远程使用电脑上的 dsh，与 CLI 共享会话和配置。",

  "nav.download": "下载",
  "nav.connect": "手机连接",
  "nav.docs": "文档",
  "nav.github": "GitHub",
  "nav.menu": "打开菜单",
  "nav.lang": "切换语言",

  // ── Hero ──
  // {version} 由构建期同步的测试版号填入（见 sync-release.mjs）
  "hero.preview": "{version} 测试版已发布 · 抢先体验",
  "hero.released": "v{version} 已发布 · 查看更新内容",
  "hero.title1": "把",
  "hero.titleCode": "dsh web",
  "hero.title2": "装进桌面",
  "hero.sub":
    "启动时自动在后台拉起本地 dsh web 并嵌入原生窗口。无需开终端、无需管理端口，会话、凭证与配置与 CLI 完全共享。",
  "hero.cta": "免费下载",
  "hero.cta2": "在 GitHub 上查看",
  "hero.alsoOfficialPrompt": "也在寻找官方版本？",
  "hero.alsoOfficialLink": "体验 DeepSeek Harness 官方桌面端",
  "hero.version": "最新版本",
  "hero.stat.downloads": "累计下载",
  "hero.stat.visitors": "访问人数",
  "hero.stat.size": "最小安装包",

  // ── 特性 ──
  "feat.heading": "为什么用桌面版",
  "feat.sub": "还是同一个 dsh，只是不用再开终端、记端口，还多了全局快捷键与工作区集成。",

  "feat.1.title": "安装包只有几 MB",
  // {win} / {mac} / {deb} 由 releases.ts 的 SIZE_VARS 在构建期填入真实体积，
  // 和首屏统计卡同源，发版不用再手改。FAQ 标题里的「2.7 MB 起」仍是手填的。
  "feat.1.body":
    "Tauri v2 + 系统 WebView，不打包浏览器内核。安装包 Windows 仅 {win}，macOS {mac}，Debian {deb}。",
  "feat.2.title": "快速提问与全局快捷键",
  "feat.2.body":
    "快捷键（默认 Ctrl+Alt+Space，macOS 为 Ctrl+Option+Q）随时呼出极简提问框，无需开窗口即可派发任务、选工作区与会话；三槽位全局快捷键支持窗口显隐与剪贴板秒填。",
  "feat.3.title": "文件管理器与协议直达",
  "feat.3.body":
    "资源管理器、访达或 Linux 文件管理器中右键「用 dsh 打开」文件夹直达工作区；支持 dsh-desktop://open?path= 协议唤起（Linux 需 .deb 安装），Linux 终端也可直接 dsh-desktop <路径>。",
  "feat.4.title": "托盘会话直达与防休眠",
  "feat.4.body":
    "托盘菜单置顶列出等待确认和运行中的会话一键切换；图标角标感知状态；任务运行期间自动阻止系统睡眠，避免长时间任务被休眠中断。",
  "feat.5.title": "一切皆插件，支持本地开发",
  "feat.5.body":
    "桌面端不改 dsh 一行源码。内置插件面板（预设含 DSH Market），支持文件对话框挑选本地文件夹（link 指向原目录）或 .tgz 安装，带更新提醒与安全模式。",
  "feat.6.title": "开箱即用，与终端共享数据",
  "feat.6.body":
    "自动检测 Node 并按需一键配置、动态端口不冲突；会话、凭证与 dsh 配置存放在 $DSH_HOME（默认 ~/.dsh），与命令行完全共享，退出回收全部子进程。",

  // ── 截图 ──
  "shot.heading": "界面预览",
  "shot.sub": "原生窗口里的完整 dsh web 体验。",
  "shot.alt": "dsh desktop 应用界面预览",

  // ── 手机连接 ──
  "phone.badge": "测试版",
  "phone.badgeNew": "新功能",
  "phone.heading": "离开电脑，也能接着用",
  "phone.sub":
    "扫一下桌面端卡片上的二维码，手机就进入同一个 dsh 会话。新设备首次接入要电脑上点头，配对活过桌面重启。",
  "phone.lan": "局域网",
  "phone.lanBody": "同一个 Wi-Fi 下直连，最快。",
  "phone.ts": "Tailscale",
  "phone.tsBody": "在外面也能进，WireGuard 加密。",
  "phone.cf": "Cloudflare 隧道",
  "phone.cfBody":
    "任何网络可达，三条里唯一带 TLS；需自有域名，不会在启动时自动拉起，空闲 30 分钟自动关闭。",
  "phone.cta": "打开连接门户",
  "phone.docs": "使用说明",

  // ── 下载 ──
  "dl.heading": "下载 dsh desktop",
  "dl.sub":
    "选择你的系统。国内用户建议使用加速源，速度通常远快于 GitHub 直连。",
  "dl.detected": "检测到你的系统",
  "dl.recommendedForYou": "为你推荐",
  "dl.otherPlatforms": "其他平台",
  "dl.source": "下载源",
  "dl.sourceHint": "换一个源",
  "dl.autoPicking": "正在为你测速，挑选最快的下载源…",
  "dl.autoPicked": "已自动选择最快的源：{name}（{ms} ms）",
  "dl.autoNone": "所有源探测都超时了，暂时用默认源，你可以手动换一个试试",
  "dl.switchedTo": "已切换到 {name}",
  "dl.reAuto": "重新自动选择",
  "dl.reAutoTitle": "重新测速并自动切换到当前最快的下载源",
  "dl.latencyMs": "{ms} ms",
  "dl.latencyTesting": "测速中…",
  "dl.latencyTimeout": "超时",
  "dl.latencyFail": "不可用",
  "dl.copy": "复制链接",
  "dl.copied": "已复制",
  "dl.copyFail": "复制失败，请手动复制",
  "dl.button": "下载",
  "dl.size": "体积",
  // 与 formatCount 拼成「364 次 GitHub 下载」——
  // 口径写死在文案里：这是 GitHub 侧计数，不是安装量
  "dl.downloads": "次下载（全部版本）",
  "dl.downloadsCadence": "每 24 小时更新",
  "dl.downloadsNote":
    "所有正式版本、所有下载源的累计估算，已去重。每 24 小时汇总一次。其中 GitHub 侧",
  "dl.checksum": "校验与签名文件",
  "dl.allAssets": "查看全部安装包与更新日志",
  "dl.groupPrompt": "遇到安装或使用问题？欢迎加入用户交流群探讨",
  "dl.installHelp": "安装指引",
  "dl.vsOfficial": "和官方桌面端的区别",
  "dl.official.title": "你也可以体验 DeepSeek Harness 官方桌面端",
  "dl.official.desc":
    "DeepSeek 已推出官方桌面端（目前是预览版）。如需原厂桌面体验，欢迎前往官网下载。",
  "dl.official.cta": "前往官方下载",

  // 与 formatCount 拼成「本站总共访问人数 3,289」。
  // 口径是**人数**：按浏览器里的一个随机标识去重，
  // 同一个人来多少次都只算一个，所以这个数远小于常见的「浏览量」。
  "visitors.label": "本站总共访问人数",
  // 中文把标签放数字前面（「本站总共访问人数 3,289」），
  // 英文相反（「3,289 visitors so far」）—— 硬套同一个语序总有一边别扭
  "visitors.order": "label-first",
  "visitors.note":
    "按访客去重，同一个人多次访问只算一次。仅在你的浏览器中存一个随机标识，不记录 IP、不记录 UA，清除站点数据即重置。",
  "dl.mirrorTip":
    "加速源由第三方社区提供，仅代理 GitHub 流量，本站不托管安装包。若某个源失效，请换一个再试。",

  "os.windows": "Windows",
  "os.macos": "macOS",
  "os.linux": "Linux",

  "status.verified": "已验证",
  "status.untested": "暂未验证，欢迎反馈",
  "status.partial": "Debian 系已验证",

  "dl.win.exe": "Windows 安装包",
  "dl.win.exe.tab": ".exe",
  "dl.win.exe.note": ".exe · 需 WebView2，缺失时自动引导安装（已验证）",
  "dl.mac.dmg": "macOS 磁盘映像",
  "dl.mac.dmg.tab": ".dmg",
  "dl.mac.dmg.note": ".dmg · 通用二进制，支持 Apple Silicon 与 Intel",
  "dl.linux.appimage": "Linux AppImage",
  "dl.linux.appimage.tab": "AppImage",
  "dl.linux.appimage.note": ".AppImage · 推荐，内置 WebKit，支持完整自动更新",
  "dl.linux.deb": "Linux Deb 包",
  "dl.linux.deb.tab": ".deb",
  "dl.linux.deb.note": ".deb · 轻量 {deb}，适用于 Debian / Ubuntu",
  "dl.pickFormat": "选择安装包格式",

  "mirror.ghproxy": "社区加速 · 国内推荐",
  "mirror.ghfast": "社区加速 · 备用",
  "mirror.ghproxycom": "社区加速 · 备用",
  "mirror.ghproxyorg": "社区加速 · 备用（gh-proxy 新域名）",
  "mirror.llkk": "社区加速 · 备用",
  "mirror.direct": "官方直连 · 国内可能较慢",

  // ── 插件 ──
  "plug.heading": "一切皆插件，不用碰命令行",
  "plug.sub":
    "桌面端不改 dsh 一行源码。内置可视化管理面板，预设里就有 DSH Market，装上后在 dsh 里逛插件市场。",
  "plug.market.badge": "推荐生态",
  "plug.market.title": "DSH Market 插件市场",
  "plug.market.desc":
    "dsh 里的可视化插件市场，浏览、搜索并一键安装社区精选插件（dshmarket.com）。",
  "plug.market.cta": "访问 DSH Market",
  "plug.1.title": "可视化管理与本地开发",
  "plug.1.body":
    "从预设列表一键安装（DSH Market 本身就在预设里），也支持用系统文件对话框挑选本地文件夹（link 指向原目录，重启 dsh 即生效）或 .tgz 压缩包，方便自己开发与调试插件。",
  "plug.2.title": "安全模式与更新提醒",
  "plug.2.body":
    "插件若崩溃，加载页提供「不加载插件启动」安全排查；检测到已装插件有新版时，标题栏菜单按钮和菜单里的「插件…」一项会显示小红点。",
  "plug.3.title": "带 dsh 环境的终端",
  "plug.3.body":
    "菜单 → 打开终端，会打开你的终端程序，PATH 里已经排好应用自己的 Node 与 dsh，方便调试；不改动 shell 配置与全局 PATH。",

  // ── CTA / 页脚 ──
  "cta.heading": "现在开始",
  "cta.sub": "下载安装包，双击打开，剩下的它自己搞定。",
  "cta.button": "下载最新版",
  "cta.alsoOfficialPrompt": "寻找官方版本？",
  "cta.alsoOfficialLink": "体验 DeepSeek Harness 官方桌面端",

  // ── 文档 ──
  "docs.title": "文档",
  // 只给 <title> 和 og:title 用：搜索结果里要带全产品名和平台，h1/侧栏放不下这么长
  "docs.headTitle":
    "dsh desktop 使用文档：安装、手机远程连接、快捷键与插件（Windows / macOS / Linux）",
  "docs.desc":
    "dsh desktop 使用文档汇总：Windows / macOS / Linux 三平台的安装步骤、手机扫码远程连接电脑、全局快捷键与工作区、插件安装与安全模式、常见问题，以及和 DeepSeek Harness 官方桌面端的区别。",
  "docs.copy": "复制",
  "docs.copied": "已复制",
  "docs.copyFail": "复制失败",
  "docs.prev": "上一篇",
  "docs.next": "下一篇",
  "docs.updated": "最后更新于 {date}",

  // ── 连接门户 /go/ ──
  // 这一页不是给访客看的，是给已经装了 app 的人用的，所以文案一律假定
  // 读者面前就有一台开着 dsh desktop 的电脑，不再从头解释这个产品是什么。
  "go.title": "dsh desktop 手机连接门户：扫码轻松连接 Windows、macOS 与 Linux 电脑",
  "go.desc":
    "扫描 dsh desktop 电脑上的「手机连接」二维码，用手机浏览器进入 DeepSeek Harness 桌面端会话，无需安装额外应用。支持局域网、Tailscale 与 Cloudflare 隧道连接，浏览器保存的机器清单让下次打开页面即可进入，无需重复扫码；换手机或清理站点数据后才需重新添加。",

  "go.heading": "连接我的电脑",
  "go.sub": "扫一下电脑上「手机连接」卡片里的二维码。之后每次从这一页点进去就行，不用再扫。",

  "go.soon.title": "目前在测试版中",
  "go.soon.body":
    "手机连接随桌面端测试版提供，正式版暂未包含。这一页可以先添加到主屏幕，等正式版发布后直接用。",

  "go.empty.title": "还没有添加任何电脑",
  "go.empty.body":
    "在电脑上打开 dsh desktop，点标题栏的「手机连接」，然后扫一下卡片上的二维码。",

  "go.scan": "扫描二维码",
  "go.type": "手动输入地址",
  "go.add": "添加一台电脑",

  "go.scan.hint": "把电脑上的二维码放进框里",
  "go.scan.cancel": "取消",
  "go.scan.failed": "打不开相机",
  "go.scan.failedHint":
    "可能是没给授权，也可能这台设备没有可用的摄像头。关掉这里改用「手动输入地址」—— 卡片上的地址和二维码是同一个。",

  "go.type.title": "手动输入地址",
  "go.type.label": "电脑卡片上显示的地址",
  "go.type.submit": "下一步",
  "go.type.cancel": "取消",

  "go.confirm.title": "确认这个地址",
  "go.confirm.warn":
    "下一步会离开本站，跳到下面这台主机。请确认它确实是你自己的电脑 —— 二维码是谁都能印的。",
  "go.confirm.name": "给这台电脑起个名字",
  "go.confirm.defaultName": "我的电脑",
  "go.confirm.into": "归到哪台电脑",
  "go.confirm.intoNew": "新建一台",
  "go.confirm.go": "连接",
  "go.confirm.cancel": "返回",
  "go.confirm.waiting": "正在等电脑上点同意",
  "go.confirm.waitBody":
    "电脑上会弹出一个窗口，问要不要放这台手机进来。去点同意，这一页会自己跳过去。别再点一次「连接」——二维码只能用一次，再点会让手机收到一句「已经失效」，而电脑上那个窗口还开着。",

  "go.kind.lan": "局域网",
  "go.kind.lanHint": "手机和电脑在同一个 Wi-Fi 下",
  "go.kind.tailscale": "Tailscale",
  "go.kind.tailscaleHint": "两边登录了同一个 tailnet",
  "go.kind.public": "公网",
  "go.kind.publicHint": "任何网络下都能进",
  "go.kind.unknown": "未知",
  "go.kind.unknownHint": "判断不出这是哪条通道",

  "go.err.empty": "还没有填地址。",
  "go.err.shape": "这看起来不是一个地址。",
  "go.err.scheme": "只接受 http:// 和 https:// 开头的地址。",
  "go.err.userinfo": "地址里带了用户名或密码。那是把人骗过去的经典写法，这里一律不收。",
  "go.err.path": "地址后面还跟着路径或锚点。卡片上那个地址到端口为止。",
  "go.err.query": "地址后面跟着不认识的参数。配对链接只应该带一个 pair_token。",
  "go.err.loopback":
    "这是电脑自己的地址（127.0.0.1 / localhost），在手机上只会指向手机自己。卡片上那条 localhost 是给 Cloudflare 控制台填的，不是给手机用的。",

  "go.remove": "删除这台",
  "go.remove.title": "删除「{name}」？",
  "go.remove.body":
    "这台电脑会从这一页的清单里消失。电脑上已经配对的设备不受影响，重新扫一次就能加回来。",
  "go.remove.ok": "删除",
  "go.remove.cancel": "返回",
  "go.removeChannel": "删除这个地址",

  "go.notes": "使用前，几件要知道的事",
  "go.install.heading": "把这一页添加到主屏幕",
  "go.install.body":
    "这一页的地址永远不变，所以从主屏幕点进来永远打得开 —— 哪怕电脑关着、换了 IP、或者切了通道。直接把二维码里那个地址加到主屏幕做不到这一点：地址一变，图标点开就是一片白。",
  "go.install.ios": "iOS：Safari 分享菜单 → 添加到主屏幕。",
  "go.install.android": "Android：Chrome 菜单 → 添加到主屏幕。",

  "foot.disclaimerTitle": "非官方声明",
  "foot.disclaimer":
    "本项目为基于 DeepSeek Harness 开发的第三方桌面客户端，与 DeepSeek 官方无隶属或合作关系。",
  "foot.product": "产品",
  "foot.resources": "资源",
  "foot.about": "关于",
  "foot.repo": "源码仓库",
  "foot.releases": "版本发布",
  "foot.issues": "反馈问题",
  "foot.upstream": "DeepSeek Harness",
  "foot.officialDesktop": "官方桌面端",
  "foot.market": "DSH Market 插件市场",
  "foot.license": "{license} 许可证",
  "foot.readme": "GitHub README",
  "foot.rights": "基于 {license} 许可证开源",
  "foot.group": "QQ 交流群",
  "foot.groupCopied": "已复制群号",
  "foot.clickCopy": "点击复制群号",
};

const en: Dict = {
  "site.title":
    "dsh desktop — DeepSeek Harness desktop client with phone access",
  "site.desc":
    "Open-source, unofficial DeepSeek Harness (dsh) desktop app for Windows, macOS and Linux. Few-MB installer; scan a QR code to use your computer's dsh from your phone.",

  "nav.download": "Download",
  "nav.connect": "Phone connection",
  "nav.docs": "Docs",
  "nav.github": "GitHub",
  "nav.menu": "Open menu",
  "nav.lang": "Switch language",

  "hero.title1": "Put",
  "hero.titleCode": "dsh web",
  "hero.title2": "on your desktop",
  "hero.sub":
    "Launches the local dsh web service in the background on startup and embeds it in a native desktop window. No terminal, no port management — sessions and config are shared with the CLI.",
  "hero.cta": "Download free",
  "hero.cta2": "View on GitHub",
  "hero.alsoOfficialPrompt": "Looking for the official app?",
  "hero.alsoOfficialLink": "Try DeepSeek Harness Official Desktop",
  "hero.version": "Latest version",
  "hero.preview": "{version} pre-release is out · Try it early",
  "hero.released": "v{version} is out · What’s new",
  "hero.stat.downloads": "Downloads",
  "hero.stat.visitors": "Visitors",
  "hero.stat.size": "Smallest installer",

  "feat.heading": "Why dsh desktop",
  "feat.sub":
    "The same dsh, without opening a terminal or keeping track of ports, plus global shortcuts and workspace integration.",

  "feat.1.title": "A few-MB installer",
  "feat.1.body":
    "Tauri v2 on the system WebView with no bundled browser engine. Installers are {win} on Windows, {mac} on macOS, and {deb} on Debian.",
  "feat.2.title": "Quick Ask & global shortcuts",
  "feat.2.body":
    "Hit a shortcut (default Ctrl+Alt+Space, macOS Ctrl+Option+Q) anytime to summon a minimalist prompt box to dispatch tasks, pick workspaces, and switch models. Three global slots include show/hide and instant paste.",
  "feat.3.title": "Open folders from anywhere",
  "feat.3.body":
    "Right-click any folder in Windows Explorer, macOS Finder, or Linux file managers to open it in dsh; open web links via the dsh-desktop://open?path= protocol (Linux needs the .deb), or run dsh-desktop <path> on Linux.",
  "feat.4.title": "Tray sessions & keep-awake",
  "feat.4.body":
    "Tray menu lists running and waiting sessions for instant switching; icon badges reflect state; keeps the machine awake while tasks execute to prevent long runs from sleeping.",
  "feat.5.title": "Everything is a plugin & local dev",
  "feat.5.body":
    "dsh source is never modified. Built-in panel with DSH Market among the presets, plus a system file picker for local folders (link mode) or .tgz archives, with update notices and Safe Mode.",
  "feat.6.title": "Zero setup, shared CLI data",
  "feat.6.body":
    "Detects Node and dsh on demand with no admin rights. Sessions, credentials and dsh settings live in $DSH_HOME (default ~/.dsh), shared with the terminal CLI.",

  "shot.heading": "A look inside",
  "shot.sub": "The full dsh web experience in a native window.",
  "shot.alt": "Preview of the dsh desktop application interface",

  "phone.badge": "Pre-release",
  "phone.badgeNew": "New",
  "phone.heading": "Step away, keep going",
  "phone.sub":
    "Scan the QR code on the desktop card and your phone joins the same dsh session. Every new device needs a yes on the computer, and pairing survives desktop restarts.",
  "phone.lan": "Local network",
  "phone.lanBody": "Direct on the same Wi-Fi — the fastest.",
  "phone.ts": "Tailscale",
  "phone.tsBody": "Reach it while out, encrypted by WireGuard.",
  "phone.cf": "Cloudflare tunnel",
  "phone.cfBody":
    "Any network, the only one of the three with TLS; needs your own domain, never auto-starts, and closes after 30 idle minutes.",
  "phone.cta": "Open the portal",
  "phone.docs": "How it works",

  "dl.heading": "Download dsh desktop",
  "dl.sub":
    "Pick your platform. Users in mainland China should prefer a mirror — it is usually much faster than GitHub.",
  "dl.detected": "Detected platform",
  "dl.recommendedForYou": "Recommended for you",
  "dl.otherPlatforms": "Other platforms",
  "dl.source": "Source",
  "dl.sourceHint": "Change source",
  "dl.autoPicking": "Testing mirrors to find the fastest one for you…",
  "dl.autoPicked": "Auto-selected the fastest source: {name} ({ms} ms)",
  "dl.autoNone":
    "All sources timed out — staying on the default for now, feel free to switch manually",
  "dl.switchedTo": "Switched to {name}",
  "dl.reAuto": "Auto-pick again",
  "dl.reAutoTitle":
    "Re-test all sources and switch to whichever is fastest right now",
  "dl.latencyMs": "{ms} ms",
  "dl.latencyTesting": "testing…",
  "dl.latencyTimeout": "timed out",
  "dl.latencyFail": "unavailable",
  "dl.copy": "Copy link",
  "dl.copied": "Copied",
  "dl.copyFail": "Copy failed — please copy manually",
  "dl.button": "Download",
  "dl.size": "Size",
  "dl.downloads": "downloads (all versions)",
  "dl.downloadsCadence": "updated every 24h",
  "dl.downloadsNote":
    "De-duplicated estimate across every release and every download source, aggregated every 24 hours. On GitHub:",
  "dl.checksum": "Signatures & checksums",
  "dl.allAssets": "All installers and release notes",
  "dl.groupPrompt": "Need help with setup or usage? Join our user community group",
  "dl.installHelp": "Installation guide",
  "dl.vsOfficial": "vs the official app",
  "dl.official.title": "Also try the official DeepSeek Harness desktop app",
  "dl.official.desc":
    "DeepSeek has released its official desktop app (currently in preview). If you prefer the official edition, you can download it from the official website.",
  "dl.official.cta": "Get Official Desktop",

  "visitors.label": "visitors so far",
  "visitors.order": "count-first",
  "visitors.note":
    "Unique visitors — coming back later does not count again. A random id is kept in your browser only; no IP, no user agent. Clearing site data resets it.",
  "dl.mirrorTip":
    "Mirrors are community-run reverse proxies for GitHub traffic. This site does not host any installer. If one mirror fails, try another.",

  "os.windows": "Windows",
  "os.macos": "macOS",
  "os.linux": "Linux",

  "status.verified": "Verified",
  "status.untested": "Not yet verified — feedback welcome",
  "status.partial": "Verified on Debian-based",

  "dl.win.exe": "Windows installer",
  "dl.win.exe.tab": ".exe",
  "dl.win.exe.note":
    ".exe · Requires WebView2 (auto-bootstrapped if missing, verified)",
  "dl.mac.dmg": "macOS disk image",
  "dl.mac.dmg.tab": ".dmg",
  "dl.mac.dmg.note": ".dmg · Universal binary for Apple Silicon and Intel",
  "dl.linux.appimage": "Linux AppImage",
  "dl.linux.appimage.tab": "AppImage",
  "dl.linux.appimage.note":
    ".AppImage · Recommended, bundled WebKit, full auto-update support",
  "dl.linux.deb": "Linux Deb package",
  "dl.linux.deb.tab": ".deb",
  "dl.linux.deb.note": ".deb · Lightweight {deb}, for Debian / Ubuntu",
  "dl.pickFormat": "Choose installer format",

  "mirror.ghproxy": "Community mirror · fastest in China",
  "mirror.ghfast": "Community mirror · alternate",
  "mirror.ghproxycom": "Community mirror · alternate",
  "mirror.ghproxyorg": "Community mirror · alternate (new gh-proxy domain)",
  "mirror.llkk": "Community mirror · alternate",
  "mirror.direct": "Official direct · may be slow in China",

  "plug.heading": "Plugins, without the command line",
  "plug.sub":
    "Not a single line of dsh code modified. Built-in visual panel, with DSH Market among the presets — install it and browse the marketplace inside dsh.",
  "plug.market.badge": "Recommended",
  "plug.market.title": "DSH Market Marketplace",
  "plug.market.desc":
    "The visual plugin marketplace inside dsh — browse, search, and install community plugins in one click (dshmarket.com).",
  "plug.market.cta": "Visit DSH Market",
  "plug.1.title": "Visual management & local dev",
  "plug.1.body":
    "Install from curated presets (DSH Market is one of them), or use the native folder / .tgz file picker to install local plugins (link mode points at your folder and takes effect after a dsh restart).",
  "plug.2.title": "Safe Mode & update notices",
  "plug.2.body":
    "If a crashing plugin blocks startup, Start without plugins temporarily unmounts user plugins; when updates are available, a red dot appears on the titlebar menu button and the Plugins row.",
  "plug.3.title": "Terminal with dsh on PATH",
  "plug.3.body":
    "Menu → Open Terminal opens your terminal app with the app's own Node and dsh first on PATH — handy for debugging, and it leaves your shell config and global PATH alone.",

  "cta.heading": "Get started",
  "cta.sub": "Download the installer, double-click, and it handles the rest.",
  "cta.button": "Download latest",
  "cta.alsoOfficialPrompt": "Looking for the official release?",
  "cta.alsoOfficialLink": "Try DeepSeek Harness Official Desktop",

  "docs.title": "Docs",
  // Only for <title> and og:title: keep it descriptive while staying near the
  // 50–60 characters typically displayed in search results.
  "docs.headTitle": "dsh desktop Docs: Windows, macOS & Linux Setup Guide",
  "docs.desc":
    "dsh desktop docs for Windows, macOS and Linux: installation, phone access, Quick Ask shortcuts, workspaces, plugin management, Safe Mode, FAQ and comparisons.",
  "docs.copy": "Copy",
  "docs.copied": "Copied",
  "docs.copyFail": "Failed",
  "docs.prev": "Previous",
  "docs.next": "Next",
  "docs.updated": "Last updated {date}",

  "go.title": "dsh desktop Phone Portal: Scan to Connect from Your Phone",
  "go.desc":
    "Scan the dsh desktop QR code to connect your phone to the dsh session on your computer over LAN, Tailscale or Cloudflare. Your machines stay in this browser.",

  "go.heading": "Connect to my computer",
  "go.sub":
    "Scan the QR code on the “Phone connection” card on your computer. After that, just open this page and tap — no more scanning.",

  "go.soon.title": "In pre-release for now",
  "go.soon.body":
    "Phone connection ships in the desktop pre-release builds and is not in the stable release yet. You can add this page to your home screen now and use it once the stable release lands.",

  "go.empty.title": "No computers added yet",
  "go.empty.body":
    "Open dsh desktop on your computer, click “Phone connection” in the title bar, and scan the QR code on the card.",

  "go.scan": "Scan QR code",
  "go.type": "Enter address",
  "go.add": "Add a computer",

  "go.scan.hint": "Line the QR code up inside the frame",
  "go.scan.cancel": "Cancel",
  "go.scan.failed": "Cannot open the camera",
  "go.scan.failedHint":
    "Permission may have been denied, or this device has no usable camera. Close this and use “Enter address” instead — the card shows the same address the QR code carries.",

  "go.type.title": "Enter address",
  "go.type.label": "The address shown on the card",
  "go.type.submit": "Next",
  "go.type.cancel": "Cancel",

  "go.confirm.title": "Check this address",
  "go.confirm.warn":
    "The next tap leaves this site for the host below. Make sure it really is your own computer — anyone can print a QR code.",
  "go.confirm.name": "Name this computer",
  "go.confirm.defaultName": "My computer",
  "go.confirm.into": "Add to",
  "go.confirm.intoNew": "A new computer",
  "go.confirm.go": "Connect",
  "go.confirm.cancel": "Back",
  "go.confirm.waiting": "Waiting for the computer to say yes",
  "go.confirm.waitBody":
    "A window has opened on the computer asking whether to let this phone in. Say yes there and this page goes through on its own. Do not press Connect again — the QR code works once, and a second press gets this phone a “no longer valid” while that window is still open on the computer.",

  "go.kind.lan": "Local network",
  "go.kind.lanHint": "Phone and computer on the same Wi-Fi",
  "go.kind.tailscale": "Tailscale",
  "go.kind.tailscaleHint": "Both signed in to the same tailnet",
  "go.kind.public": "Public",
  "go.kind.publicHint": "Reachable from any network",
  "go.kind.unknown": "Unknown",
  "go.kind.unknownHint": "Cannot tell which channel this is",

  "go.err.empty": "No address yet.",
  "go.err.shape": "That does not look like an address.",
  "go.err.scheme": "Only http:// and https:// addresses are accepted.",
  "go.err.userinfo":
    "The address carries a username or password. That is a classic way to disguise where a link goes, so it is refused here.",
  "go.err.path": "The address has a path or anchor after it. The one on the card ends at the port.",
  "go.err.query":
    "The address carries a parameter we do not recognise. A pairing link should only ever have pair_token.",
  "go.err.loopback":
    "That is the computer’s own address (127.0.0.1 / localhost) — on a phone it points at the phone. The localhost line on the card is for the Cloudflare dashboard, not for your phone.",

  "go.remove": "Remove",
  "go.remove.title": "Remove “{name}”?",
  "go.remove.body":
    "This computer disappears from the list on this page. Devices already paired on the computer are unaffected — scan again to add it back.",
  "go.remove.ok": "Remove",
  "go.remove.cancel": "Cancel",
  "go.removeChannel": "Remove this address",

  "go.notes": "A few things worth knowing first",
  "go.install.heading": "Add this page to your home screen",
  "go.install.body":
    "This page’s address never changes, so the icon always opens — even when the computer is off, its IP changed, or you switched channels. Putting the QR code’s address on the home screen cannot do that: the moment it changes, the icon opens onto a blank page.",
  "go.install.ios": "iOS: Safari share menu → Add to Home Screen.",
  "go.install.android": "Android: Chrome menu → Add to Home screen.",

  "foot.disclaimerTitle": "Unofficial project",
  "foot.disclaimer":
    "A third-party desktop client built on DeepSeek Harness, with no affiliation with or endorsement from DeepSeek.",
  "foot.product": "Product",
  "foot.resources": "Resources",
  "foot.about": "About",
  "foot.repo": "Source code",
  "foot.releases": "Releases",
  "foot.issues": "Report an issue",
  "foot.upstream": "DeepSeek Harness",
  "foot.officialDesktop": "Official Desktop",
  "foot.market": "DSH Market",
  "foot.license": "{license} License",
  "foot.readme": "README",
  "foot.rights": "Open source under the {license} License",
  "foot.group": "QQ Group",
  "foot.groupCopied": "Copied",
  "foot.clickCopy": "Click to copy group number",
};

const DICTS: Record<Lang, Dict> = { zh, en };

class I18nStore {
  /** 由根 layout 依据路由参数写入；预渲染阶段就必须是对的值。 */
  lang = $state<Lang>("zh");

  /**
   * 取文案；缺失时回落到中文，再回落到 key 本身（方便发现漏翻）。
   *
   * `vars` 是可选的占位符替换表：文案里的 `{foo}` 会被 `vars.foo` 替换。
   * 只有少数几条文案（如自动选源提示里的源名/延迟）需要插值，
   * 所以不引入模板库，就地做字符串替换。
   */
  t = (key: string, vars?: Record<string, string | number>): string => {
    const raw = DICTS[this.lang][key] ?? zh[key] ?? key;
    if (!vars) return raw;
    return raw.replace(/\{(\w+)\}/g, (m, name) =>
      name in vars ? String(vars[name]) : m,
    );
  };
}

export const i18n = new I18nStore();

/** 路由参数 → 语言。`[[lang=lang]]` 只可能是 undefined（中文）或 'en'。 */
export function langFromParam(param: string | undefined): Lang {
  return param === "en" ? "en" : "zh";
}

/** 语言 → 该语言首页的路径。用于语言切换链接和 hreflang。 */
export function pathForLang(lang: Lang): string {
  return lang === "en" ? "/en/" : "/";
}

/** <html lang> 用的 BCP 47 标签。 */
export function htmlLang(lang: Lang): string {
  return lang === "en" ? "en" : "zh-CN";
}
