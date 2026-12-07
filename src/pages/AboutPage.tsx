export function AboutPage() {
  const tocItems = [
    { id: "principles", label: "01. 核验原则", tag: "底线" },
    { id: "data-status", label: "02. 数据分级", tag: "口径" },
    { id: "pricing-audit", label: "03. 账本审计", tag: "单价" },
    { id: "risk-control", label: "04. 风险判定", tag: "避坑" },
    { id: "disclosure", label: "05. 推广声明", tag: "中立" },
    { id: "disclaimer", label: "06. 免责与更新", tag: "复核" }
  ];

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-8">
      <article className="space-y-10 min-w-0">
        <section className="space-y-4">
          <div className="text-xs text-zinc-500">
            <a href="/" className="hover:text-stone-700">首页</a> /{" "}
            <span className="text-stone-700">核验说明与方法论</span>
          </div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            关于梯子看看（tizikanakan.click）与资费核验方法论
          </h1>
          <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
            梯子看看是一个专注于跨境网络服务资费核验、套餐结构对比与通用客户端教程的独立信息站。我们坚持一条核心底线：<strong>只写查得到的参数，不编造主观跑分、测速截图与流媒体解锁承诺</strong>。
          </p>
        </section>

        <section id="principles" className="space-y-3 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            一、为什么坚持“只写查得到的参数，不做主观测速”？
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-stone-700">
            <p>
              在跨境网络服务评测领域，大量充斥着“晚高峰秒开 4K”“油管 30 万 Kbps”的单一测速截图。这类数据在工程上几乎没有跨地域参考价值：同一家服务商的同一台香港节点，在华南电信精品网、华北联通普通宽带以及高校校园网下的延迟与丢包率可能相差数倍；甚至同一条线路在工作日凌晨与周末晚 9 点的表现也完全不同。
            </p>
            <p>
              更重要的是，单次测速极易受到测试机房带宽、本地并发背景流量以及临时路由切换的影响。因此，本站明确放弃用主观打分或单次测速图来诱导下单，而是将全部精力投入到<strong>可被客观核验的事实</strong>上：套餐标称价格、月度流量配额、优惠码适用限制、不限时按量包单价、重置周期口径、并发设备数限制以及 iOS 端识别码等硬性参数。
            </p>
            <p>
              我们认为，帮助用户在付款前算清“真实每 GB 成本”和“隐藏限制条件”，比展示一张漂亮的测速图更能避免踩坑。对于实际网络兼容性，我们始终建议所有用户先购买最小月付档位，在自己日常使用的物理网络环境下连续观察一周。
            </p>
          </div>
        </section>

        <section id="data-status" className="space-y-4 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            二、数据来源与三级状态分级口径
          </h2>
          <p className="text-sm leading-relaxed text-stone-700">
            为了防止“未知字段填 0”或“未测字段写不支持”造成的误导，本站全站采用单一数据源（SSOT）管理 15 家收录服务商的档案，并对每项核心参数执行严格的三级状态标注：
          </p>
          <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
            <table>
              <thead>
                <tr>
                  <th>状态标识</th>
                  <th>数据来源与核验标准</th>
                  <th>页面展示规范</th>
                </tr>
              </thead>
              <tbody className="text-xs sm:text-sm text-stone-700">
                <tr>
                  <td className="font-medium text-stone-900">实测核验（measured）</td>
                  <td>由编辑部实际登录后台结算页核对过优惠码抵扣逻辑与实付金额。</td>
                  <td>直接展示核验日期与折后实付计算结果。</td>
                </tr>
                <tr>
                  <td className="font-medium text-stone-900">品牌资料显示（vendor）</td>
                  <td>来自服务商公开官网套餐页、公告频道或官方提供的公开活动说明。</td>
                  <td>显式标注“品牌资料显示”，提醒以官网结算页为准。</td>
                </tr>
                <tr>
                  <td className="font-medium text-stone-900">待核验（unverified）</td>
                  <td>尚未获取到完整公开资费、设备限制或重置规则的字段。</td>
                  <td>统一显示“待核验”，绝不以 0、无限制或不支持填充。</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="pricing-audit" className="space-y-3 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            三、真实账本审计：如何拆解优惠码与流量单价？
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-stone-700">
            <p>
              很多服务商在宣传时会突出“低至 ¥8/月”或“全场 8 折”，但实际下单时往往存在三类隐藏前提：第一，¥8/月通常是“年付特惠小包”（例如 ¥96/年、60GB/月），必须一次性支付全年费用，且<strong>绝大部分年付特惠版不参与任何 8 折优惠码</strong>；第二，部分 8 折优惠码明确限定“仅限月付”（如部分站点的首月折扣），季付、半年付或年付无法叠加；第三，不限时一次性流量包的单价差异极大，从 ¥0.60/GB 到 ¥1.34/GB 不等，且部分按量包设有 365 天有效期限制，并非真正的永久有效。
            </p>
            <p>
              为此，本站的 <a href="/compare" className="underline text-zinc-800">15 家机场比价总表</a> 与各家独立评测页均内置了透明的账本折算逻辑：将标称月付原价、优惠码折扣率与套餐流量配额直接换算为“优惠后月付实付”与“折后每 GB 单价”，让用户在对比不同档位时有统一的量化标尺。
            </p>
          </div>
        </section>

        <section id="risk-control" className="space-y-3 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            四、风险判定标准与新手避坑底线
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-stone-700">
            <p>
              在跨境网络服务行业，没有任何一家商业服务商能提供绝对的“永久稳定”保证。我们在核验过程中重点关注以下四类风险信号：一是“超低价无限流量”或“永久会员”宣传，这在带宽成本刚性的前提下通常意味着严重超售；二是强制要求一次性年付、不提供月付选项的套餐；三是完全不支持通用第三方客户端（如 Clash Verge Rev、Shadowrocket）、强迫安装闭源不明客户端的服务；四是公开资费信息长期缺失或频繁变更却无公告说明的站点。
            </p>
            <p>
              因此，无论某家服务商的账面性价比多高，本站的统一建议始终是：<strong>先月付、后年付；先试水、再主力</strong>。即使需要使用不限时流量包作为备用，也建议优先选择门槛较低的小额包验证可用性。
            </p>
          </div>
        </section>

        <section id="disclosure" className="space-y-3 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            五、推广合作声明与中立教程隔离铁律
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-stone-700">
            <p>
              本站首页榜单、比价总表与评测页中的“去官网”按钮部分带有推广合作参数（均严格标注 <code className="text-zinc-800">rel="sponsored nofollow noopener noreferrer"</code>）。如果您通过这些链接注册并购买套餐，本站可能会获得一定比例的推广佣金，用于维持域名、服务器与日常核验成本，<strong>您的实际付款价格与官方直接注册完全一致，不会有任何额外加价</strong>。
            </p>
            <p>
              同时，本站严格执行“教程与评测物理隔离”铁律：所有归属在 <a href="/guides" className="underline text-zinc-800">中立教程</a> 与 <a href="/tools" className="underline text-zinc-800">工具导航</a> 下的客户端配置文档、DNS 防泄漏指南与官方仓库链接，均保持 100% 纯净中立，绝不夹带任何商业机场名称、专属优惠码或推广外链。
            </p>
          </div>
        </section>

        <section id="disclaimer" className="space-y-3 scroll-mt-20">
          <h2 className="text-xl font-semibold text-stone-900">
            六、免责声明与周期复核机制
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-stone-700">
            <p>
              本站所有价格、优惠码与套餐规则均整理自各服务商公开信息，核验日期已标注于对应页面顶部。由于服务商可能随时调整套餐定价、下架特定优惠券或更改流量重置策略，最终交易条款请务必以各服务商官网结算页实时展示为准。
            </p>
            <p>
              本站承诺每 3 个月对全站收录的 15 家服务商进行一次实质性资料复核，并在发现价格变动、优惠码失效或入口变更时及时同步更新单页的 <code className="text-zinc-800">verifiedDate</code> 与站点地图时间戳。
            </p>
          </div>
        </section>
      </article>

      <aside className="hidden lg:block">
        <div className="sticky top-20 rounded-2xl border border-stone-200 bg-white p-4 space-y-3">
          <div className="text-xs font-medium text-stone-600">核验说明目录</div>
          <nav aria-label="核验说明目录" className="space-y-1">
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

