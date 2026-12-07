import type { ReactNode } from "react";
import { Globe, Layers, BookOpen, ShieldCheck, TableProperties, Wrench } from "lucide-react";

interface LayoutProps {
  currentPath: string;
  children: ReactNode;
}

const navItems = [
  { href: "/", label: "首页榜单", icon: Globe },
  { href: "/compare", label: "比价总表", icon: TableProperties },
  { href: "/tools", label: "工具导航", icon: Wrench },
  { href: "/guides", label: "中立教程", icon: BookOpen },
  { href: "/about", label: "核验说明", icon: ShieldCheck }
];

export function Layout({ currentPath, children }: LayoutProps) {
  const normalized = currentPath.replace(/\/+$/, "") || "/";

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <a
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-stone-900 transition-all duration-200 ease-out hover:text-stone-700"
          >
            <Layers className="h-4 w-4 text-stone-600" strokeWidth={1.25} />
            <span>梯子看看</span>
            <span className="rounded-full border border-zinc-500/15 bg-stone-500/10 px-2 py-0.5 text-xs text-stone-600">
              tizikanakan.click
            </span>
          </a>

          <nav aria-label="主导航" className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? normalized === "/"
                  : normalized.startsWith(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm transition-all duration-200 ease-out ${
                    isActive
                      ? "bg-rose-600 text-white border border-zinc-900"
                      : "text-stone-600 hover:bg-zinc-100 hover:text-stone-900 border border-transparent"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.25} />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {children}
      </main>

      <footer className="border-t border-stone-200 bg-stone-50 py-10 text-xs text-zinc-500">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <div className="text-sm font-medium text-zinc-800">梯子看看</div>
              <p className="leading-relaxed text-stone-600">
                2026 年 12 月核验更新。专注 15 家机场资费核验、不限时流量包对比与纯中立客户端配置教程，只写查得到的参数。
              </p>
            </div>

            <div className="space-y-2">
              <div className="font-medium text-zinc-800">热门机场评测</div>
              <ul className="space-y-1.5">
                <li><a href="/reviews/shenxingjiasu" className="hover:text-zinc-800">神行加速评测与优惠码</a></li>
                <li><a href="/reviews/dalaoyun" className="hover:text-zinc-800">大佬云评测与月付折扣</a></li>
                <li><a href="/reviews/shandianshu" className="hover:text-zinc-800">闪电鼠专线与套餐解析</a></li>
                <li><a href="/reviews/liulianyun" className="hover:text-zinc-800">榴莲云大流量与不限时包</a></li>
                <li><a href="/reviews/huanquti" className="hover:text-zinc-800">环球梯 39 元永久备用包</a></li>
                <li><a href="/reviews/guangsuyun" className="hover:text-zinc-800">光速云 147 永久 C 套餐</a></li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="font-medium text-zinc-800">客户端中立教程</div>
              <ul className="space-y-1.5">
                <li><a href="/guides/clash-verge-rev" className="hover:text-zinc-800">Clash Verge Rev 教程</a></li>
                <li><a href="/guides/mihomo-party" className="hover:text-zinc-800">Mihomo Party 覆写指南</a></li>
                <li><a href="/guides/shadowrocket" className="hover:text-zinc-800">Shadowrocket 外区下载</a></li>
                <li><a href="/guides/clash-meta-android" className="hover:text-zinc-800">安卓 Clash Meta 配置</a></li>
                <li><a href="/guides/sing-box" className="hover:text-zinc-800">Sing-box 通用内核指南</a></li>
                <li><a href="/guides#error-table" className="hover:text-zinc-800">10054 / 断网报错速查</a></li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="font-medium text-zinc-800">选型与工具导航</div>
              <ul className="space-y-1.5">
                <li><a href="/" className="hover:text-zinc-800">2026 机场推荐首页榜单</a></li>
                <li><a href="/compare" className="hover:text-zinc-800">15 家机场横向比价总表</a></li>
                <li><a href="/tools" className="hover:text-zinc-800">官方客户端与测速工具导航</a></li>
                <li><a href="/about" className="hover:text-zinc-800">资费核验方法论与免责声明</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-stone-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 梯子看看 (tizikanakan.click) · 资料核验日期 2026-12-07</p>
            <p>部分“去官网”外链含推广参数，实际购买价格与官网一致</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

