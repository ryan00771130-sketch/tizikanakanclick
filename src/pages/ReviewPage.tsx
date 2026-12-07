import { useState } from "react";
import { ArrowUpRight, Copy, Check, ShieldAlert, ChevronDown } from "lucide-react";
import airportsData from "../data/airports.json";
import type { AirportItem } from "../types";

const airports = (airportsData as AirportItem[]).filter(
  (a) => a.publishStatus === "published"
);

function calcDiscountedMonthly(priceStr: string, trafficStr: string, eligible: boolean, coupon: string) {
  const mPrice = priceStr.match(/月付\s*¥([\d.]+)/);
  const mTraffic = trafficStr.match(/([\d.]+)\s*(GB|TB)/i);
  if (!mPrice) return { after: eligible ? "以结算页为准" : "不参与折扣", perGb: "—" };
  const raw = parseFloat(mPrice[1]);
  const has8Off = eligible && coupon !== "待核验" && coupon !== "暂无公开优惠码";
  const finalPrice = has8Off ? raw * 0.8 : raw;
  let perGb = "—";
  if (mTraffic) {
    const gb = mTraffic[2].toUpperCase() === "TB" ? parseFloat(mTraffic[1]) * 1024 : parseFloat(mTraffic[1]);
    if (gb > 0) perGb = `¥${(finalPrice / gb).toFixed(2)} / GB`;
  }
  return {
    after: has8Off ? `¥${finalPrice.toFixed(2)} / 月（8折）` : `¥${raw.toFixed(2)} / 月（原价）`,
    perGb
  };
}

export function ReviewPage({ slug }: { slug: string }) {
  const item = airports.find((a) => a.slug === slug);
  const [copied, setCopied] = useState(false);

  if (!item) {
    return (
      <div className="space-y-4 py-12">
        <h1 className="font-serif text-2xl font-semibold text-stone-900">未找到该评测档案</h1>
        <p className="text-sm text-stone-600">
          请返回 <a href="/" className="underline text-zinc-800">首页榜单</a> 或查看{" "}
          <a href="/compare" className="underline text-zinc-800">比价总表</a>。
        </p>
      </div>
    );
  }

  const peers = airports.filter((a) => a.slug !== item.slug).slice(0, 3);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(item.coupon).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tocItems = [
    { id: "pricing-heading", label: "01. 套餐与规则", tag: "资费" },
    { id: "client-heading", label: "02. 客户端配置", tag: "教程" },
    { id: "competitor-heading", label: "03. 竞品对比", tag: "横向" },
    { id: "risk-heading", label: "04. 试错建议", tag: "避坑" },
    { id: "faq-heading", label: "05. 常见问题", tag: "FAQ" },
    { id: "related-heading", label: "06. 相关评测", tag: "延伸" }
  ];

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-8">
      <article className="space-y-10 min-w-0">
      {/* 模块 1：GEO 自包含结论块 + 30 秒速览钛金 CTA 卡片 */}
      <section className="space-y-5">
        <div className="text-xs text-zinc-500">
          <a href="/" className="hover:text-stone-700">首页</a> /{" "}
          <a href="/compare" className="hover:text-stone-700">比价总表</a> /{" "}
          <span className="text-stone-700">{item.name}</span>
        </div>

        <h1 className="font-serif text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
          {item.name} 2026 套餐资费核验、优惠码与使用规则评测
        </h1>

        <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
          {item.summary} {item.notFor}
        </p>

        <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3 text-xs text-stone-600">
            <span>核心定位：{item.positioning ?? "常规周期套餐"}</span>
            <span>资料核验日期：{item.verifiedDate}</span>
          </div>

          {item.highlights && item.highlights.length > 0 && (
            <ul className="list-disc space-y-1 pl-5 text-xs text-stone-700">
              {item.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          )}

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 text-sm">
            <div>
              <div className="text-xs text-zinc-500">最低月付</div>
              <div className="mt-1 font-medium text-stone-900">{item.minMonthly}</div>
            </div>
            <div>
              <div className="text-xs text-zinc-500">年付入门</div>
              <div className="mt-1 font-medium text-stone-900">{item.annualEntry}</div>
            </div>
            <div>
              <div className="text-xs text-zinc-500">不限时包</div>
              <div className="mt-1 font-medium text-stone-900">{item.onetimeMin}</div>
            </div>
            <div>
              <div className="text-xs text-zinc-500">iOS 识别码</div>
              <div className="mt-1 font-mono text-stone-900">{item.iosCode}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`/go/${item.slug}`}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 transition-all duration-200 ease-out hover:bg-white"
            >
              <span>前往 {item.name} 官网</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
            </a>

            {item.coupon !== "待核验" && item.coupon !== "暂无公开优惠码" && (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-zinc-100 px-3.5 py-2 text-xs text-zinc-800 transition-all duration-200 ease-out hover:bg-zinc-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.25} />
                    <span>已复制优惠码：{item.coupon}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-stone-600" strokeWidth={1.25} />
                    <span>复制优惠码 {item.coupon}（{item.couponNote}）</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 模块 2：套餐资费与隐藏规则审计 */}
      <section aria-labelledby="pricing-heading" className="space-y-4">
        <h2 id="pricing-heading" className="text-xl font-semibold text-stone-900">
          {item.name} 套餐资费与隐藏规则审计
        </h2>

        {item.plans.length > 0 ? (
          <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
            <table>
              <thead>
                <tr>
                  <th>套餐档位</th>
                  <th>月流量配额</th>
                  <th>标称价格</th>
                  <th>优惠后月付实付</th>
                  <th>折后每 GB 单价</th>
                  <th>优惠券适用</th>
                </tr>
              </thead>
              <tbody className="text-xs sm:text-sm text-stone-700">
                {item.plans.map((p) => {
                  const calc = calcDiscountedMonthly(p.price, p.traffic, p.discountEligible, item.coupon);
                  return (
                    <tr key={p.name}>
                      <td className="font-medium text-stone-900">{p.name}</td>
                      <td>{p.traffic}</td>
                      <td>{p.price}</td>
                      <td className="text-stone-900">{calc.after}</td>
                      <td className="font-mono text-stone-700">{calc.perGb}</td>
                      <td>{p.discountEligible ? item.coupon : "不参与折扣"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="rounded-xl border border-stone-200 bg-white p-4 text-sm text-stone-600">
            当前周期套餐数据状态为「待核验」，请以官网结算页最新展示为准。
          </p>
        )}

        {item.onetimePlans.length > 0 && (
          <div className="space-y-2 pt-2">
            <h3 id="onetime-heading" className="text-base font-medium text-zinc-800">
              一次性不限时流量包对比
            </h3>
            <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
              <table>
                <thead>
                  <tr>
                    <th>套餐名称</th>
                    <th>总流量</th>
                    <th>一次性价格</th>
                    <th>单 GB 成本</th>
                    <th>有效期规则</th>
                  </tr>
                </thead>
                <tbody className="text-xs sm:text-sm text-stone-700">
                  {item.onetimePlans.map((o) => (
                    <tr key={o.name}>
                      <td className="font-medium text-stone-900">{o.name}</td>
                      <td>{o.traffic}</td>
                      <td>{o.price}</td>
                      <td>{o.unitPrice}</td>
                      <td>{o.rule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="rounded-xl border border-stone-200 bg-white p-4 text-xs sm:text-sm text-stone-700 space-y-2 leading-relaxed">
          <p><strong>线路与倍率口径：</strong>{item.lineType}。在实际使用中，倍率直接决定了套餐流量的真实消耗速度：1x 倍率意味着下载 1GB 文件仅扣除 1GB 额度；若遇到高倍率专线节点，建议仅在晚高峰关键业务时切换使用。</p>
          <p><strong>流量重置机制：</strong>{item.resetRule}。需要特别留意“购买日起每 30 天刷新”与“自然月 1 号重置”的区别：如果是 30 天滚动刷新，无论你在月中哪一天下单，都能完整用满一个 30 天周期，不存在月底几天买亏了的问题。</p>
          <p><strong>设备限制口径：</strong>{item.deviceLimit}。对于同时拥有手机、电脑、平板的多端用户，建议在购买前确认后台是否对同时在线 IP 数有硬性限制，避免多设备同时挂机导致断连。</p>
          <p><strong>优惠码与账本审计结论：</strong>{item.name} 当前公开优惠码为 <code className="text-stone-900">{item.coupon}</code>（{item.couponNote}）。横向对比来看，其最低月付门槛为 {item.minMonthly}，年付入门为 {item.annualEntry}，一次性不限时流量包为 {item.onetimeMin}。普通用户切勿盲目追求最低年付单价而忽略优惠码的适用范围限制，更多账本折算规则可参考 <a href="/about#pricing-audit" className="underline text-zinc-800">资费核验方法论</a>。</p>
        </div>
      </section>

      {/* 模块 3：全端客户端配置指引（反向互锁至中立教程） */}
      <section aria-labelledby="client-heading" className="space-y-3">
        <h2 id="client-heading" className="text-xl font-semibold text-stone-900">
          全端客户端如何配置与导入订阅？
        </h2>
        <p className="text-sm leading-relaxed text-stone-700">
          购买 {item.name} 套餐后，在用户中心复制通用订阅链接，按设备系统选择对应开源或通用客户端导入即可。当前 {item.name} 的 iOS 端识别码为 <code className="text-stone-900">{item.iosCode}</code>。为了确保国内网站直连不卡顿且不消耗海外节点流量，所有平台均建议开启“规则模式（Rule）”或“配置模式（Config）”，切勿长期开启全局代理。
        </p>
        <p className="text-sm leading-relaxed text-stone-700">
          桌面端（Windows / macOS）推荐使用 Clash Verge Rev 或 Mihomo Party，若需要让终端命令行（Git、npm、Docker）一并走分流，可开启 TUN 虚拟网卡模式；移动端（iPhone / iPad）务必牢记只在 App Store 内登录非国区 Apple ID 下载工具，切勿在系统设置中登录陌生账号；安卓端则建议开启分应用代理，将国内银行与常用生活类 App 设为绕过。详细图文步骤与 10054 报错排查，请直接查看本站纯中立技术文档：
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <a
            href="/guides/clash-verge-rev"
            className="rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-zinc-800 hover:border-zinc-300"
          >
            Clash Verge Rev 教程 →
          </a>
          <a
            href="/guides/shadowrocket"
            className="rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-zinc-800 hover:border-zinc-300"
          >
            Shadowrocket iOS 教程 →
          </a>
          <a
            href="/tools"
            className="rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-zinc-800 hover:border-zinc-300"
          >
            官方客户端下载导航 →
          </a>
        </div>
      </section>

      {/* 模块 4：同档位竞品横向对比 */}
      <section aria-labelledby="competitor-heading" className="space-y-4">
        <h2 id="competitor-heading" className="text-xl font-semibold text-stone-900">
          同档位竞品横向对比
        </h2>
        <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table>
            <thead>
              <tr>
                <th>品牌</th>
                <th>最低月付</th>
                <th>年付入门</th>
                <th>不限时流量包</th>
                <th>优惠码</th>
              </tr>
            </thead>
            <tbody className="text-xs sm:text-sm text-stone-700">
              <tr className="bg-white/5">
                <td className="font-medium text-stone-900">{item.name}（当前）</td>
                <td>{item.minMonthly}</td>
                <td>{item.annualEntry}</td>
                <td>{item.onetimeMin}</td>
                <td className="font-mono">{item.coupon}</td>
              </tr>
              {peers.map((p) => (
                <tr key={p.slug}>
                  <td>
                    <a href={`/reviews/${p.slug}`} className="underline decoration-zinc-700 hover:text-stone-900">
                      {p.name}
                    </a>
                  </td>
                  <td>{p.minMonthly}</td>
                  <td>{p.annualEntry}</td>
                  <td>{p.onetimeMin}</td>
                  <td className="font-mono">{p.coupon}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 id="demand-heading" className="text-base font-medium text-zinc-800 pt-2">
          使用需求与选型避坑对照表
        </h3>
        <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table>
            <thead>
              <tr>
                <th>使用需求</th>
                <th>推荐选型方案</th>
                <th>付款前避坑核对</th>
              </tr>
            </thead>
            <tbody className="text-xs sm:text-sm text-stone-700">
              <tr>
                <td className="font-medium text-stone-900">首次试水 / 测本地网络</td>
                <td>最小月付档（{item.minMonthly}）</td>
                <td>确认优惠码（{item.coupon}）是否仅限月付，晚高峰实测一周再续。</td>
              </tr>
              <tr>
                <td className="font-medium text-stone-900">轻量长期保活</td>
                <td>年付入门档（{item.annualEntry}）</td>
                <td>年付特惠版通常不参与折扣，且需确认每月 30 天刷新规则。</td>
              </tr>
              <tr>
                <td className="font-medium text-stone-900">低频应急备用</td>
                <td>不限时包（{item.onetimeMin}）</td>
                <td>{item.onetimePlans.length > 0 ? "核对是否有 365 天有效期限制，用完即止。" : "该品牌暂无不限时包，建议对比神行加速或环球梯。"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 模块 5：客观局限性与务实试错建议 */}
      <section aria-labelledby="risk-heading" className="space-y-3">
        <h2 id="risk-heading" className="text-xl font-semibold text-stone-900">
          客观局限性与试错建议
        </h2>
        <div className="flex items-start gap-3 rounded-xl border border-stone-200 bg-white p-4 text-sm text-stone-700">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-stone-600" strokeWidth={1.25} />
          <div className="space-y-2.5 leading-relaxed">
            {item.caveats && item.caveats.length > 0 && (
              <ul className="list-disc space-y-1 pl-4 text-xs sm:text-sm text-stone-700">
                {item.caveats.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            )}
            <p className="text-xs sm:text-sm text-stone-700">
              <strong>本地网络兼容性说明：</strong>跨境网络服务的实际延迟与吞吐量高度依赖用户所在地的宽带运营商（中国电信 163/CN2、中国联通 4837/9929、中国移动 CMI）在晚高峰 20:00–23:00 的国际出口策略。任何服务商都不存在全网通用的绝对速度保证，这也是本站坚持不做主观跑分截图的原因。
            </p>
            <p className="text-xs sm:text-sm text-stone-600">
              <strong>7 天标准试错流程：</strong>新用户首次下单 {item.name} 时，请优先选择最小月付档位（{item.minMonthly}），在晚高峰连续使用一周：重点观察网页首包打开速度、1080P/4K 视频缓冲稳定性以及本地 DNS 是否存在泄漏（可通过 <a href="/tools" className="underline text-zinc-800">工具导航</a> 中的 DNSLeakTest 验证），确认完全兼容本地宽带后再决定是否续费或升级年付。
            </p>
          </div>
        </div>
      </section>

      {/* 模块 6：高频 FAQ 问答集 */}
      <section aria-labelledby="faq-heading" className="space-y-3">
        <h2 id="faq-heading" className="text-xl font-semibold text-stone-900">
          常见问题解答（FAQ）
        </h2>
        <div className="space-y-2">
          {(item.customFaq || []).slice(0, 2).map((f, i) => (
            <details key={i} className="group rounded-xl border border-stone-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
                <span>{f.q}</span>
                <ChevronDown className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180" strokeWidth={1.25} />
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                {f.a} 更多横向参数可查看 <a href="/compare" className="underline text-zinc-800">15 家机场比价总表</a>。
              </p>
            </details>
          ))}
          <details className="group rounded-xl border border-stone-200 bg-white p-4">
            <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
              <span>{item.name} 的优惠码如何使用？</span>
              <ChevronDown className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180" strokeWidth={1.25} />
            </summary>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              在结算页面优惠码输入框填入 <code className="text-zinc-800">{item.coupon}</code> 并点击验证即可（{item.couponNote}）。年付特惠小包通常不参与折扣，详见 <a href="/about#pricing-audit" className="underline text-zinc-800">账本审计说明</a>。
            </p>
          </details>
          <details className="group rounded-xl border border-stone-200 bg-white p-4">
            <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
              <span>导入订阅后无法连接或网页打不开怎么办？</span>
              <ChevronDown className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180" strokeWidth={1.25} />
            </summary>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              请先核对系统时间是否准确，并确认客户端处于“规则模式（Rule）”。完整排查步骤见{" "}
              <a href="/guides#error-table" className="underline text-zinc-800">高频报错速查表</a>。
            </p>
          </details>
          <details className="group rounded-xl border border-stone-200 bg-white p-4">
            <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
              <span>如何安全下载 iOS 与桌面端通用客户端？</span>
              <ChevronDown className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180" strokeWidth={1.25} />
            </summary>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              请通过 <a href="/tools" className="underline text-zinc-800">官方工具导航</a> 获取开源客户端，iOS 端切勿在系统设置登录陌生账号，详见 <a href="/guides/shadowrocket" className="underline text-zinc-800">Shadowrocket 安全指南</a>。
            </p>
          </details>
          {(item.customFaq || []).length < 2 && (
            <details className="group rounded-xl border border-stone-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
                <span>购买前如何核实套餐真实性与退款政策？</span>
                <ChevronDown className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180" strokeWidth={1.25} />
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                本站坚持只写查得到的参数，未核实字段统一标注“待核验”，建议先月付试水。核验口径见 <a href="/about" className="underline text-zinc-800">资费核验方法论</a>。
              </p>
            </details>
          )}
        </div>
      </section>

      {/* 模块 7：相关阅读 */}
      <section aria-labelledby="related-heading" className="space-y-3 border-t border-stone-200 pt-6">
        <h2 id="related-heading" className="text-base font-semibold text-zinc-800">
          相关评测与对比
        </h2>
        <div className="flex flex-wrap gap-3 text-xs">
          {peers.map((p) => (
            <a
              key={p.slug}
              href={`/reviews/${p.slug}`}
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-stone-700 hover:border-zinc-300 hover:text-stone-900"
            >
              {p.name} 套餐评测 →
            </a>
          ))}
        </div>
      </section>
    </article>

      <aside className="hidden lg:block">
        <div className="sticky top-20 rounded-2xl border border-stone-200 bg-white p-4 space-y-3">
          <div className="text-xs font-medium text-stone-600">本页文章目录</div>
          <nav aria-label="文章目录" className="space-y-1">
            {tocItems.map((t) => (
              <a
                key={t.id}
                href={`#${t.id}`}
                className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs text-stone-600 transition-all duration-200 ease-out hover:bg-zinc-100 hover:text-stone-900"
              >
                <span className="truncate">{t.label}</span>
                <span className="shrink-0 rounded-full border border-zinc-500/15 bg-stone-500/10 px-1.5 py-0.5 text-[10px] text-stone-600">
                  {t.tag}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </aside>
    </div>
  );
}


