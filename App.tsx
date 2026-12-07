import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { ComparePage } from "./pages/ComparePage";
import { ReviewPage } from "./pages/ReviewPage";
import { GuidesPage } from "./pages/GuidesPage";
import { GuideDetailPage } from "./pages/GuideDetailPage";
import { ToolsPage } from "./pages/ToolsPage";
import { AboutPage } from "./pages/AboutPage";
import { NotFoundPage } from "./pages/NotFoundPage";

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath }: AppProps) {
  const rawPath =
    initialPath ??
    (typeof window !== "undefined" ? window.location.pathname : "/");
  const path = rawPath.replace(/\/+$/, "") || "/";

  let content = <NotFoundPage />;
  if (path === "/") {
    content = <HomePage />;
  } else if (path === "/compare") {
    content = <ComparePage />;
  } else if (path === "/tools") {
    content = <ToolsPage />;
  } else if (path === "/guides") {
    content = <GuidesPage />;
  } else if (path.startsWith("/guides/")) {
    const slug = path.replace("/guides/", "");
    content = <GuideDetailPage slug={slug} />;
  } else if (path === "/about") {
    content = <AboutPage />;
  } else if (path.startsWith("/reviews/")) {
    const slug = path.replace("/reviews/", "");
    content = <ReviewPage slug={slug} />;
  }

  return <Layout currentPath={path}>{content}</Layout>;
}

