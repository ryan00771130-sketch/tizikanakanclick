export function NotFoundPage() {
  return (
    <div className="py-16 space-y-4">
      <h1 className="font-serif text-2xl font-semibold text-stone-900">404 · 页面不存在</h1>
      <p className="text-sm text-stone-600">
        您访问的路径不存在或已下线。请返回{" "}
        <a href="/" className="underline text-stone-900">
          新手百科首页
        </a>{" "}
        或查看{" "}
        <a href="/compare" className="underline text-stone-900">
          比价总表
        </a>
        。
      </p>
    </div>
  );
}
