import { ArrowUpRight } from "lucide-react";

const toolGroups = [
  {
    title: "客户端官方仓库（桌面端 / 移动端）",
    items: [
      { name: "Clash Verge Rev", tag: "Win / macOS", desc: "主流 Mihomo 内核桌面端，支持规则分流与 TUN 模式。", url: "https://github.com/clash-verge-rev/clash-verge-rev/releases" },
      { name: "Mihomo Party", tag: "Win / macOS", desc: "开箱即用的开源 Mihomo 客户端。", url: "https://github.com/mihomo-party-org/mihomo-party/releases" },
      { name: "Shadowrocket", tag: "iOS / iPadOS", desc: "iOS 通用代理工具，需非国区 Apple ID 下载。", url: "https://apps.apple.com/us/app/shadowrocket/id932747118" },
      { name: "Clash Meta for Android", tag: "Android", desc: "安卓端开源 Mihomo 客户端。", url: "https://github.com/MetaCubeX/ClashMetaForAndroid/releases" }
    ]
  },
  {
    title: "网络测速与 DNS 检测",
    items: [
      { name: "Speedtest by Ookla", tag: "带宽测速", desc: "全球节点宽带上下行与延迟测试。", url: "https://www.speedtest.net/" },
      { name: "Fast.com", tag: "流媒体测速", desc: "Netflix 官方测速工具。", url: "https://fast.com/" },
      { name: "DNSLeakTest", tag: "DNS 检测", desc: "检测当前代理环境下的真实 DNS 出口归属。", url: "https://www.dnsleaktest.com/" },
      { name: "BrowserLeaks", tag: "IP / WebRTC", desc: "检测出口 IP 与 WebRTC 暴露风险。", url: "https://browserleaks.com/ip" }
    ]
  }
];

export function ToolsPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
          使用工具导航：客户端官方仓库、测速与 DNS 检测入口
        </h1>
        <p className="text-sm text-stone-600">
          本页仅聚合经核验的官方开源仓库与权威检测平台外链。详细配置步骤请查看{" "}
          <a href="/guides" className="underline underline-offset-4 hover:text-stone-900">
            避坑教程与报错速查
          </a>
          。
        </p>
      </section>

      <div className="space-y-8">
        {toolGroups.map((group) => (
          <section key={group.title} className="space-y-4">
            <h2 className="text-lg font-semibold text-stone-900">{group.title}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {group.items.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 transition-all duration-200 ease-out hover:border-zinc-400"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-stone-900">{item.name}</span>
                      <span className="rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5 text-xs text-stone-600">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-stone-600">{item.desc}</p>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-xs text-zinc-500 group-hover:text-stone-900">
                    <span>访问官方页面</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
