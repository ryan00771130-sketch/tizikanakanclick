export interface GuideSection {
  id: string;
  title: string;
  tag: string;
  paragraphs: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface NeutralGuide {
  slug: string;
  title: string;
  platform: string;
  summary: string;
  updatedAt: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
}

const commonDnsSection = (clientName: string): GuideSection => ({
  id: "dns-leak",
  title: "DNS 解析机制、Fake-IP 与防泄漏深度配置",
  tag: "DNS",
  paragraphs: [
    `在跨境代理环境中，DNS（域名系统）解析的准确性直接决定了网页打开速度与分流规则是否生效。很多用户在使用 ${clientName} 时遇到“测速几百兆但打开网页转圈”，本质上往往不是节点带宽不足，而是本地 DNS 被运营商劫持或污染，导致客户端把本应直连的国内域名发往了海外，或者把海外域名交给了本地宽带 DNS 解析。`,
    "目前主流内核普遍提供两种 DNS 工作模式：Redir-Host 与 Fake-IP。Redir-Host 模式下，客户端会先向真实 DNS 服务器发起查询并等待返回真实 IP，再根据 IP 归属地决定是否走代理；这种方式兼容性好，但每次新建连接都需要等待一次 DNS 往返，首包延迟略高。Fake-IP 模式则会由内核直接返回一个保留网段（如 198.18.0.0/16）的虚拟 IP 给本地应用，同时在后台异步完成域名匹配与节点转发，从而将本地 DNS 解析延迟降至接近零。",
    "为了彻底避免 DNS 泄漏（DNS Leak），建议在配置文件中将国内域名（如 geosite:cn）的解析器（nameserver）指向国内公共 DoH（DNS over HTTPS，例如阿里 DNS 223.5.5.5 或腾讯 DNS 119.29.29.29），而将非国内域名（fallback）交由海外加密 DoH（如 Cloudflare 1.1.1.1 或 Google 8.8.8.8）通过代理隧道解析。配置完成后，可通过工具导航中的 DNSLeakTest 进行验证，确保测试结果中不再出现本地宽带运营商的 DNS 服务器地址。"
  ],
  table: {
    headers: ["DNS 模式", "首包响应速度", "局域网/特殊软件兼容性", "推荐场景"],
    rows: [
      ["Fake-IP", "极快（本地直接返回虚拟 IP）", "部分依赖真实 IP 的游戏或内网工具需加白名单", "日常网页浏览、流媒体、AI 工具"],
      ["Redir-Host", "中等（需等待真实 DNS 返回）", "极佳，几乎不与任何本地软件冲突", "公司内网混合办公、网银与联机游戏"]
    ]
  }
});

const commonErrorSection = (): GuideSection => ({
  id: "troubleshooting",
  title: "高频报错速查与系统级排障流程",
  tag: "排障",
  paragraphs: [
    "当客户端显示已连接但浏览器依然无法访问目标网站时，应按照“系统时间 -> 代理接管方式 -> 订阅有效性 -> 本地冲突软件”的顺序逐一排查，避免盲目重装软件。",
    "第一，检查操作系统时间与网络时间是否同步。现代加密传输协议（如 TLS 1.3）对客户端与服务端的时间戳误差极其敏感，通常要求误差在 60 秒以内。如果电脑主板电池耗尽或双系统切换导致时间偏差，就会出现大量 10054 连接重置或握手超时报错。",
    "第二，排查浏览器扩展与多代理软件冲突。部分用户此前在 Chrome 或 Edge 中安装过旧版代理切换插件（如 SwitchyOmega），当同时开启客户端的「系统代理」时，浏览器插件会强行覆盖系统代理端口，导致流量被转发到无效端口。建议在使用客户端全局接管时，将浏览器扩展设为「直接连接」或「使用系统代理」。"
  ],
  table: {
    headers: ["报错现象", "核心成因", "标准解决步骤"],
    rows: [
      ["连上节点但网页打不开", "系统代理未开启、浏览器扩展冲突或 DNS 缓存未刷新", "关闭浏览器代理插件，重启系统代理或切换至 TUN 模式，执行 ipconfig /flushdns"],
      ["10054 / TLS 握手失败", "本地系统时间偏差超过 60 秒或节点端口被临时阻断", "开启系统自动同步时间，更新订阅列表并切换至其他地区节点"],
      ["订阅导入失败 / 超时", "本地网络屏蔽了订阅域名或复制时带入了多余空格", "检查链接首尾无空格，必要时在客户端开启「通过代理更新订阅」"]
    ]
  }
});

export const neutralGuides: NeutralGuide[] = [
  {
    slug: "clash-verge-rev",
    title: "Clash Verge Rev 完整配置指南：安装、TUN 模式与规则分流（Windows / macOS）",
    platform: "Windows / macOS / Linux",
    summary: "纯中立 Clash Verge Rev 桌面端深度教程，涵盖官方版本选择、订阅导入、系统代理与 TUN 虚拟网卡模式对比、DNS 防泄漏及高频报错排查。",
    updatedAt: "2026-12-07",
    sections: [
      {
        id: "overview",
        title: "核心原理与适用平台：为什么推荐 Clash Verge Rev",
        tag: "原理",
        paragraphs: [
          "Clash Verge Rev 是目前桌面端最主流的开源代理客户端之一，底层基于高性能的 Mihomo（原 Clash.Meta）内核构建，前端采用 Tauri 框架开发，内存占用远低于传统 Electron 客户端。它支持 Windows、macOS（含 Apple Silicon M 系列芯片）以及主流 Linux 发行版。",
          "与早期的简单端口转发工具不同，Clash Verge Rev 能够根据用户导入的订阅配置文件，在本地自动完成复杂的流量分流：访问国内常见网站与局域网地址时直接走本地宽带（DIRECT），不消耗任何海外节点流量；访问海外网站时则自动通过加密隧道转发至指定节点，兼顾速度与流量利用率。"
        ]
      },
      {
        id: "install",
        title: "安装前准备与官方版本下载核验",
        tag: "安装",
        paragraphs: [
          "请务必通过工具导航中收录的 GitHub 官方 Release 页面下载安装包，切勿从第三方聚合下载站或陌生网盘获取，以防被植入恶意程序。Windows 用户通常选择后缀为 x64-setup.exe 的安装版；macOS 用户需根据芯片类型选择 aarch64.dmg（M1/M2/M3/M4 芯片）或 x64.dmg（Intel 芯片）。",
          "Windows 系统首次安装时如果遇到 SmartScreen 提示“Windows 已保护你的电脑”，点击「更多信息」后选择「仍要运行」即可。macOS 用户若提示无法打开，可在「系统设置 -> 隐私与安全性」中点击「仍要打开」，或在终端执行一次 xattr -cr 解除隔离属性。"
        ]
      },
      {
        id: "setup-steps",
        title: "订阅导入、规则模式与 TUN 虚拟网卡配置",
        tag: "配置",
        paragraphs: [
          "第一步：在您已获取的合规服务商后台复制通用订阅链接。请注意，订阅链接等同于个人账号凭证，切勿发送至公开群聊或截图泄露。",
          "第二步：打开 Clash Verge Rev，点击左侧菜单栏的「订阅（Profiles）」，在顶部输入框粘贴订阅链接并点击「导入」。导入成功后，点击该配置卡片使其处于选中高亮状态，建议同时开启定时自动更新（如每 12 小时更新一次），确保节点列表始终与服务端同步。",
          "第三步：进入「代理（Proxies）」页面，在顶部将出站模式切换为「规则（Rule）」。切勿长期使用「全局（Global）」模式，否则国内视频与云盘同步流量也会走海外节点，既拖慢速度又浪费流量。点击策略组右侧的测速图标（闪电符号），选择延迟较低且稳定的节点。",
          "第四步：回到「设置（Settings）」页面，开启「系统代理（System Proxy）」即可让浏览器与大部分支持系统代理的桌面软件生效。如果您需要让终端命令行（Git、npm、curl）、Docker 或不支持系统代理的桌面应用也走分流，请开启「TUN 模式（虚拟网卡模式）」。注意 Windows 端首次开启 TUN 模式需要授予「服务模式（Service Mode）」管理员权限。"
        ],
        table: {
          headers: ["接管方式", "工作原理", "优点", "局限性"],
          rows: [
            ["系统代理（System Proxy）", "修改操作系统 HTTP/SOCKS5 代理端口", "无需管理员权限，切换迅速，资源占用极低", "终端命令行、部分游戏与 UWP 应用不读取系统代理"],
            ["TUN 模式（虚拟网卡）", "在系统内核层创建虚拟网卡接管全流量", "接管几乎所有 TCP/UDP 流量，适合开发者与全端分流", "需安装服务模式（管理员权限），部分内网 VPN 软件可能冲突"]
          ]
        }
      },
      commonDnsSection("Clash Verge Rev"),
      commonErrorSection()
    ],
    faqs: [
      { q: "Clash Verge Rev 开启 TUN 模式后无法开启怎么办？", a: "请进入设置页面检查「服务模式（Service Mode）」是否已安装并处于运行状态；Windows 用户需确保以管理员权限完成服务安装。" },
      { q: "为什么每次重启电脑后系统代理都自动关闭了？", a: "可在设置中开启「开机自启」与「静默启动」，并检查是否有第三方安全软件在开机时重置了系统代理注册表。" }
    ]
  },
  {
    slug: "mihomo-party",
    title: "Mihomo Party 深度配置指南：内核调优、覆写脚本与 DNS 防泄漏",
    platform: "Windows / macOS",
    summary: "纯中立 Mihomo Party 客户端教程，详解开箱即用的内核设置、全局覆写（Override）自定义规则、虚拟网卡与常见报错排查。",
    updatedAt: "2026-12-07",
    sections: [
      {
        id: "overview",
        title: "Mihomo Party 的定位与核心优势",
        tag: "原理",
        paragraphs: [
          "Mihomo Party 是一款专为 Mihomo 内核设计的现代开源桌面客户端，主打“开箱即用”与高度可定制的覆写（Override）能力。对于不希望每次更新订阅都被服务商默认规则覆盖的进阶用户来说，Mihomo Party 提供了非常直观的全局覆写面板。",
          "它同样支持 Windows 与 macOS 双平台，内置了完善的 GeoIP/GeoSite 数据库自动更新机制，能够有效降低因规则库陈旧导致的分流误判。"
        ]
      },
      {
        id: "setup-steps",
        title: "安装、订阅导入与全局覆写实战",
        tag: "配置",
        paragraphs: [
          "前往工具导航中的 Mihomo Party 官方 GitHub 发布页下载对应安装包。安装完成后，在「订阅管理」页面粘贴您的通用订阅链接并导入。",
          "在「内核设置」中，建议开启「自动更新 Geo 数据库」，并将日志等级保持在 info 即可，避免开启 debug 日志导致磁盘占用过高。日常使用请在「代理」页面保持「规则（Rule）」模式，并根据需要开启「系统代理」或「虚拟网卡（TUN）」。",
          "如果您需要将特定开发域名（如公司私有 Git 仓库）强制直连，可以在「覆写」功能中添加一条简单的 YAML 规则（DOMAIN-SUFFIX,internal.company,DIRECT），这样无论订阅如何更新，您的自定义规则都会自动生效。"
        ]
      },
      commonDnsSection("Mihomo Party"),
      commonErrorSection()
    ],
    faqs: [
      { q: "Mihomo Party 和 Clash Verge Rev 怎么选？", a: "两者底层均使用 Mihomo 内核，性能几乎一致；Clash Verge Rev 界面更紧凑轻量，Mihomo Party 在规则覆写与内核参数可视化上更直观。" }
    ]
  },
  {
    slug: "shadowrocket",
    title: "Shadowrocket（iOS / iPadOS）配置与外区 Apple ID 安全避坑指南",
    platform: "iOS / iPadOS",
    summary: "纯中立 iPhone/iPad 客户端教程，重点讲解外区 Apple ID 登录防锁机规范、订阅导入、全局路由模式选择与后台断开排查。",
    updatedAt: "2026-12-07",
    sections: [
      {
        id: "apple-id-safety",
        title: "外区 Apple ID 下载安全铁律（防锁机必读）",
        tag: "安全",
        paragraphs: [
          "由于地区应用商店政策限制，Shadowrocket 无法在国区 App Store 搜索下载，必须使用非国区（如美区、港区、日区）Apple ID。",
          "极其重要：如果您借用或购买了共享外区 Apple ID，绝对只能在「App Store」应用内右上角头像处退出并登录！严禁在手机系统的「设置 -> Apple ID（iCloud）」中登录陌生账号，否则一旦账号被原主人开启“查找我的 iPhone”锁定，您的设备将面临无法解锁的风险。",
          "下载完成 Shadowrocket 后，请立即在 App Store 切回您自己的国区账号，后续日常使用与更新订阅均不再需要外区账号。"
        ]
      },
      {
        id: "setup-steps",
        title: "订阅导入与全局路由模式设置",
        tag: "配置",
        paragraphs: [
          "打开 Shadowrocket，点击右上角的「+」号，类型选择「Subscribe（订阅）」，在 URL 栏粘贴您的通用订阅链接并保存，客户端会自动拉取节点列表。",
          "在首页找到「全局路由（Global Routing）」选项，强烈建议设置为「配置（Config）」。在此模式下，软件会自动调用内置分流规则，确保微信、支付宝、国内视频网站直连，海外网站走代理。",
          "在节点列表中点击「连通性测试」，选择延迟数值较低（且非超时）的节点，最后打开顶部的连接开关。首次开启时系统会弹出“添加 VPN 配置”提示，点击允许并输入锁屏密码即可。"
        ],
        table: {
          headers: ["全局路由选项", "分流行为", "适用场景"],
          rows: [
            ["配置（Config）", "按规则自动分流（国内直连、海外代理）", "99% 日常使用场景（强烈推荐）"],
            ["代理（Proxy）", "所有流量全部走代理节点", "仅在排查规则故障时临时使用"],
            ["直连（Direct）", "所有流量全部走本地网络", "临时暂停代理但保持开关开启"]
          ]
        }
      },
      commonDnsSection("Shadowrocket"),
      commonErrorSection()
    ],
    faqs: [
      { q: "为什么 iPhone 锁屏一段时间后 Shadowrocket 会自动断开？", a: "iOS 系统会在锁屏后回收后台网络连接以省电。可在 Shadowrocket 设置中开启「按需连接（On Demand）」，锁屏唤醒后会自动重连。" }
    ]
  },
  {
    slug: "clash-meta-android",
    title: "Clash Meta for Android 安卓端配置、分应用代理与后台保活指南",
    platform: "Android",
    summary: "纯中立安卓端 Clash Meta 客户端教程，包含订阅导入、访问控制（分应用代理）、省电策略白名单与常见连接异常排查。",
    updatedAt: "2026-12-07",
    sections: [
      {
        id: "setup-steps",
        title: "安装、导入订阅与启用分流",
        tag: "配置",
        paragraphs: [
          "从工具导航提供的官方 GitHub 仓库下载最新 APK 安装包（主流新手机选择 arm64-v8a 版本）。安装后打开应用，进入「配置」-> 点击右上角「+」-> 选择「从 URL 导入」，粘贴您的通用订阅链接并设置自动更新间隔。",
          "返回首页点击「已停止」卡片启动代理服务（首次需同意创建 VPN 连接），随后进入「代理」页面确认处于「Rule（规则模式）」，并测试节点延迟选择可用节点。"
        ]
      },
      {
        id: "per-app-proxy",
        title: "分应用代理（访问控制）与后台保活设置",
        tag: "进阶",
        paragraphs: [
          "安卓系统的优势在于支持精细化的「分应用代理」。在「设置 -> 网络 -> 访问控制模式」中，您可以选择「仅允许已选择的应用」（白名单）或「不允许已选择的应用」（黑名单）。建议将国内银行 App、网约车、外卖软件加入黑名单（绕过代理），既能提升打开速度，也能避免部分风控严格的银行 App 提示网络环境异常。",
          "为了防止国产安卓系统（MIUI/HyperOS、ColorOS、HarmonyOS 等）在后台杀掉代理进程，请务必在系统设置中将 Clash Meta for Android 的电池策略设为「无限制」，并在多任务视图中为其加上后台锁。"
        ]
      },
      commonDnsSection("Clash Meta for Android"),
      commonErrorSection()
    ],
    faqs: [
      { q: "安卓端开启代理后部分国内银行 App 提示网络异常怎么办？", a: "在「设置 -> 网络 -> 访问控制」中将对应银行 App 加入绕过列表，让其完全走本地移动网络即可。" }
    ]
  },
  {
    slug: "sing-box",
    title: "Sing-box 全平台通用内核深度指南：路由架构、Inbound/Outbound 与 DNS 分流",
    platform: "全平台通用内核",
    summary: "纯中立 Sing-box 技术教程，解析新一代通用代理平台的 JSON 配置结构、TUN 入站、Rule-Set 规则集与跨平台部署要点。",
    updatedAt: "2026-12-07",
    sections: [
      {
        id: "overview",
        title: "为什么开发者与极客转向 Sing-box",
        tag: "原理",
        paragraphs: [
          "Sing-box 是新一代高性能通用代理平台，使用 Go 语言编写，原生支持极其丰富的现代传输协议与精细化路由能力。相比传统单一内核，Sing-box 在内存控制、并发连接处理以及移动端（iOS/Android）的功耗表现上具有明显优势。",
          "Sing-box 采用标准化的 JSON 配置文件结构，核心由 log（日志）、dns（域名解析）、inbounds（入站接管）、outbounds（出站节点）与 route（路由分流）五大模块组成，逻辑清晰且易于通过脚本自动化生成。"
        ]
      },
      {
        id: "architecture",
        title: "核心模块配置要点与 Rule-Set 规则集",
        tag: "架构",
        paragraphs: [
          "在 inbounds 部分，桌面端与移动端通常配置 tun 入站（auto_route: true, stack: system 或 mixed），从而在系统底层无感接管全部应用流量，无需逐个软件配置代理端口。",
          "在 route 部分，新版 Sing-box 已全面采用高效的二进制 Rule-Set（.srs 格式）替代早期庞大的文本规则列表，不仅大幅缩短了启动加载时间，也显著降低了移动端设备的内存峰值占用。配合工具导航中的官方规则库，即可实现精准的国内外分流与广告拦截。"
        ]
      },
      commonDnsSection("Sing-box"),
      commonErrorSection()
    ],
    faqs: [
      { q: "Sing-box 配置文件报错如何快速定位？", a: "可使用命令行执行 sing-box check -c config.json 进行静态语法与字段校验，终端会直接输出具体出错的行号与字段名。" }
    ]
  }
];
