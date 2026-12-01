import { createFileRoute, Link } from "@tanstack/react-router";
import { AppTabs } from "@/components/bizspot/SiteHeader";
import { NoAnalysis, PageHeading } from "@/components/bizspot/ui";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({ meta: [
    { title: "How It Works — BizSpot" },
    { name: "description", content: "How It Works on BizSpot." },
    { property: "og:title", content: "How It Works — BizSpot" },
    { property: "og:description", content: "How It Works on BizSpot." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Page,
});

function Page() {
  return (
    <>
      <AppTabs />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <PageHeading eyebrow="BizSpot" title="How It Works" />
        <NoAnalysis />
        <Link to="/explore" className="sr-only">Explore</Link>
      </div>
    </>
  );
}
