export type Topic = {
  slug: string;
  title: string;
  titleTe: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  summary: string;
  summaryTe: string;
  points: string[];
};

export const topics: Topic[] = [
  {
    slug: "cia-triad",
    title: "CIA Triad",
    titleTe: "CIA త్రయం",
    level: "Beginner",
    summary:
      "Confidentiality, Integrity and Availability are the three goals every security control protects. Keep data private, keep it accurate, and keep it reachable for the people who need it.",
    summaryTe:
      "గోప్యత (Confidentiality), సమగ్రత (Integrity), లభ్యత (Availability) — ప్రతి భద్రతా నియంత్రణ రక్షించే మూడు లక్ష్యాలు. డేటాను రహస్యంగా, ఖచ్చితంగా, అవసరమైన వారికి అందుబాటులో ఉంచాలి.",
    points: [
      "Confidentiality: encryption, access control, least privilege.",
      "Integrity: hashing, digital signatures, change control.",
      "Availability: backups, redundancy, DDoS protection, patching.",
    ],
  },
  {
    slug: "networking",
    title: "Networking Basics",
    titleTe: "నెట్‌వర్కింగ్ ప్రాథమికాలు",
    level: "Beginner",
    summary:
      "Understand the OSI and TCP/IP models, IP addressing, ports and common protocols like DNS, HTTP and TLS. You cannot defend a network you do not understand.",
    summaryTe:
      "OSI మరియు TCP/IP మోడల్స్, IP చిరునామాలు, పోర్ట్‌లు, DNS, HTTP, TLS వంటి ప్రోటోకాల్స్ అర్థం చేసుకోండి. అర్థం కాని నెట్‌వర్క్‌ను రక్షించలేము.",
    points: [
      "TCP is connection-oriented (3-way handshake); UDP is connectionless.",
      "Common ports: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 3389 RDP.",
      "Subnetting and CIDR notation (e.g. 192.168.1.0/24).",
    ],
  },
  {
    slug: "linux",
    title: "Linux for Security",
    titleTe: "భద్రత కోసం Linux",
    level: "Beginner",
    summary:
      "Most servers and security tools run on Linux. Learn the file system, permissions, users, processes and logs.",
    summaryTe:
      "చాలా సర్వర్లు మరియు భద్రతా టూల్స్ Linux పై నడుస్తాయి. ఫైల్ సిస్టమ్, అనుమతులు, యూజర్లు, ప్రాసెస్‌లు, లాగ్‌లు నేర్చుకోండి.",
    points: [
      "Permissions: chmod, chown, rwx for user/group/other.",
      "Logs live in /var/log — auth.log shows login attempts.",
      "Inspect processes with ps, top and ss -tulpn for listening ports.",
    ],
  },
  {
    slug: "cryptography",
    title: "Cryptography",
    titleTe: "క్రిప్టోగ్రఫీ",
    level: "Intermediate",
    summary:
      "Symmetric and asymmetric encryption, hashing and key exchange protect data in transit and at rest. Never invent your own crypto.",
    summaryTe:
      "సిమెట్రిక్, అసిమెట్రిక్ ఎన్‌క్రిప్షన్, హాషింగ్, కీ ఎక్స్ఛేంజ్ డేటాను రక్షిస్తాయి. మీ సొంత క్రిప్టో ఎప్పుడూ తయారు చేయకండి.",
    points: [
      "Symmetric: AES — one shared key, fast.",
      "Asymmetric: RSA / ECC — public and private key pair.",
      "Hashing: SHA-256 for integrity; bcrypt/argon2 for passwords.",
    ],
  },
  {
    slug: "owasp-top-10",
    title: "OWASP Top 10",
    titleTe: "OWASP టాప్ 10",
    level: "Intermediate",
    summary:
      "The most critical web application security risks, including broken access control, injection and security misconfiguration.",
    summaryTe:
      "వెబ్ అప్లికేషన్లలో అత్యంత ముఖ్యమైన భద్రతా ప్రమాదాలు — బ్రోకెన్ యాక్సెస్ కంట్రోల్, ఇంజెక్షన్, తప్పు కాన్ఫిగరేషన్ వంటివి.",
    points: [
      "Broken Access Control — enforce authorization on the server.",
      "Injection — use parameterized queries, never string-concatenate SQL.",
      "Security Misconfiguration — remove defaults, debug pages and open buckets.",
    ],
  },
  {
    slug: "vapt",
    title: "VAPT",
    titleTe: "VAPT",
    level: "Intermediate",
    summary:
      "Vulnerability Assessment finds weaknesses; Penetration Testing safely proves impact. Always work within a written, authorized scope.",
    summaryTe:
      "వల్నరబిలిటీ అసెస్‌మెంట్ బలహీనతలను కనుగొంటుంది; పెనెట్రేషన్ టెస్టింగ్ వాటి ప్రభావాన్ని సురక్షితంగా నిరూపిస్తుంది. ఎల్లప్పుడూ వ్రాతపూర్వక అనుమతితో పని చేయండి.",
    points: [
      "Scope, rules of engagement and written permission come first.",
      "Assessment = breadth (scan and list); pentest = depth (validate and exploit safely).",
      "Report findings with severity, evidence and remediation.",
    ],
  },
  {
    slug: "pentest-fundamentals",
    title: "Pentest Fundamentals",
    titleTe: "పెన్‌టెస్ట్ ప్రాథమికాలు",
    level: "Advanced",
    summary:
      "The phases of an ethical penetration test: reconnaissance, scanning, gaining access, maintaining access and reporting.",
    summaryTe:
      "నైతిక పెనెట్రేషన్ టెస్ట్ దశలు: రికనైసెన్స్, స్కానింగ్, యాక్సెస్ పొందడం, యాక్సెస్ నిలుపుకోవడం, రిపోర్టింగ్.",
    points: [
      "Recon: passive (OSINT) vs active (touching the target).",
      "Use lab environments like intentionally vulnerable VMs you own.",
      "Clean up and document everything you changed.",
    ],
  },
  {
    slug: "soc",
    title: "Security Operations Center",
    titleTe: "సెక్యూరిటీ ఆపరేషన్స్ సెంటర్ (SOC)",
    level: "Intermediate",
    summary:
      "A SOC monitors, detects and responds to threats around the clock using SIEM, EDR and well-defined playbooks.",
    summaryTe:
      "SOC రోజంతా SIEM, EDR మరియు ప్లేబుక్స్ ఉపయోగించి ముప్పులను పర్యవేక్షిస్తుంది, గుర్తిస్తుంది, స్పందిస్తుంది.",
    points: [
      "Tier 1 triages alerts; Tier 2 investigates; Tier 3 hunts and engineers detections.",
      "SIEM correlates logs; EDR watches endpoints.",
      "Reduce false positives by tuning rules with context.",
    ],
  },
  {
    slug: "incident-response",
    title: "Incident Response",
    titleTe: "ఇన్సిడెంట్ రెస్పాన్స్",
    level: "Intermediate",
    summary:
      "A structured approach to handling breaches: preparation, identification, containment, eradication, recovery and lessons learned.",
    summaryTe:
      "భద్రతా ఉల్లంఘనలను నిర్వహించే క్రమబద్ధమైన విధానం: సన్నద్ధత, గుర్తింపు, నియంత్రణ, నిర్మూలన, పునరుద్ధరణ, నేర్చుకున్న పాఠాలు.",
    points: [
      "Contain first — isolate affected hosts without destroying evidence.",
      "Keep a timeline of every action taken.",
      "Run a blameless post-incident review.",
    ],
  },
  {
    slug: "forensics",
    title: "Digital Forensics",
    titleTe: "డిజిటల్ ఫోరెన్సిక్స్",
    level: "Advanced",
    summary:
      "Collect, preserve and analyze digital evidence in a way that holds up to scrutiny. Chain of custody matters.",
    summaryTe:
      "డిజిటల్ సాక్ష్యాలను పరిశీలనకు నిలిచే విధంగా సేకరించడం, భద్రపరచడం, విశ్లేషించడం. చైన్ ఆఫ్ కస్టడీ ముఖ్యం.",
    points: [
      "Order of volatility: memory before disk.",
      "Hash images (SHA-256) to prove they were not altered.",
      "Work on copies, never the original evidence.",
    ],
  },
  {
    slug: "cloud-security",
    title: "Cloud Security",
    titleTe: "క్లౌడ్ భద్రత",
    level: "Advanced",
    summary:
      "The shared responsibility model, identity and access management, and secure configuration of cloud resources.",
    summaryTe:
      "షేర్డ్ రెస్పాన్సిబిలిటీ మోడల్, ఐడెంటిటీ & యాక్సెస్ మేనేజ్‌మెంట్, క్లౌడ్ వనరుల సురక్షిత కాన్ఫిగరేషన్.",
    points: [
      "The provider secures the cloud; you secure what you put in it.",
      "Enforce MFA and least-privilege IAM roles.",
      "Never leave storage buckets public; never commit access keys.",
    ],
  },
];

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
