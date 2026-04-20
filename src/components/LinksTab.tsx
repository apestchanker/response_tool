import { useState } from "react";
import { ExternalLink, Copy, Check } from "lucide-react";

interface LinkItem {
  label: string;
  url: string;
}

interface LinkSection {
  title: string;
  emoji: string;
  links: LinkItem[];
}

const sections: LinkSection[] = [
  {
    title: "General",
    emoji: "🌐",
    links: [
      { label: "Midnight Network", url: "https://midnight.network/" },
      { label: "Midnight Foundation", url: "https://midnight.foundation/" },
      { label: "Mission", url: "https://midnight.network/about" },
      { label: "Whitepaper", url: "https://midnight.network/whitepaper" },
      { label: "Block Explorer", url: "https://midnightexplorer.com/" },
    ],
  },
  {
    title: "Support",
    emoji: "🛟",
    links: [
      { label: "Discourse Forum (Technical Questions)", url: "https://forum.midnight.network/c/technical-questions/5" },
    ],
  },
  {
    title: "Developer Resources",
    emoji: "💻",
    links: [
      { label: "GitHub", url: "https://github.com/orgs/midnightntwrk" },
      { label: "Developer Hub", url: "https://midnight.network/developer-hub" },
      { label: "Documentation", url: "https://docs.midnight.network/" },
      { label: "FAQ's", url: "https://docs.midnight.network/troubleshoot/faq" },
      { label: "Academy", url: "https://academy.midnight.network/" },
      { label: "Testnet Faucet", url: "https://faucet.preprod.midnight.network/" },
    ],
  },
  {
    title: "Socials & Discussions",
    emoji: "💬",
    links: [
      { label: "Discord", url: "https://discord.com/invite/midnightnetwork" },
      { label: "X (Twitter) – Midnight Network", url: "https://x.com/MidnightNtwrk" },
      { label: "X (Twitter) – Midnight Foundation", url: "https://x.com/midnightfdn" },
      { label: "YouTube", url: "https://www.youtube.com/@midnight.network" },
      { label: "Telegram", url: "https://t.me/Midnight_Network_Official" },
      { label: "Reddit", url: "https://www.reddit.com/r/Midnight/" },
      { label: "Blog", url: "https://docs.midnight.network/blog" },
      { label: "LinkedIn", url: "https://www.linkedin.com/showcase/midnight-ntwrk/" },
    ],
  },
  {
    title: "Exchanges & DeFi",
    emoji: "📊",
    links: [
      { label: "CEX's", url: "https://midnight.network/ecosystem-catalog?tag=exchange" },
      { label: "DEX's", url: "https://midnight.network/ecosystem-catalog?tag=exchange&tag=defi" },
    ],
  },
  {
    title: "Wallets & Tools",
    emoji: "👛",
    links: [
      { label: "Midnight-Supported Wallets", url: "https://midnight.network/ecosystem-catalog?tag=wallet" },
      { label: "DUST Generator (Nethermind)", url: "https://midnight-dust-mainnet.nethermind.io/" },
    ],
  },
  {
    title: "NIGHT Token",
    emoji: "🌙",
    links: [
      { label: "NIGHT Redemption Guide (Glacier Drop / Scavenger Mine)", url: "https://www.midnight.gd/news/night-redemption-portal-now-live" },
      { label: "Redemption & Thawing Process Blog", url: "https://www.midnight.gd/news/night-redemption-portal-now-live" },
    ],
  },
  {
    title: "Community & Programs",
    emoji: "🤝",
    links: [
      { label: "Zealy Questboard", url: "https://zealy.io/cw/midnightnetwork/questboard" },
      { label: "Nightforce Ambassador Program", url: "https://midnight.network/nightforce-ambassador-program" },
      { label: "Newsletter", url: "https://midnight.network/newsletter" },
      { label: "Contact the Team", url: "https://midnight.network/contact" },
    ],
  },
];

const LinksTab = () => {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const handleCopy = async (url: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  return (
    <div className="space-y-4">
      {sections.map((section) => (
        <div
          key={section.title}
          className="rounded-xl border border-border bg-card p-5"
        >
          <h3 className="mb-3 font-display text-base font-semibold text-foreground">
            {section.emoji} {section.title}
          </h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {section.links.map((link) => (
              <div
                key={link.url}
                className="group flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground transition-all hover:border-primary/40 hover:shadow-[0_0_15px_-5px_hsl(var(--primary)/0.15)]"
              >
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 truncate hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
                <div className="ml-auto flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={(e) => handleCopy(link.url, e)}
                    className={`rounded-md p-1.5 transition-all ${
                      copiedUrl === link.url
                        ? "text-green-400"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                    title="Copy link"
                  >
                    {copiedUrl === link.url ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default LinksTab;
