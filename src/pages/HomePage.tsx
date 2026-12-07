import { useState } from "react";
import { ArrowUpRight, Copy, Check, HelpCircle, ChevronDown } from "lucide-react";
import airportsData from "../data/airports.json";
import type { AirportItem } from "../types";

const airports = (airportsData as AirportItem[]).filter(
  (a) => a.publishStatus === "published"
);

export function HomePage() {
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const handleCopy = (slug: string, code: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-8">
      <div className="space-y-12 min-w-0">
        <section className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs text-stone-600">
            <HelpCircle className="h-3.5 w-3.5 text-zinc-500" strokeWidth={1.25} />
            <span>2026 年 12 月更新 · 收录 {airports.length} 家机场 · 只写查得到的参数</span>
          </div>

          <h1 className="font-serif text-2xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            机场推荐 2026：15 家高性价比机场怎么选、怎么避坑
          </h1>

          <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
            <strong>机场推荐</strong>没有“最好的一家”，只有“最适合你的一家”。这一页先按预算和用途给出答案，再把 {airports.length} 家机场的全部套餐、优惠码、iOS 识别码和优缺点逐家写清，并附上 <a href="/compare" className="underline text-stone-900">15 家机场比价总表</a>。<strong>只写查得到的参数，不编测速和解锁结果。</strong>
          </p>

          <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
            <strong>先说结论：</strong>先定预算，再看用途：<strong>月付 ¥15–¥16 先试</strong>看 <a href="/reviews/huanquti" className="underline text-stone-900">环球梯</a>（8 折后约 ¥15.20）与 <a href="/reviews/shenxingjiasu" className="underline text-stone-900">神行加速</a>（8 折后约 ¥15.90）；<strong>要不限时备用包</strong>看 <a href="/reviews/guangsuyun" className="underline text-stone-900">光速云</a>（¥147/247GB）与 <a href="/reviews/yunjiexian" className="underline text-stone-900">云界线</a>（¥48.88/50GB）；<strong>要极低年付保活</strong>看 <a href="/reviews/tiziyun" className="underline text-stone-900">梯子云</a>（¥89/年）。不管选哪家，第一次都先付一个月，晚上 8 点到 11 点用满一周再决定。
          </p>

          <div className="rounded-xl border border-stone-200 bg-white p-4 text-xs leading-relaxed text-stone-600">
            资料更新于 2026 年 12 月 7 日，每家的套餐资料日期写在各自卡片上。本站与带“去官网”按钮的机场有推广合作，通过这些链接购买本站可能获得佣金，你付的价格不变；参数核验与风险提示不受合作影响。
          </div>
        </section>

        <section id="basics" className="space-y-4 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            先弄懂四个词：机场、订阅、节点、客户端
          </h2>
          <p className="text-sm text-stone-600">
            第一次接触的话，先把这四个词对上号，后面的价格、线路、倍率才看得懂：
          </p>
          <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
            <table>
              <thead>
                <tr>
                  <th>词</th>
                  <th>是什么</th>
                  <th>你要做的事</th>
                </tr>
              </thead>
              <tbody className="text-sm text-stone-700">
                <tr>
                  <td className="font-medium text-stone-900">机场</td>
                  <td>卖代理服务的商家，把一批分布在香港、日本、新加坡、美国等地的服务器打包成套餐出售。</td>
                  <td>挑一家、买一个套餐。</td>
                </tr>
                <tr>
                  <td className="font-medium text-stone-900">订阅</td>
                  <td>买完以后后台给你的一条链接，客户端用它定期拉取节点列表。它就是你的账号凭证。</td>
                  <td>复制下来，粘贴进客户端；不要发给别人。</td>
                </tr>
                <tr>
                  <td className="font-medium text-stone-900">节点</td>
                  <td>订阅里的一台台服务器，名字写着地区和线路。连哪个节点，流量就从哪个地区出去。</td>
                  <td>日常选香港/日本，用 AI 或美区服务选美国或新加坡。</td>
                </tr>
                <tr>
                  <td className="font-medium text-stone-900">客户端</td>
                  <td>装在手机或电脑上的软件，负责连接节点、决定哪些网站走代理。</td>
                  <td>前往 <a href="/guides" className="underline text-stone-900">中立教程</a> 按系统安装配置。</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-stone-900 pt-2">
            机场、商业 VPN、自己搭：三种方式怎么选
          </h3>
          <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
            <table>
              <thead>
                <tr>
                  <th>对比维度</th>
                  <th>机场</th>
                  <th>商业 VPN</th>
                  <th>自己搭节点</th>
                </tr>
              </thead>
              <tbody className="text-sm text-stone-700">
                <tr>
                  <td className="font-medium text-stone-900">你买到的</td>
                  <td>一组多地区节点 + 一条订阅</td>
                  <td>一个 App 和账号</td>
                  <td>一台境外服务器</td>
                </tr>
                <tr>
                  <td className="font-medium text-stone-900">每月大致花费</td>
                  <td>¥15–¥50 可以买到 100–300GB</td>
                  <td>通常更贵，按月付几十元到上百元</td>
                  <td>服务器费用，外加自己配置和维护时间</td>
                </tr>
                <tr>
                  <td className="font-medium text-stone-900">分流能力</td>
                  <td>客户端按规则分流：国内直连、国外走代理</td>
                  <td>多数是全部流量走一条隧道</td>
                  <td>和机场一样，但规则要自己写</td>
                </tr>
                <tr>
                  <td className="font-medium text-stone-900">上手难度</td>
                  <td>中：装客户端、导入订阅</td>
                  <td>低：装好登录就用</td>
                  <td>高：要会配置服务器与维护</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="checklist" className="space-y-4 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            付款前核对五件事：月付、优惠码、线路、倍率、客户端
          </h2>
          <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-stone-700">
            <li><strong>能不能月付：</strong>第一次买只付一个月，晚高峰用满一周、满意再续。不能月付的套餐，再便宜也要谨慎。</li>
            <li><strong>看清优惠码限制：</strong>部分 8 折券明确限定“仅限月付”（如大佬云 dly88、闪电鼠 sd88），且绝大部分 ¥89–¥109 的年付特惠小包不参与折扣。</li>
            <li><strong>线路与倍率口径：</strong>1x 倍率用 1GB 扣 1GB；高倍率专线节点消耗更快，购买前需确认重置周期是自然月 1 号还是每 30 天滚动刷新。</li>
            <li><strong>设备数限制：</strong>多设备同时在线需留意是否标注“不限设备”或并发 IP 上限，避免互相挤掉。</li>
            <li><strong>通用客户端支持：</strong>支持 Clash Verge Rev、Shadowrocket 等通用订阅的工具，日后换机场、配分流规则都方便。</li>
          </ol>
        </section>

        <section id="list-heading" className="space-y-8 scroll-mt-20">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-xl font-semibold text-stone-900">
              15 家机场完整参数与套餐明细
            </h2>
            <a href="/compare" className="text-xs text-stone-600 underline underline-offset-4 hover:text-stone-900">
              查看横向比价总表 →
            </a>
          </div>

          <div className="space-y-10">
            {airports.map((item, idx) => (
              <article
                key={item.slug}
                id={`airport-${item.slug}`}
                className="scroll-mt-20 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-semibold text-stone-900">
                      <a href={`/reviews/${item.slug}`} className="hover:underline underline-offset-4">
                        {idx + 1}. {item.name}：{item.positioning ?? item.minMonthly}
                      </a>
                    </h3>
                    <p className="text-sm leading-relaxed text-stone-700">{item.summary}</p>
                    <p className="text-xs text-zinc-500">{item.notFor}</p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {item.coupon !== "待核验" && item.coupon !== "暂无公开优惠码" && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.slug, item.coupon)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs text-stone-700 transition-all duration-200 ease-out hover:bg-zinc-100"
                      >
                        {copiedSlug === item.slug ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={1.25} />
                            <span>已复制 {item.coupon}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-zinc-500" strokeWidth={1.25} />
                            <span>优惠码: {item.coupon}</span>
                          </>
                        )}
                      </button>
                    )}
                    <a
                      href={`/go/${item.slug}`}
                      target="_blank"
                      rel="sponsored nofollow noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white transition-all duration-200 ease-out hover:bg-rose-700"
                    >
                      <span>去官网</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                    </a>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-stone-200">
                  <table>
                    <tbody className="text-xs sm:text-sm text-stone-700">
                      <tr>
                        <th className="w-28">线路与倍率</th>
                        <td>{item.lineType}</td>
                      </tr>
                      <tr>
                        <th>重置规则</th>
                        <td>{item.resetRule}</td>
                      </tr>
                      <tr>
                        <th>设备限制</th>
                        <td>{item.deviceLimit}</td>
                      </tr>
                      <tr>
                        <th>优惠码</th>
                        <td><code className="font-mono text-stone-900">{item.coupon}</code>（{item.couponNote}）</td>
                      </tr>
                      <tr>
                        <th>iOS 识别码</th>
                        <td className="font-mono">{item.iosCode}</td>
                      </tr>
                      <tr>
                        <th>核验日期</th>
                        <td>{item.verifiedDate}（状态：{item.dataStatus === "unverified" ? "待核验" : "品牌资料显示"}）</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {item.plans.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-stone-900">套餐与价格（{item.name}）</h4>
                    <div className="overflow-x-auto rounded-xl border border-stone-200">
                      <table>
                        <thead>
                          <tr>
                            <th>套餐</th>
                            <th>月流量</th>
                            <th>价格</th>
                            <th>优惠券适用</th>
                          </tr>
                        </thead>
                        <tbody className="text-xs sm:text-sm text-stone-700">
                          {item.plans.map((p) => (
                            <tr key={p.name}>
                              <td className="font-medium text-stone-900">{p.name}</td>
                              <td>{p.traffic}</td>
                              <td>{p.price}</td>
                              <td>{p.discountEligible ? item.coupon : "不参与折扣"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {item.onetimePlans.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-stone-900">一次性不限时流量包</h4>
                    <div className="overflow-x-auto rounded-xl border border-stone-200">
                      <table>
                        <thead>
                          <tr>
                            <th>套餐</th>
                            <th>总流量</th>
                            <th>价格</th>
                            <th>单价</th>
                            <th>规则</th>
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

                {item.highlights && item.highlights.length > 0 && (
                  <div className="rounded-xl bg-stone-50 p-4 text-xs sm:text-sm text-stone-700 space-y-1.5">
                    <div className="font-semibold text-stone-900">编辑点评与核心亮点</div>
                    <ul className="list-disc space-y-1 pl-4">
                      {item.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-zinc-500 pt-1">
                  <span>试用建议：优先购买最小月付档自测一周</span>
                  <a href={`/reviews/${item.slug}`} className="font-medium text-stone-900 hover:underline">
                    查看完整 7 大模块评测与 FAQ →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="home-faq" className="space-y-3 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">常见问题解答（FAQ）</h2>
          <div className="space-y-2">
            <details className="group rounded-xl border border-stone-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
                <span>新手第一次买机场，选月付还是年付？</span>
                <ChevronDown className="h-4 w-4 text-zinc-500 transition-transform group-open:rotate-180" strokeWidth={1.25} />
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                无论哪家，第一次都建议先付一个月，在晚高峰用满一周确认兼容本地宽带后再续。横向对比见 <a href="/compare" className="underline text-stone-900">15 家机场比价总表</a>。
              </p>
            </details>
            <details className="group rounded-xl border border-stone-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
                <span>如何下载安全可靠的通用客户端？</span>
                <ChevronDown className="h-4 w-4 text-zinc-500 transition-transform group-open:rotate-180" strokeWidth={1.25} />
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                请通过 <a href="/tools" className="underline text-stone-900">工具导航</a> 获取 GitHub 官方发布版，配置步骤见 <a href="/guides" className="underline text-stone-900">中立教程</a>。
              </p>
            </details>
          </div>
        </section>
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-20 rounded-2xl border border-stone-200 bg-white p-4 space-y-3">
          <div className="text-xs font-medium text-zinc-500">本页目录导航</div>
          <nav aria-label="机场目录" className="space-y-1">
            <a href="#basics" className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs text-stone-600 hover:bg-zinc-100 hover:text-stone-900">
              <span>00. 四词与对比</span>
              <span className="rounded-full border border-stone-200 bg-stone-50 px-1.5 py-0.5 text-[10px]">科普</span>
            </a>
            {airports.map((item, idx) => (
              <a
                key={item.slug}
                href={`#airport-${item.slug}`}
                className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs text-stone-600 transition-all duration-200 ease-out hover:bg-zinc-100 hover:text-stone-900"
              >
                <span className="truncate">
                  {String(idx + 1).padStart(2, "0")}. {item.name}
                </span>
                <span className="shrink-0 rounded-full border border-stone-200 bg-stone-50 px-1.5 py-0.5 text-[10px] text-zinc-500">
                  {item.coupon !== "待核验" && item.coupon !== "暂无公开优惠码" ? "8折" : item.minMonthly.split(" ")[0]}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </aside>
    </div>
  );
}

