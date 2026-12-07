import { ArrowRight } from "lucide-react";
import { neutralGuides } from "../data/guides";

export function GuidesPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
          主流第三方客户端中立配置教程与高频报错速查
        </h1>
        <p className="text-sm text-stone-600">
          本板块为纯粹中立的通用技术文档，不包含任何商业服务推荐、优惠码或推广链接。官方安装包与检测工具请前往{" "}
          <a href="/tools" className="underline text-zinc-800">工具导航</a>。
        </p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        {neutralGuides.map((guide) => (
          <a
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 transition-all duration-200 ease-out hover:border-zinc-300 hover:bg-stone-50"
          >
            <div className="space-y-2">
              <span className="inline-block rounded-full border border-zinc-500/15 bg-stone-500/10 px-2.5 py-0.5 text-xs text-stone-600">
                {guide.platform}
              </span>
              <h2 className="text-base font-semibold text-stone-900 group-hover:text-stone-900">
                {guide.title}
              </h2>
              <p className="text-xs leading-relaxed text-stone-600">{guide.summary}</p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs text-stone-600 group-hover:text-stone-900">
              <span>阅读完整深度教程</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
            </div>
          </a>
        ))}
      </div>

      <section id="error-table" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold text-stone-900">
          高频报错速查表（连上没网 / 10054 / 时间不同步）
        </h2>
        <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table>
            <thead>
              <tr>
                <th>报错现象</th>
                <th>常见原因</th>
                <th>排查步骤</th>
              </tr>
            </thead>
            <tbody className="text-xs sm:text-sm text-stone-700">
              <tr>
                <td className="font-medium text-stone-900">连上节点但打不开网页</td>
                <td>系统代理未开启、浏览器扩展冲突或 DNS 污染</td>
                <td>检查客户端“系统代理”开关，关闭旧版浏览器代理插件，开启 TUN 模式测试。</td>
              </tr>
              <tr>
                <td className="font-medium text-stone-900">10054 / TLS 握手失败</td>
                <td>本地网络重置连接或系统时间误差过大</td>
                <td>同步操作系统时间（误差需小于 60 秒），更新订阅后切换其他地区节点。</td>
              </tr>
              <tr>
                <td className="font-medium text-stone-900">订阅导入失败或超时</td>
                <td>订阅链接被本地网络屏蔽或复制不完整</td>
                <td>核对链接首尾无多余空格，或先更新客户端至最新版本（见 <a href="/tools" className="underline text-stone-900">工具导航</a>）。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

