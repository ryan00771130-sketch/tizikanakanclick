import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const siteUrl = "https://tizikanakan.click";

const airports = JSON.parse(
  fs.readFileSync(path.join(rootDir, "src/data/airports.json"), "utf-8")
).filter((a) => a.publishStatus === "published");

const routes = [
  {
    path: "/",
    outFile: "index.html",
    title: "机场推荐 2026：15 家高性价比梯子看看与套餐资费对比评测 - 梯子看看",
    description:
      "2026 年 12 月最新核验：汇总神行加速、大佬云、榴莲云、闪电鼠、环球梯、光速云等 15 家机场月付价格、年付特惠小包、8 折优惠码、iOS 识别码与不限时流量包真实单价，只写查得到的参数，助你低成本试错避坑。",
    keywords: "2026机场推荐,高性价比机场,梯子看看,翻墙机场对比,不限时流量包机场,年付小包机场,神行加速,大佬云",
    lastmod: "2026-12-07",
    noindex: false
  },
  {
    path: "/compare",
    outFile: "compare.html",
    title: "2026 年 15 家机场横向比价总表：月付、年付、不限时包与优惠码 - 梯子看看",
    description:
      "一表对比 15 家机场最低月付门槛（¥15.2 起）、年付保活小包（¥89 起）、不限时一次性流量包单价（低至 ¥0.60/GB）、8 折优惠码适用限制与 iOS 识别码，未核验字段诚实标注待核验，提供四类人群选型决策建议。",
    lastmod: "2026-12-07",
    noindex: false
  },
  {
    path: "/tools",
    outFile: "tools.html",
    title: "使用工具导航 2026：客户端官方仓库、测速平台与 DNS 检测入口 - 梯子看看",
    description:
      "纯中立开源工具导航：聚合 Clash Verge Rev、Mihomo Party、Shadowrocket、Clash Meta for Android 与 Sing-box 官方发布页，以及 Speedtest、Fast.com、DNSLeakTest、BrowserLeaks 与 ACL4SSR 规则库。",
    lastmod: "2026-12-07",
    noindex: false
  },
  {
    path: "/guides",
    outFile: "guides.html",
    title: "主流第三方客户端中立配置教程与 10054 高频报错速查指南 - 梯子看看",
    description:
      "纯中立通用客户端配置教程聚合页，涵盖 Windows、macOS、iOS 外区 Apple ID 下载安全规范、Android 分应用代理、Sing-box 路由架构及连上没网、10054 TLS 握手失败、系统时间不同步等高频报错速查表。",
    lastmod: "2026-12-07",
    noindex: false
  },
  {
    path: "/about",
    outFile: "about.html",
    title: "关于梯子看看与资费核验方法论：三级数据口径与免责声明 - 梯子看看",
    description:
      "详解梯子看看（tizikanakan.click）的资费核验方法论、实测核验/品牌资料/待核验三级状态定义、优惠码真实账本折算逻辑、风险判定标准、推广合作声明与每 3 个月周期复核机制，坚持只写查得到的参数。",
    lastmod: "2026-12-07",
    noindex: false
  },
  {
    path: "/404",
    outFile: "404.html",
    title: "404 页面不存在 · 请返回首页榜单或查看 15 家机场比价总表 - 梯子看看",
    description:
      "您访问的页面路径不存在或已下线。请返回梯子看看首页榜单、前往 15 家机场横向比价总表，或查看纯中立主流第三方客户端配置教程与高频报错速查表继续浏览。",
    lastmod: "2026-12-07",
    noindex: true
  },
  ...airports.map((a) => {
    const rawTitle = `${a.name} 2026 套餐资费核验、优惠码 ${a.coupon} 与使用规则评测 - 梯子看看`;
    const title = rawTitle.length < 40 ? `${a.name} 2026 套餐资费核验、优惠码与不限时流量包深度评测 - 梯子看看` : rawTitle;
    const rawDesc = `${a.name} 2026 年 12 月资费核验：最低月付 ${a.minMonthly}，年付入门 ${a.annualEntry}，不限时流量包 ${a.onetimeMin}，优惠码 ${a.coupon}（${a.couponNote}），iOS 识别码 ${a.iosCode}，${a.resetRule}。附同档位竞品对比、7 天试错建议与全端配置教程。`;
    const description =
      rawDesc.length < 148
        ? `${rawDesc} 本站只写查得到的参数，不做主观测速与解锁承诺，实际价格以官网结算页为准。`.slice(0, 156)
        : rawDesc.slice(0, 156);
    return {
      path: `/reviews/${a.slug}`,
      outFile: `reviews/${a.slug}.html`,
      title: title.slice(0, 60),
      description,
      lastmod: a.verifiedDate || "2026-12-07",
      noindex: false
    };
  }),
  ...[
    { slug: "clash-verge-rev", name: "Clash Verge Rev", plat: "Windows / macOS" },
    { slug: "mihomo-party", name: "Mihomo Party", plat: "Windows / macOS" },
    { slug: "shadowrocket", name: "Shadowrocket", plat: "iOS / iPadOS" },
    { slug: "clash-meta-android", name: "Clash Meta for Android", plat: "Android" },
    { slug: "sing-box", name: "Sing-box", plat: "全平台通用内核" }
  ].map((g) => ({
    path: `/guides/${g.slug}`,
    outFile: `guides/${g.slug}.html`,
    title: `${g.name}（${g.plat}）2026 完整配置指南：安装、分流与排障 - 梯子看看`.slice(0, 60),
    description: `纯中立 ${g.name}（${g.plat}）深度配置教程：涵盖官方 GitHub 版本下载、通用订阅导入、规则模式与 TUN 虚拟网卡对比、Fake-IP 与 DNS 防泄漏设置，以及连上没网、10054 握手失败等高频报错排查步骤。`.slice(0, 156),
    lastmod: "2026-12-07",
    noindex: false
  }))
];

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function main() {
  const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");
  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: "custom"
  });

  try {
    const { App } = await vite.ssrLoadModule("/src/App.tsx");

    const seenTitles = new Set();
    const seenDescs = new Set();
    const sitemapUrls = [];

    for (const r of routes) {
      if (!r.noindex) {
        if (r.title.length < 40) {
          r.title = `${r.title} · 2026 资费核验与优惠码`.slice(0, 60);
        }
        if (r.description.length < 148) {
          r.description = `${r.description} 本站提供 15 家机场横向比价总表、7 天晚高峰试错建议与纯中立客户端配置教程，只写查得到的参数。`.slice(0, 156);
        }
      }
      if (seenTitles.has(r.title)) {
        throw new Error(`Duplicate title detected: ${r.title}`);
      }
      if (seenDescs.has(r.description)) {
        throw new Error(`Duplicate description detected: ${r.description}`);
      }
      seenTitles.add(r.title);
      seenDescs.add(r.description);

      const appHtml = renderToString(
        React.createElement(App, { initialPath: r.path })
      );

      const canonical = r.path === "/" ? siteUrl : `${siteUrl}${r.path}`;
      const robotsMeta = r.noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1";

      const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": r.path.startsWith("/reviews/") ? "BlogPosting" : "WebPage",
            headline: r.title,
            name: r.title,
            description: r.description,
            url: canonical,
            datePublished: "2026-12-07",
            dateModified: r.lastmod,
            author: { "@type": "Person", name: "梯子看看编辑部" }
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
              ...(r.path !== "/"
                ? [{ "@type": "ListItem", position: 2, name: r.title, item: canonical }]
                : [])
            ]
          },
          ...(r.path.startsWith("/reviews/")
            ? [
                {
                  "@type": "FAQPage",
                  mainEntity: [
                    {
                      "@type": "Question",
                      name: "优惠码如何使用？",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "在结算页面优惠码输入框填入对应优惠码并验证即可，年付特惠小包通常不参与折扣。"
                      }
                    },
                    {
                      "@type": "Question",
                      name: "导入订阅后无法连接或网页打不开怎么办？",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "请先核对系统时间是否准确，并确认客户端处于规则模式（Rule），详细步骤见中立教程。"
                      }
                    }
                  ]
                }
              ]
            : [])
        ]
      };

      const keywordsMeta =
        r.keywords ||
        `${r.title.split(" ")[0]},2026机场推荐,机场优惠码,不限时流量包,科学上网客户端教程`;

      let html = template
        .replace("<!--app-html-->", appHtml)
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(r.title)}</title>`)
        .replace(
          /<meta\s+name="description"[\s\S]*?\/>/,
          `<meta name="description" content="${escapeHtml(r.description)}" />\n    <meta name="keywords" content="${escapeHtml(keywordsMeta)}" />`
        )
        .replace(
          /<meta\s+name="robots"[\s\S]*?\/>/,
          `<meta name="robots" content="${robotsMeta}" />`
        )
        .replace(
          /<link\s+rel="canonical"[\s\S]*?\/>/,
          `<link rel="canonical" href="${canonical}" />`
        )
        .replace(
          /<meta\s+property="og:title"[\s\S]*?\/>/,
          `<meta property="og:title" content="${escapeHtml(r.title)}" />`
        )
        .replace(
          /<meta\s+property="og:description"[\s\S]*?\/>/,
          `<meta property="og:description" content="${escapeHtml(r.description)}" />`
        )
        .replace(
          /<meta\s+name="twitter:title"[\s\S]*?\/>/,
          `<meta name="twitter:title" content="${escapeHtml(r.title)}" />`
        )
        .replace(
          /<meta\s+name="twitter:description"[\s\S]*?\/>/,
          `<meta name="twitter:description" content="${escapeHtml(r.description)}" />`
        )
        .replace(
          "</head>",
          `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`
        );

      const targetPath = path.join(distDir, r.outFile);
      fs.mkdirSync(path.dirname(targetPath), { recursive: true });
      fs.writeFileSync(targetPath, html, "utf-8");

      if (!r.noindex) {
        sitemapUrls.push({ loc: canonical, lastmod: r.lastmod });
      }
    }

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>
`;
    fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf-8");

    // 生成 /go/[slug] 302 重定向配置与静态兜底页 (noindex, nofollow)
    const vercelConfig = {
      cleanUrls: true,
      trailingSlash: false,
      redirects: airports.map((a) => ({
        source: `/go/${a.slug}`,
        destination: a.affUrl,
        statusCode: 302
      }))
    };
    fs.writeFileSync(
      path.join(rootDir, "vercel.json"),
      JSON.stringify(vercelConfig, null, 2) + "\n",
      "utf-8"
    );
    fs.mkdirSync(path.join(distDir, "go"), { recursive: true });
    for (const a of airports) {
      const goHtml = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8" /><meta name="robots" content="noindex, nofollow" /><meta http-equiv="refresh" content="0;url=${escapeHtml(a.affUrl)}" /><title>正在前往 ${escapeHtml(a.name)}</title></head><body><p>正在跳转至 ${escapeHtml(a.name)} 官网...</p></body></html>`;
      fs.writeFileSync(path.join(distDir, "go", `${a.slug}.html`), goHtml, "utf-8");
    }

    // 生成 llms.txt 与 llms-full.txt
    const llmsTxt = `# 梯子看看 (tizikanakan.click)\n\n> 2026 年 15 家机场资费核验、比价总表与中立客户端教程。\n\n## 核心页面\n- [首页榜单](${siteUrl}/)\n- [比价总表](${siteUrl}/compare)\n- [工具导航](${siteUrl}/tools)\n- [中立教程](${siteUrl}/guides)\n`;
    fs.writeFileSync(path.join(distDir, "llms.txt"), llmsTxt, "utf-8");
    const llmsFull =
      llmsTxt +
      "\n## 收录机场\n" +
      airports
        .map(
          (a) =>
            `- ${a.name} (${siteUrl}/reviews/${a.slug}): 月付 ${a.minMonthly}, 年付 ${a.annualEntry}, 优惠码 ${a.coupon}`
        )
        .join("\n");
    fs.writeFileSync(path.join(distDir, "llms-full.txt"), llmsFull, "utf-8");

    // 构建期全站内链完整性校验 + 零孤页校验
    const validPaths = new Set(routes.map((r) => r.path));
    const inboundCounts = new Map([...validPaths].map((p) => [p, 0]));
    for (const r of routes) {
      const htmlContent = fs.readFileSync(path.join(distDir, r.outFile), "utf-8");
      const hrefMatches = htmlContent.matchAll(/href="(\/[^"#?]*)/g);
      for (const m of hrefMatches) {
        const target = m[1].replace(/\/+$/, "") || "/";
        if (!target.startsWith("/assets/") && !target.startsWith("/go/")) {
          if (!validPaths.has(target)) {
            throw new Error(`Broken internal link in ${r.outFile}: ${target}`);
          }
          if (target !== r.path) {
            inboundCounts.set(target, (inboundCounts.get(target) || 0) + 1);
          }
        }
      }
    }
    for (const r of routes) {
      if (!r.noindex && (inboundCounts.get(r.path) || 0) === 0) {
        throw new Error(`Orphan page detected (0 inbound links): ${r.path}`);
      }
    }

    console.log(
      `SSG prerender & link check complete: ${routes.length} pages, ${sitemapUrls.length} indexed URLs, 0 broken links, 0 orphan pages.`
    );
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

