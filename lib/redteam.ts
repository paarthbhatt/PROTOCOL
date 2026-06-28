/** Red Team / Offensive Security interview-prep content, adapted from the
 * user's personal 2026 prep doc. Figures, cert names, and question text are
 * copied/condensed from that source, not invented. */

export interface JobTrack {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
  requirements: string;
}

export const jobTracks: JobTrack[] = [
  {
    id: "web",
    title: "Web Application Red Team / Pentest",
    summary: "HTTP internals, OWASP Top 10, and white-box exploitation.",
    bullets: [
      "Core: HTTP(S) internals, OWASP Top 10, Burp Suite (Pro), auth/session flaws, IDOR, SSRF, deserialization, SQLi, XSS/CSP bypass, GraphQL/REST API abuse, source-assisted (white-box) exploitation.",
      "Scripting: Python, Bash, JS/Node for exploit tooling; basic Go/Rust a plus.",
      "Cloud: AWS/Azure/GCP misconfig exploitation (IAM privilege escalation, S3/blob exposure, SSRF-to-metadata).",
    ],
    requirements:
      "2-5 yrs pentest experience, OSCP/OSWE preferred, CTF or bug bounty portfolio, report-writing samples, active clearance for govt roles.",
  },
  {
    id: "network",
    title: "Network / Infrastructure Red Team",
    summary: "Adversary simulation across Active Directory and C2 tradecraft.",
    bullets: [
      "Active Directory attack paths (Kerberoasting, ACL abuse, delegation abuse, BloodHound), C2 frameworks (Cobalt Strike, Sliver, Mythic), EDR evasion, living-off-the-land binaries, lateral movement, persistence, OPSEC discipline.",
      "Purple teaming, MITRE ATT&CK mapping, detection engineering collaboration.",
    ],
    requirements: "OSCP + OSEP/CRTO, 3-6 yrs, prior blue-team or SOC exposure valued for purple team roles.",
  },
  {
    id: "ai",
    title: "AI / LLM Red Teaming",
    summary: "Prompt injection, jailbreaks, and agentic-tool abuse.",
    bullets: [
      "Prompt injection (direct/indirect), jailbreaks, data exfiltration via tool-use, RAG poisoning, model extraction, training-data membership inference, agentic-tool abuse (excessive agency), guardrail/classifier bypass, multimodal (image/audio) attack surfaces.",
      "Familiarity with frameworks: MITRE ATLAS, OWASP Top 10 for LLM Apps, NIST AI RMF, Garak, PyRIT (Microsoft), promptfoo.",
      "Understanding of model internals helps (transformers, RLHF, fine-tuning) but not always mandatory â€” many roles hire from a security background and train on AI specifics.",
    ],
    requirements:
      "Strong security fundamentals + ML/AI familiarity, published research or CTF (AI-specific CTFs e.g. Gandalf, HackAPrompt) a strong differentiator, portfolio of found jailbreaks/vulns.",
  },
  {
    id: "darkweb",
    title: "Dark Web / OSINT / Threat Intel",
    summary: "Tor tradecraft, attribution, and CTI platform work.",
    bullets: [
      "Tor/I2P tradecraft, sock-puppet operational security, marketplace/forum monitoring, threat actor attribution, cryptocurrency tracing basics, breach-data analysis, malware-as-a-service tracking.",
      'Legal/ethical boundaries are critical here â€” always under authorized engagement or law-enforcement/intel contract; never freelance dark-web "hacking back."',
    ],
    requirements:
      "OSINT tooling (Maltego, SpiderFoot, Recon-ng), CTI platforms (MISP, ThreatConnect), often requires clearance for govt/LE-adjacent roles.",
  },
  {
    id: "gov",
    title: "Government / Cleared Roles",
    summary: "US-centric example â€” adapt to your country.",
    bullets: [
      "Requires citizenship + ability to obtain Secret/Top Secret/TS-SCI clearance (polygraph for some agencies).",
      "DoD 8570/8140 compliance certs mandatory baseline (Security+, CySA+, or GPEN/OSCP-equivalent depending on level).",
      "Typical employers: NSA, CISA, DoD Cyber Command, DHS, FBI Cyber, defense contractors (Booz Allen, MITRE, Leidos, Raytheon/RTX, Peraton, ManTech).",
    ],
    requirements: "Citizenship + clearance eligibility is the hard gate â€” everything else is secondary.",
  },
  {
    id: "cloud",
    title: "Cloud Security Red Teaming",
    summary: "Newest track â€” IAM, serverless, and container breakouts.",
    bullets: [
      "Azure/AWS/GCP misconfiguration exploitation, IAM privilege escalation, serverless abuse, Kubernetes container breakouts, cross-tenant attacks.",
    ],
    requirements: "Cloud practitioner certs + offensive cloud experience, understanding of Terraform/IaC auditing.",
  },
];

export type CertTier = "tier1" | "tier2" | "tier3" | "baseline" | "ai";

export interface Certification {
  tier: CertTier;
  name: string;
  focus: string;
  notes: string;
}

export const certifications: Certification[] = [
  { tier: "tier1", name: "OSCP (PEN-200) / OSCP+", focus: "General pentest methodology", notes: "Most requested in job postings; no expiry; industry baseline" },
  { tier: "tier1", name: "CRTO (Zero-Point Security)", focus: "Cobalt Strike / red team tradecraft", notes: 'Go-to for "Red Team Operator" titles' },
  { tier: "tier1", name: "OSEP (PEN-300)", focus: "Evasion, advanced AD, pivoting", notes: "Senior red team / adversary sim roles" },
  { tier: "tier1", name: "OSWE (WEB-300)", focus: "Advanced web exploitation, source review", notes: "Best for web-focused track" },
  { tier: "tier2", name: "CISSP", focus: "Management/governance breadth", notes: "Needed for senior/lead + govt roles" },
  { tier: "tier2", name: "GPEN / GXPN / GWAPT (GIAC)", focus: "Methodology + legal context", notes: "Preferred/required in govt & regulated industries" },
  { tier: "tier2", name: "CRTP / CRTE (Altered Security)", focus: "AD attack paths, budget alternative to OSEP", notes: "Good stepping stone" },
  { tier: "tier2", name: "eJPT / eCPPT (INE)", focus: "Entry-level practical pentest", notes: "Good for breaking in" },
  { tier: "tier2", name: "OSED (EXP-301)", focus: "Windows exploit dev", notes: "Completes OSCEÂ³ with OSEP+OSWE" },
  { tier: "tier3", name: "CPTS (HTB Academy)", focus: "Practical, affordable, well-regarded by hiring managers", notes: "Rising in popularity" },
  { tier: "baseline", name: "Security+ / CySA+", focus: "DoD 8570 entry baseline", notes: "Required floor for many govt contracts" },
  { tier: "ai", name: "AI Security Professional (varies by vendor)", focus: "Emerging AI red-team credentials", notes: "No single dominant cert yet â€” portfolio/research matters more" },
  { tier: "ai", name: "OWASP LLM Top 10 practitioner badges", focus: "LLM-specific vulnerability classes", notes: "No single dominant cert yet â€” portfolio/research matters more" },
  { tier: "ai", name: "SANS SEC595 / AIS certificates", focus: "AI security coursework track", notes: "No single dominant cert yet â€” portfolio/research matters more" },
];

export const certTierLabels: Record<CertTier, string> = {
  tier1: "Tier 1",
  tier2: "Tier 2",
  tier3: "Tier 3",
  baseline: "Baseline",
  ai: "AI-specific",
};

export const recommendedCertPath =
  "Security+ (if starting cold) â†’ OSCP â†’ branch into OSEP (red team) or OSWE (web) or CRTO (Cobalt Strike ops) â†’ GPEN/CISSP for govt/senior tracks â†’ AI-specific coursework/CTFs layered on top once core offensive skills are solid.";

export interface CourseItem {
  name: string;
  note: string;
