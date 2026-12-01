import { createFileRoute, Link } from "@tanstack/react-router";
import { AppTabs } from "@/components/bizspot/SiteHeader";
import { NoAnalysis, PageHeading } from "@/components/bizspot/ui";

export const Route = createFileRoute("/competitors")({
  head: () => ({ meta: [
    { title: "Competitor analysis — BizSpot" },
    { name: "description", content: "Competitor analysis on BizSpot." },
    { property: "og:title", content: "Competitor analysis — BizSpot" },
    { property: "og:description", content: "Competitor analysis on BizSpot." },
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
        <PageHeading eyebrow="BizSpot" title="Competitor analysis" />
        <NoAnalysis />
        <Link to="/explore" className="sr-only">Explore</Link>
      </div>
    </>
  );
}
