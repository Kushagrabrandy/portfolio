export const profile = {
  name: "Kushagra Brandy",
  siteName: "Kushagra Brandy - Portfolio",
  email: "kushagrabrandy.fi@gmail.com",
  phone: "+358 41 3277537",
  location: "Joroinen, Finland",
};
export const contactFormAction = `https://formsubmit.co/${profile.email}`;
export const cvFile = {
  url: "/documents/Kushagra-Brandy-CV.pdf",
  filename: "Kushagra-Brandy-CV.pdf",
} as const;
export const skillGroups = [
  { name: "Programming", skills: ["Python", "C++", "Java", "JavaScript", "TypeScript"] },
  { name: "Frontend", skills: ["HTML5", "CSS3", "React.js", "Next.js", "Responsive Web Design"] },
  { name: "Backend", skills: ["Node.js", "REST APIs"] },
  { name: "Databases", skills: ["MySQL", "SQL", "Neon Database", "Prisma ORM"] },
  { name: "Development tools", skills: ["Git", "GitHub"] },
  {
    name: "IT infrastructure",
    skills: [
      "LAN/WAN",
      "Network Infrastructure",
      "Windows",
      "Linux",
      "Hardware and Software Troubleshooting",
    ],
  },
  {
    name: "Other expertise",
    skills: ["UI/UX Design", "Cloud Computing", "Website Maintenance", "Database Management"],
  },
];
export const projects = [
  {
    id: "maturiq",
    name: "MaturIQ",
    category: "WEB APPLICATION",
    description:
      "A web-based sales maturity audit application. Contributed to frontend and administration-side development.",
    tags: ["Next.js", "Prisma ORM", "Neon Database"],
    details: [
      "Frontend development using Next.js",
      "Administration dashboard development",
      "Explored Neon Database integration",
      "Prisma ORM, authentication and content management functionality",
    ],
    organization: "Collaborative development",
    mark: "M",
    visual: "audit",
  },
  {
    id: "conduit",
    name: "Conduit",
    category: "COLLABORATIVE DEVELOPMENT",
    description:
      "A forum-style team service, built collaboratively at WIMMA Lab, JAMK University of Applied Sciences.",
    tags: ["Team development", "Web development", "WIMMA Lab"],
    details: [
      "Collaborative application development",
      "Development of application features",
      "Team-based software development",
      "Practical experience in a professional development environment",
    ],
    organization: "WIMMA Lab · JAMK",
    mark: "C",
    visual: "forum",
  },
  {
    id: "thesis",
    name: "Cloud Security & Privacy",
    category: "BACHELOR’S THESIS",
    description:
      "Literature-based research into security and privacy challenges in cloud computing environments.",
    tags: ["Cloud security", "Privacy", "Research"],
    details: [
      "Cloud security risks",
      "Privacy challenges",
      "Security mitigation strategies",
      "Risks relevant to cloud and hosting environments",
    ],
    organization: "JAMK University of Applied Sciences",
    mark: "⌘",
    visual: "cloud",
  },
];
export const education = [
  {
    school: "JAMK University of Applied Sciences",
    country: "Finland",
    title: "Bachelor of Engineering (B.Eng.)",
    subject: "Information and Communication Technology",
    years: "2023–2026",
    status: "Graduated",
  },
  {
    school: "NIBM",
    country: "Sri Lanka",
    title: "Higher Diploma in Software Engineering",
    subject: "Software Engineering",
    years: "2017–2018",
    status: "Completed",
  },
  {
    school: "NIBM",
    country: "Sri Lanka",
    title: "Diploma in Computer System Design",
    subject: "Computer System Design",
    years: "2015–2016",
    status: "Completed",
  },
  {
    school: "National Apprentice and Industrial Training Authority",
    country: "Sri Lanka",
    title: "ICT Technician – NVQ Level 4",
    subject: "Information and Communication Technology",
    years: "2014",
    status: "Completed",
  },
];
export function buildContactDraft(values: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  return `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`)}`;
}
