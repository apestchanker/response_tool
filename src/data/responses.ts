export type Category =
  | "welcome"
  | "conduct"
  | "taboo"
  | "members"
  | "recruits"
  | "alpha"
  | "dev"
  | "communities"
  | "links";

export interface ModResponse {
  id: string;
  title: string;
  category: Category;
  tags: string[];
  response: string;
  note?: string;
}

export const categoryMeta: Record<Category, { label: string; emoji: string; colorClass: string }> = {
  welcome: { label: "Welcome", emoji: "👋", colorClass: "bg-category-welcome" },
  conduct: { label: "Code of Conduct", emoji: "📋", colorClass: "bg-category-conduct" },
  taboo: { label: "Taboo Topics", emoji: "🚫", colorClass: "bg-category-taboo" },
  members: { label: "Members", emoji: "👥", colorClass: "bg-category-members" },
  recruits: { label: "Recruits", emoji: "🌙", colorClass: "bg-category-recruits" },
  alpha: { label: "Alpha", emoji: "⚡", colorClass: "bg-category-alpha" },
  dev: { label: "Developer", emoji: "💻", colorClass: "bg-category-dev" },
  communities: { label: "Communities", emoji: "🌍", colorClass: "bg-category-communities" },
  links: { label: "Links & Resources", emoji: "🔗", colorClass: "bg-category-links" },
};

export const responses: ModResponse[] = [
  {
    id: "welcome-discord",
    title: "Welcome to Midnight Discord",
    category: "welcome",
    tags: ["welcome", "intro", "new member", "onboarding"],
    response: `Welcome to the official Midnight Network discord!

To get started, please take a moment to review our code of conduct server rules https://discord.com/channels/1165826384975908924/1396601294528970762

Need support? Have a question? Explore the official Midnight Network forums for answers to commonly asked questions and discussions.

Resources: We'll be posting and updating all official links to keep you informed. All resources can be found in Server Guide #Server

Roles: For details about self-assignable Discord roles, head to #Channels Channels & Roles

Chat: For casual conversations and discussions about Midnight Network, join us in https://discord.com/channels/1165826384975908924/1165826384975908927`,
  },
  {
    id: "safety-warning",
    title: "Discord Safety / Scam Warning",
    category: "welcome",
    tags: ["safety", "scam", "dm", "security", "spam"],
    response: `⚠️ Important Discord Safety:

Scams or spam: If you encounter any scams or spam, please help us maintain a safe environment by creating a ticket in 🚨 | #report-spam-and-scam

Official Team: Team members (including official mods) will have purple names. Community Mods have green names.

We will never DM you: No one from the official Midnight team will ever ask you to make or accept a friend request or connect via direct message in order to provide support.

No one at Midnight will ever ask you to:
• Provide passwords, login credentials or other types of sign-in information
• Install software on your device or request remote access
• Ask you to send funds to an address
• Share your wallet seed

If anyone makes these requests, please let us know in 🚨 | #report-spam-and-scam`,
  },
  {
    id: "intro-channel-welcome",
    title: "Introduction Channel Welcome + Ambassador Invite",
    category: "welcome",
    tags: ["intro", "introduction", "welcome", "ambassador"],
    response: `Welcome to the Midnight Discord. Please introduce yourselves in the #chat-general https://discord.com/channels/1165826384975908924/1165826384975908927 . Cant wait to meet everyone there. If your interested in joining the Midnight Ambassador program, please click here https://mpc.midnight.network/midnight-ambassador`,
  },
  {
    id: "code-of-conduct",
    title: "Code of Conduct Summary",
    category: "conduct",
    tags: ["rules", "conduct", "behavior", "guidelines"],
    response: `Code of Conduct and Server Rules — Members must conform and agree to the following:

• Respectful Behavior: Treat all members with respect. Harassment, witch hunting, sexism, racism, and hate speech will not be tolerated.
• Content Guidelines: Avoid sharing age-restricted, obscene, or disturbing content.
• Confidential Information: Never share private keys, seed phrases, or confidential information.
• On-Topic Conversations: Keep discussions relevant to the respective channels.
• Self-Promotion: No spam or excessive self-promotion without staff permission.
• Price Discussion: Refrain from discussing price movements, selling points, or trading of any tokens/assets.
• Reward Programs: Avoid soliciting or discussing loyalty, points/xp-based, or similar reward programs.
• Filter Avoidance: Do not attempt to bypass filters.
• Follow Discord's ToS: All users must adhere to Discord's Terms of Service and Community Guidelines.
• No one from Midnight will DM you first. If someone does, assume it's a scam and report it.

Consequences: Failure to comply may result in mute/kick/ban. Malicious attacks and impersonations = INSTANT BAN.`,
  },
  {
    id: "price-discussion",
    title: "Price Discussion Redirect",
    category: "taboo",
    tags: ["price", "token", "trading", "chart", "market"],
    response: `As Nightforce members, we avoid price discussions. Price talk tends to attract the wrong crowd and can pull focus away from the mission.

Midnight is about building trust, privacy, and real-world infrastructure — not chart watching or giving financial advice.

Our role is to educate, onboard, and highlight what actually matters: programmable privacy, selective disclosure, compliance without data leaks, and real usability.

Price will do what price does. Our job is to make sure the foundation is strong so when adoption comes, it actually lasts.`,
    note: "If price talk continues, politely redirect to https://t.me/MidnightAfterDark",
  },
  {
    id: "price-redirect-gentle",
    title: "Gentle Price Talk Redirect",
    category: "taboo",
    tags: ["price", "redirect", "gentle"],
    response: `"I get where you're coming from. A lot of people are curious about that. But as Nightforce members, we follow a Code of Conduct that keeps us out of price discussions."

👉 "There are designated channels for price talk such as https://t.me/MidnightAfterDark, you'll get price conversation there."`,
    note: "Keep it respectful. If they get aggressive, call a MOD.",
  },
  {
    id: "toxic-behavior",
    title: "Toxic Behavior / Hate Speech",
    category: "taboo",
    tags: ["toxic", "hate speech", "inflammatory", "harassment"],
    response: `Anyone who engages in hate speech or inflammatory behavior will have their posting access restricted, and continued violations will result in a permanent ban.

Please do not respond to inflammatory messages. Responding often escalates the situation and complicates moderation.

Those who choose to engage with or amplify harmful comments will also face moderation actions, including temporary posting restrictions.

If you encounter problematic content, please flag it to the moderation team instead of replying. This helps us take swift, appropriate action.`,
    note: "Don't engage directly with toxic users — get Mod help.",
  },
  {
    id: "ambassador-application",
    title: "Ambassador Program Application (Group)",
    category: "members",
    tags: ["ambassador", "application", "program", "apply"],
    response: `If any of you are interested in the Midnight Ambassadors program, fill out this form: https://mpc.midnight.network/midnight-ambassador`,
  },
  {
    id: "ambassador-application-single",
    title: "Ambassador Program Application (Individual)",
    category: "members",
    tags: ["ambassador", "application", "program", "apply", "single"],
    response: `If you are interested in the Midnight Ambassadors program, fill out this form: https://mpc.midnight.network/midnight-ambassador`,
  },
  {
    id: "ambassador-not-accepted",
    title: "Ambassador Program — Not Accepted Yet",
    category: "members",
    tags: ["ambassador", "rejected", "waiting", "application"],
    response: `Thank you for applying to the Ambassador Program, the team appreciates it! Applications are reviewed in batches, so responses might get a bit delayed depending on the volume.

Remember: the ambassador program is continual, if anyone misses out moving to a new level, they will remain in the current level and can try again.`,
  },
  {
    id: "what-is-midnight",
    title: "What is Midnight? / Learn About Midnight",
    category: "members",
    tags: ["midnight", "learn", "about", "info", "overview"],
    response: `Hi, you can read all about Midnight in this breakdown here:
https://coinmarketcap.com/academy/article/midnight-compliance-ready-privacy-first-blockchain

In short: Midnight is a privacy-focused blockchain using zero-knowledge proofs (ZKPs) with key differentiators:

• Selective Disclosure: Compliance-friendly privacy — prove facts without revealing underlying data
• Dual Token Model: NIGHT token generates DUST (shielded resource for fees)
• Hybrid State: Public + private state for balanced transparency/confidentiality
• Programmability: Build DApps using the Compact smart contract language

Recommended Reading: https://docs.midnight.network/what-is-midnight`,
  },
  {
    id: "claim-night-tokens",
    title: "How to Claim NIGHT Tokens",
    category: "members",
    tags: ["night", "tokens", "claim", "glacier", "redemption"],
    response: `Here's the official guide for the redemption of the $NIGHT token if you participated in the Glacier Drop and/or the Scavenger Mine:

https://www.midnight.gd/news/night-redemption-portal-now-live`,
  },
  {
    id: "zealy-quest",
    title: "New Zealy Quest?",
    category: "recruits",
    tags: ["zealy", "quest", "task", "missions"],
    response: `You can find out about all the recruits new Zealy quest in the recruit announcement tab:
https://discordapp.com/channels/1165826384975908924/1448357520380002375`,
  },
  {
    id: "zealy-questboard",
    title: "Zealy Questboard — Learn & Earn",
    category: "recruits",
    tags: ["zealy", "questboard", "learn", "rewards", "ecosystem", "resources"],
    response: `🧠 Zealy Questboard – Complete quests and learn about the ecosystem while earning rewards.

https://zealy.io/cw/midnightnetwork/questboard

These resources are the best way to get familiar with the Midnight ecosystem.`,
  },
  {
    id: "what-do-recruits-do",
    title: "What Do I Do as a Recruit?",
    category: "recruits",
    tags: ["recruit", "role", "what to do", "mission"],
    response: `Your main goal as a recruit is to stay active and engaged. Complete your Zealy quests, and connect with the community across Discord, X, YouTube, Reddit, and other platforms.

Be sure to check your Recruit Announcement page regularly for updates, and use the Events tab to find your local time for the Friday meeting call.

Most importantly, stay positive and follow the Midnight Discord Code of Conduct — we're here to build a strong, welcoming community together.`,
  },
  {
    id: "when-rewards",
    title: "When Rewards? / Reward Expectations",
    category: "recruits",
    tags: ["rewards", "perks", "benefits", "when"],
    response: `As a Nightforce Recruit this is the beginning of your journey, through the recruit process you will prove yourself as an engaged passionate community member and learn the foundations of how to be a good ambassador.

If you are a successful recruit you will then be invited to join the next level of the program Nightforce Alpha — at this stage and beyond there are a variety of perks such as bespoke merch, access to private information, invitations to private events, spot prizes and bounty programs.

The highest rank are the Nightforce Leaders.`,
  },
  {
    id: "no-promotion-letter",
    title: "Didn't Receive Promotion Letter",
    category: "recruits",
    tags: ["promotion", "letter", "email", "alpha", "upgrade"],
    response: `Hey, all promotion emails (Recruit → Alpha) have been sent!

If you believe you should be in Alpha and have completed Zealy points but didn't receive the email (please check your spam folder first), feel free to DM sabrina47 for further assistance.

Just make sure to double-check before reaching out, thanks!`,
  },
  {
    id: "got-promotion-no-title",
    title: "Got Promotion Letter But No Alpha Title",
    category: "recruits",
    tags: ["promotion", "title", "alpha", "badge", "NDA"],
    response: `The sequence is as follows:

1. You receive an email notification that you have been accepted to level 1 (Alpha).
2. You will receive an email asking you to fill out an NDA form (if you don't fill out this form, you will not be promoted).
3. After you have filled out the NDA form, you must wait until all Recruits who have been sent NDA forms have completed it. Promotions are applied simultaneously.
4. After everyone has been promoted, you will gain access to Alpha Channel, and your Alpha badge will be attached to your Discord username.`,
  },
  {
    id: "recruit-mission",
    title: "Recruit Mission Overview",
    category: "recruits",
    tags: ["recruit", "mission", "goal", "expectations"],
    response: `Your goal is to show consistent, meaningful engagement with the community as a whole. This is mainly observed in the Midnight Discord, but you're encouraged to stay active across other platforms like X, YouTube, Reddit, etc.

Be someone who helps others, adds value, and contributes to a positive environment. Stay respectful, stay engaged, and show up with purpose.

We don't want to see spam or "check-in" behavior just to chase Zealy points. Showing up once a week to ask "What's the new quest?" and then disappearing isn't the mission.

We discourage asking for rewards. This program isn't about short-term gains — it's about building, learning, and contributing to something bigger.`,
  },
  {
    id: "advance-to-bravo",
    title: "How to Advance to Bravo",
    category: "alpha",
    tags: ["bravo", "advance", "promotion", "next level"],
    response: `Take some time to determine your area of focus. Ask yourself: "How do I want to contribute to the community?"

Once you've decided, join the team that aligns with your strengths — whether that's Discord, X, Nightforce Reddit, YouTube, Ecosystem, Universities, Builder, etc.

From there, create a clear plan of action. This will serve as the foundation for your written proposal to Sabrina and Jack.

Stay active, collaborate well with others, and continue mentoring members by sharing what you know. That's how we build a strong, unified community — and create a smoother experience for everyone involved.`,
  },
  {
    id: "alpha-mission",
    title: "Alpha Phase Mission",
    category: "alpha",
    tags: ["alpha", "mission", "phase", "teams", "focus"],
    response: `ALPHA PHASE — This Phase is about Defining your Focus. You will be joining structured teams like Midnight Youtube, Midnight Discord, Midnight X, etc. Your performance will be tracked by the respective leaders. This will prepare you for Bravo.

"The Stronger Alpha Is Now, The Stronger Bravo will be later."

First Step: Fill Out the Team Allocation Form — https://docs.google.com/forms/d/e/1FAIpQLScMv476X-WoU_dGXm2ZQDd-xltvCwZWwypVgWK3R7ahWO6buQ/viewform

Alpha Responsibilities: Assist team members in the recruit and general channels — help recruits find channels, answer questions, welcome newcomers in introductions, and invite them to the Ambassador program.`,
  },
  {
    id: "stakepool-info",
    title: "What Does It Take to Start a Stakepool?",
    category: "dev",
    tags: ["stakepool", "validator", "node", "hardware", "cardano"],
    response: `You will need to run both a Cardano Mainnet pool and Midnight validator.

Hardware: At least 5 VMs with 2-4 strong CPUs, 24 GB memory, and 350 GB fast storage per VM.

You'll need: Cardano block producer, 2 Cardano relays, ideally a fallback block producer, an Indexer for Midnight, and the Midnight validator itself.

Monthly cost: Multiple hundred to small digit thousand dollars.

Skills needed: OpSec and DevOps (Linux), marketing for delegation.

For block production, ADA delegation on Cardano is highly competitive. Check explorers like pooltool.io for stake requirements.

There is a dedicated group at | block-producers

You can always join a testnet first to see how it works.`,
  },
  {
    id: "regional-communities",
    title: "Official Regional Communities",
    category: "communities",
    tags: ["regional", "community", "telegram", "official", "nightforce"],
    response: `Please take note of these official regional communities. If you are based in any of these locations, please join the relevant channel and reach out to the designated Nightforce Leader.

🇧🇷 Brazil — https://t.me/midnightbra
Leaders: @Otávio Lima @Bosco[C₳RDs]

🌍 Africa — https://t.me/c/3562271208/1
Leader: @ddlezu

🇳🇬 Nigeria — https://t.me/+FfCVcGhyCnUwNzBk
Leader: @ddlezu

🇯🇵 Japan — https://t.me/c/3452631049/1
Leader: @BTBF X-StakePool [XSP/XSP2]

🇰🇷 South Korea — https://t.me/midnight_network_Korea
Leader: @$[KTOP] ADA & NIGHT & WMT

🇦🇺 Australia — https://t.me/+KCj-RDSjqCg4YzE1
Leader: @$Pete @ Learn Cardano

🇬🇷 Greece — https://t.me/MidnightGreece
Leader: @Varavas

🇻🇳 Vietnam — https://t.me/MidnightVietnamOfficial
Leader: @Minh.tex | midnightexplorer.com

🌎 LATAM — https://t.me/MidnightLatam
Leaders: @Agus @Diegom₳c @lucasmacchia @Mauro Andreoli

🇦🇷 Buenos Aires — https://t.me/+YqG1m2QKUI1kOTMx
Leaders: @Agus @Diegom₳c @lucasmacchia @Mauro Andreoli`,
  },
];
