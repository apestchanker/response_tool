import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { type ModResponse, categoryMeta } from "@/data/responses";

interface ResponseCardProps {
  response: ModResponse;
}

const ResponseCard = ({ response }: ResponseCardProps) => {
  const [copied, setCopied] = useState(false);
  const meta = categoryMeta[response.category];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(response.response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/40 hover:shadow-[0_0_20px_-5px_hsl(var(--primary)/0.15)]">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${meta.colorClass}`}
          />
          <h3 className="truncate font-display text-base font-semibold text-foreground">
            {response.title}
          </h3>
        </div>
        <button
          onClick={handleCopy}
          className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
            copied
              ? "border-success/40 bg-success/10 text-success"
              : "border-border bg-secondary text-muted-foreground hover:border-primary/40 hover:text-primary"
          }`}
        >
          {copied ? (
            <span className="flex items-center gap-1.5">
              <Check className="h-3 w-3" /> Copied
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              <Copy className="h-3 w-3" /> Copy
            </span>
          )}
        </button>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
          {meta.emoji} {meta.label}
        </span>
      </div>

      <pre className="whitespace-pre-wrap font-display text-sm leading-relaxed text-muted-foreground">
        {response.response}
      </pre>

      {response.note && (
        <div className="mt-3 rounded-lg border border-warning/20 bg-warning/5 px-3 py-2 text-xs text-warning">
          💡 {response.note}
        </div>
      )}
    </div>
  );
};

export default ResponseCard;
