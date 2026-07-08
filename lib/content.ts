export type Severity = "critical" | "high" | "medium" | "low";

export interface Source {
  label: string;
  url: string;
}

export interface Opportunity {
  rank: number;
  id: string;
  title: string;
  tagline: string;
  stats: { value: string; label: string }[];
  why: string;
  impact: number; // 1-5
  solvability: number; // 1-5
  wtp: number; // 1-5 willingness to pay
  model: string;
  sources: Source[];
}

export const opportunities: Opportunity[] = [
  {
    rank: 1,
    id: "nhi",
    title: "AI Agent Authorization & Runtime Governance",
    tagline:
      "Machine identities now outnumber humans 109:1 — and nobody governs what they do at runtime.",
    stats: [
      { value: "109:1", label: "machine-to-human identity ratio" },
      { value: "79/109", label: "of those identities are AI agents" },
      { value: "$25B", label: "Palo Alto's cash+stock buyout of CyberArk" },
      { value: "2/3", label: "of enterprises breached via a compromised NHI" },
    ],
    why: "Legacy IAM/PAM was built to vault credentials at rest. It has no answer for an agent that dynamically escalates scope mid-task — calling APIs, spawning sub-agents, acquiring permissions no policy anticipated. That's a live, ungoverned attack surface.",
    impact: 5,
    solvability: 4,
    wtp: 5,
    model: "Venture SaaS → acquisition target",
    sources: [
      { label: "NHI Mgmt Group — Non-Human Identity Security Perimeter 2026", url: "https://nhimg.org/nhi-101/non-human-identity-security-perimeter-2026" },
      { label: "Grand View Research — NHI Access Management Market", url: "https://www.grandviewresearch.com/industry-analysis/non-human-identity-access-management-market-report" },
      { label: "Help Net Security — Cyber Valuations 2026", url: "https://www.helpnetsecurity.com/2026/02/25/cybersecurity-venture-funding-ai-security-expands/" },
    ],
  },
  {
    rank: 2,
    id: "soc",
    title: "Autonomous SOC & Detection Engineering",
    tagline:
      "71% of analysts are burning out on noise, and correlation — not volume — is the part nobody's fixed.",
    stats: [
      { value: "71%", label: "of SOC analysts report burnout" },
      { value: "42%", label: "of alerts go entirely uninvestigated" },
      { value: "$3.3B", label: "annual cost of manual triage (US)" },
      { value: "$4.1B", label: "VC capital in 12 months — the #1 funded category" },
    ],
    why: "Throwing headcount at alert fatigue has demonstrably failed — the noise only gets louder. What's missing is correlation and context at machine speed, not more dashboards.",
    impact: 5,
    solvability: 3,
    wtp: 5,
    model: "Venture SaaS (hot, crowded — win on a sharp wedge)",
    sources: [
      { label: "SecurityWeek — Alert Fatigue Is Becoming a Security Threat", url: "https://www.securityweek.com/alert-fatigue-is-becoming-a-security-threat-of-its-own/" },
      { label: "Help Net Security — AI-native security funding", url: "https://www.helpnetsecurity.com/2026/02/25/cybersecurity-venture-funding-ai-security-expands/" },
    ],
  },
  {
    rank: 3,
    id: "risk-quant",
    title: "Cyber Risk Quantification",
    tagline:
      "Insurers still can't accurately price cyber risk — the lion's share of it remains uninsured.",
    stats: [
      { value: "$1B+", label: "losses from single catastrophic cyber events" },
      { value: "0", label: "consistent taxonomy for classifying cyber risk" },
      { value: "n/a", label: "adaptive adversary — unlike flood or fire models" },
    ],
    why: "No historical baseline, an adversary that adapts in real time, and systemic accumulation risk where one cloud flaw hits thousands of insureds simultaneously. Whoever models this better prices more accurately — and gets paid for it.",
    impact: 4,
    solvability: 3,
    wtp: 4,
    model: "High-margin boutique / data licensing → acquisition",
    sources: [
      { label: "UNSW BusinessThink — Cyber Insurance Pricing & Risk Taxonomies", url: "https://www.businessthink.unsw.edu.au/articles/cyber-insurance-pricing-risk-taxonomies-loss-forecasting" },
      { label: "Munich Re — Cyber Insurance Risks & Trends 2026", url: "https://www.munichre.com/en/insights/cyber/cyber-insurance-risks-and-trends-2026.html" },
    ],
  },
];

export const honorableMentions = [
  {
    title: "Prompt Injection",
    detail: "Architecturally unsolved — no privilege boundary between system prompt and untrusted content. Attacks up 340% YoY.",
    verdict: "Feature of #1, not a standalone bet",
  },
  {
    title: "SMB Security",
    detail: "A 10,000:1 business-to-CISO ratio. Genuine market failure — but the bottleneck is distribution, not technology.",
    verdict: "Wrong shape for a solo technical founder",
  },
  {
    title: "Post-Quantum Migration",
    detail: "\"You can't migrate what you can't find\" — real regulatory tailwind (2030 RSA/ECC deprecation) but crowding fast.",
    verdict: "Good wedge, competitive incumbents",
  },
];

/* ---------------------------- Roadmap content ---------------------------- */

export const toolStack = [
  { name: "subfinder", use: "Subdomain enumeration" },
  { name: "amass", use: "Subdomain enumeration" },
  { name: "httpx", use: "Probe alive hosts" },
  { name: "nuclei", use: "Templated vuln scanning" },
  { name: "ffuf", use: "Content & parameter discovery" },
  { name: "gobuster", use: "Content discovery" },
  { name: "gau / waybackurls", use: "Historical endpoint discovery" },
  { name: "Burp Suite", use: "Primary interception & manual testing" },
];

export const platforms = [
  { name: "Bugcrowd", competition: "low", note: "Widest program selection, less crowded than HackerOne." },
  { name: "Intigriti", competition: "low", note: "Cleanest onboarding, fastest triage response." },
  { name: "Open Bug Bounty", competition: "low", note: "No login required to report — pure reps early on." },
  { name: "YesWeHack", competition: "medium", note: "Smaller pool, Europe-heavy programs." },
  { name: "HackerOne", competition: "high", note: "Biggest catalog & payouts — save for once you have a track record." },
] as const;

export const selfFilterCriteria = [
  "VDP tag, no bounty listed — the single biggest competition filter that exists",
  "\"Newest programs\" sort — freshly launched scope hasn't been picked over",
  "Wildcard / wide scope (*.company.com) — more surface than the hunter pool covers",
  "Low or no visible researcher count on the program page",
  "Fast published response / avg-time-to-triage",
];

export const bugClasses = [
  {
    name: "Subdomain Takeover",
    severity: "high" as Severity,
    detail: "Dangling CNAME pointing to an unclaimed cloud resource. Mechanical to find at scale.",
    command: "subfinder -d target.com -silent | httpx -silent | nuclei -t takeovers/",
  },
  {
    name: "Exposed Secrets & Misconfig",
    severity: "critical" as Severity,
    detail: ".git/, .env, backups, open buckets, debug endpoints — nuclei catches most of this on a first pass.",
    command: "cat alive.txt | gau | grep -E '\\.(env|git|zip|bak|sql|json)$'",
  },
  {
    name: "IDOR",
    severity: "high" as Severity,
    detail: "Swap an identifier in an intercepted request, see if you get someone else's data. No tooling needed — just discipline.",
    command: "# Burp: intercept every request, vary the ID parameter",
  },
  {
    name: "CORS Misconfiguration",
    severity: "medium" as Severity,
    detail: "Reflected Origin header with Access-Control-Allow-Credentials: true. Quick to check, easy to write up.",
    command: "curl -H \"Origin: https://evil.com\" -I https://target.com/api/me",
  },
  {
    name: "Auth / Rate-Limit Flaws",
    severity: "high" as Severity,
    detail: "Missing rate limits on OTP or password reset endpoints; broken auth on sensitive routes.",
    command: "# Burp Intruder: hammer the OTP endpoint, watch for no lockout",
  },
];

export interface RoadmapWeek {
  week: string;
  title: string;
  goals: string[];
}

export const roadmapWeeks: RoadmapWeek[] = [
  {
    week: "Week 1",
    title: "Recon reps, not bug-hunting",
    goals: [
      "Sign up on Bugcrowd, Intigriti, HackerOne, Open Bug Bounty",
      "Run the recon pipeline against 10 VDP-tagged programs",
      "Submit anything you find, even minor — complete the full report cycle 3+ times",
      "Read 15-20 disclosed reports on HackerOne Hacktivity for your target bug classes",
    ],
  },
  {
    week: "Week 2",
    title: "Specialize on 2-3 bug classes",
    goals: [
      "Go deep only on subdomain takeover + exposed secrets + IDOR",
      "Expand target list to 15-20 wide-scope VDPs plus a few small-bounty paid programs",
      "Start a tracking spreadsheet: target, scope, date tested, findings, status",
    ],
  },
  {
    week: "Week 3",
    title: "First real submissions",
    goals: [
      "Push for your first accepted report using the structured template",
      "Re-apply the 5 self-filter criteria weekly — stale target lists cause plateaus",
      "Join the platform community / Discord for faster feedback loops",
    ],
  },
  {
    week: "Week 4+",
    title: "Move to paid programs",
    goals: [
      "With 3-5 accepted VDP reports, apply the same filters to low-bounty paid programs",
      "A clean VDP track record is what earns private program invites",
      "Private programs have a fraction of the hunter pool of public ones — that's where real money shows up",
    ],
  },
];

export const dayOneTargets = [
  { name: "US DoD Vulnerability Disclosure Program", url: "https://hackerone.com/deptofdefense", note: "Massive wildcard scope, no bounty (so money-driven hunters skip it), clear rules of engagement." },
  { name: "HackerOne — live VDP filter", url: "https://hackerone.com/opportunities/all/search?vdp=true&ordering=Newest+programs", note: "Sort by \"Newest programs\" — freshly launched scope is unpicked." },
  { name: "Community-curated master list", url: "https://github.com/projectdiscovery/public-bugbounty-programs", note: "Actively maintained — more reliable than any static list." },
];

export const reportTemplate = `## Summary
[One sentence: what the vulnerability is and where]

## Severity
[CVSS 3.1 score + vector string, or the platform's severity taxonomy]

## Steps to Reproduce
1. [Exact step — include URLs, request/response, parameters]
2. [Next step]
3. [Continue until the bug triggers]

## Proof of Concept
[Screenshot / video / raw HTTP request-response pair]

## Impact
[What can an attacker actually DO with this? Spell out the concrete scenario.]

## Suggested Fix
[One or two sentences — shows you understand the root cause]`;

export const mistakesSafe = [
  "Submitting a duplicate — normal, read the disclosed reports afterward",
  "Writing a vague report and getting bounced back for more info",
  "Chasing a rabbit hole that goes nowhere for 3 hours",
];

export const mistakesFatal = [
  "Testing outside the published scope",
  "Running active DoS-style payloads",
  "Touching real user data beyond proving impact",
];

export const reconPipeline = `subfinder -d target.com -silent | httpx -silent | tee alive.txt
cat alive.txt | nuclei -t cves/ -t exposures/ -t misconfiguration/ -t takeovers/
cat alive.txt | gau | grep -E '\\.(env|git|zip|bak|sql|json)$'`;
