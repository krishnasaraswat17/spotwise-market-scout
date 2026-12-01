import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "BizSpot — Find the Right Place to Start Your Business" },
    { name: "description", content: "Discover competitors, analyse business locations and explore rental insights." },
    { property: "og:title", content: "BizSpot" },
    { property: "og:description", content: "Find the right place to start your business." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  return (
    <section className="dot-grid">
      <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
        <p className="text-sm font-semibold text-accent">Find the Right Place to Start Your Business.</p>
        <h1 className="mt-4 text-4xl font-bold sm:text-6xl">Find the Perfect Location for Your Business.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          Discover competitors, analyse business locations and explore rental insights before investing in your next business.
        </p>
        <Link to="/explore" className="mt-8 inline-flex h-12 items-center rounded-lg bg-accent px-6 font-semibold text-accent-foreground hover:bg-accent/90">
          Analyse a location
        </Link>
      </div>
    </section>
  );
}
