import { ArrowUpRight, ChevronDown } from "lucide-react";
import airportsData from "../data/airports.json";
import type { AirportItem } from "../types";

const airports = (airportsData as AirportItem[]).filter(
  (a) => a.publishStatus === "published"
);

export function ComparePage() {
  const tocItems = [
    { id: "compare-table-heading", label: "01. 全量比价表", tag: "总览" },
    { id: "monthly-analysis", label: "02. 月付单价榜", tag: "主力" },
    { id: "annual-analysis", label: "03. 年付小包榜", tag: "保活" },
    { id: "onetime-analysis", label: "04. 不限时包榜", tag: "备用" },
    { id: "decision-guide", label: "05. 选型决策树", tag: "场景" },
    { id: "compare-faq", label: "06. 比价误区", tag: "FAQ" }
  ];

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-8">
      <article className="space-y-12 min-w-0">
        <section className="space-y-4">
          <div className="text-xs text-zinc-500">
            <a href="/" className="hover:text-stone-700">首页</a> /{" "}
            <span className="text-stone-700">15 家机场比价总表</span>
          </div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            2026 年 15 家机场横向比价总表：月付、年付、不限时包与优惠码
          </h1>
          <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
            <strong>先说结论：</strong>
            横向对比 15 家机场公开资费后，日常月付 100GB–150GB 主力档叠加 8 折券后真实门槛集中在 <strong>¥15.20–¥19.20/月</strong>；轻量年付保活门槛最低为 <strong>¥89/年</strong>；一次性不限时流量包单价最低可至 <strong>¥0.60/GB</strong>。未核验字段统一标注“待核验”，不填 0 误导。
          </p>
        </section>

        <section id="compare-table-heading" className="space-y-4 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            一、15 家机场全量核心参数对比表
          </h2>
          <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
            <table>
              <thead>
                <tr>
                  <th>服务名称</th>
                  <th>最低月付</th>
                  <th>年付入门</th>
                  <th>不限时流量包</th>
                  <th>优惠码</th>
                  <th>iOS 识别码</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody className="text-xs sm:text-sm text-stone-700">
                {airports.map((item) => (
                  <tr key={item.slug} className="hover:bg-white">
                    <td className="font-medium text-stone-900">
                      <a
                        href={`/reviews/${item.slug}`}
                        className="underline decoration-zinc-700 underline-offset-4 hover:text-stone-900"
                      >
                        {item.name}
                      </a>
                    </td>
                    <td>{item.minMonthly}</td>
                    <td>{item.annualEntry}</td>
                    <td>{item.onetimeMin}</td>
                    <td className="font-mono text-zinc-800">{item.coupon}</td>
                    <td className="font-mono text-stone-600">{item.iosCode}</td>
                    <td>
                      <a
                        href={`/go/${item.slug}`}
                        target="_blank"
                        rel="sponsored nofollow noopener noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-800 hover:text-stone-900"
                      >
                        <span>官网</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="monthly-analysis" className="space-y-4 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            二、月付主力档（100GB–168GB）折后真实单价拆解
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-stone-700">
            <p>
              对于绝大多数每天都需要使用的主力用户来说，月付 100GB 到 168GB 是最稳妥的试错与日常区间。这个档位既能覆盖日常网页浏览、代码仓库拉取、AI 工具高频对话以及适度的 1080P/4K 视频观看，又能在首次体验不满意时将沉没成本控制在 20 元以内。
            </p>
            <p>
              在本次收录的 15 家服务商中，标称月付门槛集中在 ¥19.00 到 ¥25.00 之间，但<strong>是否支持 8 折优惠码</strong>会直接拉开首月或长期月付的真实单价差距：
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-stone-700">
              <li>
                <strong>¥15–¥16 折后梯队：</strong>
                <a href="/reviews/huanquti" className="underline text-stone-900">环球梯</a>（110GB 原价 ¥19，8 折券 HQ66 后约 ¥15.20，折合 ¥0.14/GB）、
                <a href="/reviews/shenxingjiasu" className="underline text-stone-900">神行加速</a>（100GB 原价 ¥19.88，8 折券 sx0077 后约 ¥15.90）、
                <a href="/reviews/shandianshu" className="underline text-stone-900">闪电鼠</a>（100GB 原价 ¥19.88，月付 8 折券 sd88 后约 ¥15.90）、
                <a href="/reviews/yunjiexian" className="underline text-stone-900">云界线</a>（100GB 原价 ¥19.88，8 折券 yjx888 后约 ¥15.90）、
                <a href="/reviews/dalaoyun" className="underline text-stone-900">大佬云</a>（100GB 原价 ¥19.99，月付 8 折券 dly88 后约 ¥15.99）以及
                <a href="/reviews/muguangjiasu" className="underline text-stone-900">暮光加速</a>（120GB 原价 ¥20，新人 8 折券 mm88 后约 ¥16.00）。
              </li>
              <li>
                <strong>¥19–¥25 无券或大流量梯队：</strong>
                <a href="/reviews/liulianyun" className="underline text-stone-900">榴莲云</a>（140GB 原价 ¥24，8 折券 ll88 后约 ¥19.20）、
                <a href="/reviews/lingdongyun" className="underline text-stone-900">灵动云</a>（100GB ¥20/月，不限速不限设备）、
                <a href="/reviews/guangsuyun" className="underline text-stone-900">光速云</a>（168GB ¥25/月，全节点 1x 倍率且不限设备）以及
                <a href="/reviews/feiv" className="underline text-stone-900">飞V</a>（150GB ¥25/月，不限速不限设备）。
              </li>
            </ul>
            <p>
              <strong>比价提示：</strong>大佬云（dly88）与闪电鼠（sd88）的 8 折券明确限定<strong>仅限月付使用</strong>，如果您打算直接购买季付或半年付，这两家的折扣将无法生效；而神行加速、环球梯、云界线与榴莲云的优惠码在常规周期档位上适用面更广。
            </p>
          </div>
        </section>

        <section id="annual-analysis" className="space-y-4 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            三、年付轻量保活档（¥89–¥109/年）横向对比
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-stone-700">
            <p>
              如果您每月实际消耗流量不超过 60GB–80GB（例如主要用于文字办公、学术检索、收发邮件或作为第二条备用线路），购买“年付特惠小包”往往比按月购买 100GB 套餐节省一半以上的费用。目前 15 家服务商的年付轻量门槛主要分为四个价格台阶：
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-stone-700">
              <li>
                <strong>¥89 / 年（全场最低门槛）：</strong>
                <a href="/reviews/tiziyun" className="underline text-stone-900">梯子云</a>「天梯随行·年度保活方案」，每月 60GB，折合仅 ¥7.42/月，且明确标注不限设备。
              </li>
              <li>
                <strong>¥96 / 年（主流标准档）：</strong>
                神行加速、大佬云、闪电鼠、榴莲云、环球梯、云界线与闪跃均提供 ¥96/年、每月 60GB（折合 ¥8/月）的年付小包。其中闪跃还额外提供 ¥180/年（120GB/月）的进阶年付档，适合需要稍大流量但不想每月续费的用户。
              </li>
              <li>
                <strong>¥99 / 年（微幅扩容档）：</strong>
                <a href="/reviews/lingdongyun" className="underline text-stone-900">灵动云</a>提供 70GB/月（不限速不限设备），<a href="/reviews/guangsuyun" className="underline text-stone-900">光速云</a>提供 69GB/月（全节点 1x 倍率），<a href="/reviews/feiv" className="underline text-stone-900">飞V</a>提供 65GB/月（不限速不限设备）。
              </li>
              <li>
                <strong>¥109 / 年（80GB 档）：</strong>
                <a href="/reviews/yinxingren" className="underline text-stone-900">隐形人</a>（80GB/月，约 ¥9.08/月，不限设备）与<a href="/reviews/muguangjiasu" className="underline text-stone-900">暮光加速</a>（70GB/月，1x 倍率不限设备）。
              </li>
            </ul>
            <p>
              需要特别注意的是，<strong>几乎所有 ¥89–¥109 的年付特惠小包都不参与 8 折优惠码</strong>，且多数采用“购买日起每 30 天刷新流量”而非自然月 1 号重置。首次接触某个品牌时，依然建议先付一个月常规套餐测试晚高峰稳定性，确认本地宽带兼容后再考虑年付小包。
            </p>
          </div>
        </section>

        <section id="onetime-analysis" className="space-y-4 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            四、不限时一次性流量包单价排行与有效期避坑
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-stone-700">
            <p>
              对于几个月才用一次、或者已经拥有主力机场但需要一条“防失联备用线路”的用户来说，按月重置的套餐会造成大量流量浪费，一次性不限时流量包是更合理的选择。在收录的 15 家中，共有 7 家提供一次性按量包，按每 GB 真实单价与入门门槛可分为三类：
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-stone-700">
              <li>
                <strong>极低入门门槛（¥39–¥48.88）：</strong>
                <a href="/reviews/huanquti" className="underline text-stone-900">环球梯</a> ¥39/30GB 永久备用包（¥1.30/GB）与<a href="/reviews/yunjiexian" className="underline text-stone-900">云界线</a> ¥48.88/50GB 不限时包（¥0.98/GB），试错成本最低。
              </li>
              <li>
                <strong>中坚性价比（¥0.60–¥0.99/GB）：</strong>
                <a href="/reviews/guangsuyun" className="underline text-stone-900">光速云</a>「致敬斯诺克 147 永久 C 套餐」¥147 给到 247GB（折合 <strong>¥0.60/GB</strong>，全节点 1x 倍率且不限设备），是本次比价中单价最低的永久流量包；神行加速（100GB ¥99 / 333GB ¥298 / 555GB ¥489）与榴莲云（100GB ¥99 / 500GB ¥498）也稳定在 ¥0.88–¥1.00/GB。
              </li>
              <li>
                <strong>有效期避坑提醒：</strong>
                购买前务必看清是否真的“永久有效”。例如环球梯的 80GB 随行包（¥86）与 400GB 灵活包（¥299）均明确标注<strong>自购买之日起 365 天内有效（到期作废）</strong>，只有其 ¥39 备用包与 ¥688 海量包为无固定到期周期。
              </li>
            </ul>
          </div>
        </section>

        <section id="decision-guide" className="space-y-4 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            五、四类典型用户选型决策建议
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-stone-700">
            <p>
              <strong>1. 轻度应急 / 已有主力需备用：</strong>优先看环球梯（¥39/30GB 永久包）、云界线（¥48.88/50GB 不限时）或光速云（¥147/247GB 永久包）。
            </p>
            <p>
              <strong>2. 个人日常主力（100GB–150GB/月）：</strong>优先用 8 折券月付试水神行加速（sx0077）、环球梯（HQ66）、暮光加速（mm88）或大佬云（dly88），实测一周后再决定是否续费。
            </p>
            <p>
              <strong>3. 家庭多设备共用 / 开发者多终端：</strong>重点关注明确标注“不限设备”且“1x 倍率”的服务，例如光速云、飞V、灵动云、隐形人、梯子云与暮光加速，避免同时在线设备数超限被挤下线。
            </p>
            <p>
              <strong>4. 重度 4K 流媒体 / 大文件同步（500GB–1.8TB/月）：</strong>可对比榴莲云（大黑刺 800GB/月）、环球梯（极客 1.2TB/月）、飞V（商业 1.8TB/月）与隐形人（钻石穹顶 1.6TB/月）。
            </p>
          </div>
        </section>

        <section id="compare-faq" className="space-y-3 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            六、比价常见误区与核验说明（FAQ）
          </h2>
          <div className="space-y-2">
            <details className="group rounded-xl border border-stone-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
                <span>为什么部分机场的“待核验”字段没有填 0 或直接写不支持？</span>
                <ChevronDown className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180" strokeWidth={1.25} />
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                本站严格执行数据诚实度规范，未核实到公开资料的字段统一标注“待核验”，绝不以 0 误导用户。详见{" "}
                <a href="/about" className="underline text-zinc-800">核验说明与方法论</a>。
              </p>
            </details>
            <details className="group rounded-xl border border-stone-200 bg-white p-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-stone-900">
                <span>买好套餐后，客户端连不上或网页打不开怎么办？</span>
                <ChevronDown className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180" strokeWidth={1.25} />
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                请先核对系统时间误差是否小于 60 秒，并确认客户端处于“规则模式（Rule）”。完整排查步骤见{" "}
                <a href="/guides#error-table" className="underline text-zinc-800">高频报错速查表</a>。
              </p>
            </details>
          </div>
        </section>
      </article>

      <aside className="hidden lg:block">
        <div className="sticky top-20 rounded-2xl border border-stone-200 bg-white p-4 space-y-3">
          <div className="text-xs font-medium text-stone-600">比价总表目录</div>
          <nav aria-label="比价总表目录" className="space-y-1">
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


