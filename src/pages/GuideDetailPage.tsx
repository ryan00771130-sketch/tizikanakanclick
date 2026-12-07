import { ChevronDown } from "lucide-react";
import { neutralGuides } from "../data/guides";

export function GuideDetailPage({ slug }: { slug: string }) {
  const guide = neutralGuides.find((g) => g.slug === slug);

  if (!guide) {
    return (
      <div className="py-12 space-y-4">
        <h1 className="font-serif text-2xl font-semibold text-stone-900">未找到该教程</h1>
        <p className="text-sm text-stone-600">
          请返回 <a href="/guides" className="underline text-zinc-800">中立教程聚合页</a>。
        </p>
      </div>
    );
  }

  const others = neutralGuides.filter((g) => g.slug !== guide.slug);

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-8">
      <article className="space-y-10 min-w-0">
        <section className="space-y-4">
          <div className="text-xs text-zinc-500">
            <a href="/" className="hover:text-stone-700">首页</a> /{" "}
            <a href="/guides" className="hover:text-stone-700">中立教程</a> /{" "}
            <span className="text-stone-700">{guide.platform}</span>
          </div>

          <h1 className="font-serif text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            {guide.title}
          </h1>

          <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
            {guide.summary}
          </p>

          <div className="rounded-xl border border-stone-200 bg-white p-4 text-xs text-stone-600">
            本文为纯中立通用技术文档（更新于 {guide.updatedAt}），不含任何商业服务推荐或优惠码。官方客户端下载请前往{" "}
            <a href="/tools" className="underline text-zinc-800">工具导航</a>。
          </div>
        </section>

        {guide.sections.map((sec) => (
          <section key={sec.id} aria-labelledby={sec.id} className="space-y-4 scroll-mt-20">
            <h2 id={sec.id} className="text-xl font-semibold text-stone-900">
              {sec.title}
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-stone-700">
              {sec.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {sec.table && (
              <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
                <table>
                  <thead>
                    <tr>
                      {sec.table.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-xs sm:text-sm text-stone-700">
                    {sec.table.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td key={ci} className={ci === 0 ? "font-medium text-stone-900" : ""}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        <section aria-labelledby="guide-faq" className="space-y-3 scroll-mt-20">
          <h2 id="guide-faq" className="text-xl font-semibold text-stone-900">
            常见问题解答（FAQ）
          </h2>
          <div className="space-y-2">
            {guide.faqs.map((f, i) => (
              <details key={i} className="group rounded-xl border border-stone-200 bg-white p-4">
                <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
                  <span>{f.q}</span>
                  <ChevronDown className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180" strokeWidth={1.25} />
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-stone-600">
                  {f.a} 官方客户端下载见 <a href="/tools" className="underline text-zinc-800">工具导航</a>。
                </p>
              </details>
            ))}
            <details className="group rounded-xl border border-stone-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
                <span>连上节点但网页打不开或出现 10054 报错怎么办？</span>
                <ChevronDown className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180" strokeWidth={1.25} />
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                请核对系统时间误差小于 60 秒并关闭冲突浏览器插件，完整步骤见 <a href="/guides#error-table" className="underline text-zinc-800">高频报错速查表</a>。
              </p>
            </details>
            <details className="group rounded-xl border border-stone-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
                <span>规则模式（Rule）和全局模式（Global）日常该选哪个？</span>
                <ChevronDown className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180" strokeWidth={1.25} />
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                日常强烈建议开启规则模式以节省流量；不同服务商的倍率与套餐对比可查看 <a href="/compare" className="underline text-zinc-800">比价总表</a>。
              </p>
            </details>
            <details className="group rounded-xl border border-stone-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
                <span>如何检测是否存在 DNS 泄漏？</span>
                <ChevronDown className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180" strokeWidth={1.25} />
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                可通过 <a href="/tools" className="underline text-zinc-800">工具导航</a> 中的 DNSLeakTest 与 BrowserLeaks 进行实时出口检测。
              </p>
            </details>
            <details className="group rounded-xl border border-stone-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
                <span>本教程是否包含任何商业推广或特定服务商绑定？</span>
                <ChevronDown className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180" strokeWidth={1.25} />
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                不包含。本站所有客户端教程保持 100% 纯中立，详见 <a href="/about#disclosure" className="underline text-zinc-800">中立出版与核验声明</a>。
              </p>
            </details>
          </div>
        </section>

        <section className="space-y-3 border-t border-stone-200 pt-6">
          <h2 className="text-base font-semibold text-zinc-800">其他客户端中立教程</h2>
          <div className="flex flex-wrap gap-3 text-xs">
            {others.map((o) => (
              <a
                key={o.slug}
                href={`/guides/${o.slug}`}
                className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-stone-700 hover:border-zinc-300 hover:text-stone-900"
              >
                {o.platform}：{o.slug} →
              </a>
            ))}
            <a
              href="/compare"
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-stone-700 hover:border-zinc-300 hover:text-stone-900"
            >
              返回 15 家机场比价总表 →
            </a>
          </div>
        </section>
      </article>

      <aside className="hidden lg:block">
        <div className="sticky top-20 rounded-2xl border border-stone-200 bg-white p-4 space-y-3">
          <div className="text-xs font-medium text-stone-600">本篇教程目录</div>
          <nav aria-label="教程目录" className="space-y-1">
            {guide.sections.map((sec, idx) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs text-stone-600 transition-all duration-200 ease-out hover:bg-zinc-100 hover:text-stone-900"
              >
                <span className="truncate">
                  {String(idx + 1).padStart(2, "0")}. {sec.title.slice(0, 8)}
                </span>
                <span className="shrink-0 rounded-full border border-zinc-500/15 bg-stone-500/10 px-1.5 py-0.5 text-[10px] text-stone-600">
                  {sec.tag}
                </span>
              </a>
            ))}
            <a
              href="#guide-faq"
              className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs text-stone-600 transition-all duration-200 ease-out hover:bg-zinc-100 hover:text-stone-900"
            >
              <span className="truncate">{String(guide.sections.length + 1).padStart(2, "0")}. 常见问题</span>
              <span className="shrink-0 rounded-full border border-zinc-500/15 bg-stone-500/10 px-1.5 py-0.5 text-[10px] text-stone-600">
                FAQ
              </span>
            </a>
          </nav>
        </div>
      </aside>
    </div>
  );
}

