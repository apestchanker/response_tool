import { useState, useMemo } from "react";
import { Search, Moon, ChevronDown } from "lucide-react";
import { responses, categoryMeta, type Category } from "@/data/responses";
import ResponseCard from "@/components/ResponseCard";
import LinksTab from "@/components/LinksTab";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const categories = Object.keys(categoryMeta) as Category[];

const Index = () => {
  const [search, setSearch] = useState("");
  const [openCategories, setOpenCategories] = useState<Set<Category>>(
    new Set(categories)
  );

  const filtered = useMemo(() => {
    if (!search.trim()) return responses;
    const q = search.toLowerCase();
    return responses.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.response.toLowerCase().includes(q) ||
        r.tags.some((t) => t.includes(q))
    );
  }, [search]);

  const grouped = useMemo(() => {
    const map = new Map<Category, typeof responses>();
    for (const r of filtered) {
      if (!map.has(r.category)) map.set(r.category, []);
      map.get(r.category)!.push(r);
    }
    return map;
  }, [filtered]);

  // Links section should always show (not filtered by search)
  const linksMatchesSearch = useMemo(() => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return "links".includes(q) || "resources".includes(q);
  }, [search]);

  const toggleCategory = (cat: Category) => {
    setOpenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  const toggleAll = () => {
    const allOpen = categories.every((c) => openCategories.has(c));
    setOpenCategories(allOpen ? new Set() : new Set(categories));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Moon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-foreground leading-tight">
                Midnight Discord Team Resource Tool
              </h1>
              <p className="text-[11px] text-muted-foreground">
                Alpha / Bravo Response Cheat Sheet
              </p>
            </div>
          </div>

          <div className="ml-auto flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search responses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-border bg-secondary py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filtered.length} response{filtered.length !== 1 ? "s" : ""} found
          </p>
          <button
            onClick={toggleAll}
            className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:border-primary/30 hover:text-foreground"
          >
            {categories.every((c) => openCategories.has(c))
              ? "Collapse All"
              : "Expand All"}
          </button>
        </div>

        <div className="space-y-3">
          {categories
            .filter((cat) => cat !== "links" && grouped.has(cat))
            .map((cat) => {
              const meta = categoryMeta[cat];
              const items = grouped.get(cat)!;
              const isOpen = openCategories.has(cat);

              return (
                <Collapsible
                  key={cat}
                  open={isOpen}
                  onOpenChange={() => toggleCategory(cat)}
                >
                  <CollapsibleTrigger className="flex w-full items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 text-left transition-all hover:border-primary/40">
                    <span
                      className={`inline-block h-3 w-3 shrink-0 rounded-full ${meta.colorClass}`}
                    />
                    <span className="text-base font-display font-semibold text-foreground">
                      {meta.emoji} {meta.label}
                    </span>
                    <span className="ml-1 rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {items.length}
                    </span>
                    <ChevronDown
                      className={`ml-auto h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-2 space-y-3 pl-0 sm:pl-4">
                    {items.map((r) => (
                      <ResponseCard key={r.id} response={r} />
                    ))}
                  </CollapsibleContent>
                </Collapsible>
              );
            })}

          {/* Links & Resources collapsible */}
          {linksMatchesSearch && (
            <Collapsible
              open={openCategories.has("links")}
              onOpenChange={() => toggleCategory("links")}
            >
              <CollapsibleTrigger className="flex w-full items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 text-left transition-all hover:border-primary/40">
                <span className="inline-block h-3 w-3 shrink-0 rounded-full bg-category-links" />
                <span className="text-base font-display font-semibold text-foreground">
                  🔗 Links & Resources
                </span>
                <ChevronDown
                  className={`ml-auto h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                    openCategories.has("links") ? "rotate-180" : ""
                  }`}
                />
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-2 pl-0 sm:pl-4">
                <LinksTab />
              </CollapsibleContent>
            </Collapsible>
          )}
        </div>

        {grouped.size === 0 && !linksMatchesSearch && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-3 text-4xl">🔍</div>
            <p className="text-sm text-muted-foreground">
              No responses found. Try a different search.
            </p>
          </div>
        )}

        <footer className="mt-12 border-t border-border pt-6 pb-8 text-center text-xs text-muted-foreground">
          🌙 One Team. One Dream. Midnight.
        </footer>
      </main>
    </div>
  );
};

export default Index;
