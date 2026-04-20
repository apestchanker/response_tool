import { type Category, categoryMeta } from "@/data/responses";

interface CategoryFilterProps {
  selected: Category | null;
  onSelect: (category: Category | null) => void;
  counts: Record<Category, number>;
}

const categories = Object.keys(categoryMeta) as Category[];

const CategoryFilter = ({ selected, onSelect, counts }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
          selected === null
            ? "border-primary/50 bg-primary/10 text-primary"
            : "border-border bg-secondary text-muted-foreground hover:border-primary/30 hover:text-foreground"
        }`}
      >
        All ({Object.values(counts).reduce((a, b) => a + b, 0)})
      </button>
      {categories.map((cat) => {
        const meta = categoryMeta[cat];
        return (
          <button
            key={cat}
            onClick={() => onSelect(selected === cat ? null : cat)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
              selected === cat
                ? "border-primary/50 bg-primary/10 text-primary"
                : "border-border bg-secondary text-muted-foreground hover:border-primary/30 hover:text-foreground"
            }`}
          >
            {meta.emoji} {meta.label} ({counts[cat] || 0})
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
