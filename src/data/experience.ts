export type ChapterArtKind =
  | "grad-cap-terminal"
  | "bulb-sparks"
  | "cloud-processor"
  | "trophy-gold"
  | "letter-seal"
  | "backend-diagram"
  | "laptop-folders"
  | "robot-leaf";

export interface ExperienceChapter {
  id: string;
  chapterLabel: string;
  headline: string;
  roleTitle: string;
  organization: string;
  period?: string;
  summary: string;
  highlights?: string[];
  featuredAward?: {
    badge: string;
    prize: string;
    event: string;
    secondaryTitle: string;
    secondaryNote: string;
  };
  featuredProjects?: { name: string; note: string }[];
  tags: string[];
  art: ChapterArtKind;
  side: "left" | "right";
  nodeX: number;
  nodeY: number;
  topPercent: string;
}

export interface ExperienceSectionContent {
  heading: string;
  subtitle: string;
  closingPrimary: string;
  closingSecondary: string;
  chapters: ExperienceChapter[];
  contact: {
    eyebrow: string;
    heading: string;
    note: string;
    availability: string;
    location: string;
    email: string;
    github: string;
    linkedin: string;
  };
}

export const EXPERIENCE_CONTENT: ExperienceSectionContent = {
  heading: "Experience.",
  subtitle: "Education, leadership, hackathons, internships, and systems built along the way.",
  closingPrimary: "Still learning. Still building.",
  closingSecondary: "The next chapter is unwritten.",
  chapters: [
    {
      id: "foundation",
      chapterLabel: "Chapter 01 — The Foundation",
      headline: "Where It All Started.",
      roleTitle: "B.Tech — Information Technology",
      organization: "Vardhaman College of Engineering, Hyderabad",
      period: "2024 – 2028",
      summary:
        "Building a foundation in programming, software engineering, databases, computer networks, machine learning and data science while exploring technology beyond the classroom.",
      tags: ["Programming", "Computer Science", "Machine Learning", "Data Science"],
      art: "grad-cap-terminal",
      side: "left",
      nodeX: 430,
      nodeY: 120,
      topPercent: "5.8%",
    },
    {
      id: "leadership",
      chapterLabel: "Chapter 02 — Leadership & Innovation",
      headline: "Beyond the Classroom.",
      roleTitle: "Campus Lead",
      organization: "EdVenture Park",
      summary:
        "Exploring entrepreneurship, student innovation, leadership and collaboration while developing an understanding of how ideas become meaningful solutions.",
      highlights: [
        "Led campus outreach initiatives promoting workshops and student programs",
        "Primary liaison coordinating between EdVenture Park and campus student bodies",
        "Managed independent on-ground execution and stakeholder engagement",
      ],
      tags: ["Leadership", "Entrepreneurship", "Innovation"],
      art: "bulb-sparks",
      side: "right",
      nodeX: 570,
      nodeY: 380,
      topPercent: "18.4%",
    },
    {
      id: "ibm-learning",
      chapterLabel: "Chapter 03 — Industry-Oriented Learning",
      headline: "Exploring the World of AI.",
      roleTitle: "Generative AI and Cloud Computing Internship",
      organization: "IBM SkillsBuild · BharatCares · AICTE",
      summary:
        "Pursued an internship focused on Generative AI and Cloud Computing delivered through BharatCares, under the IBM SkillsBuild and AICTE program.",
      tags: ["Generative AI", "Cloud Computing", "IBM SkillsBuild"],
      art: "cloud-processor",
      side: "left",
      nodeX: 430,
      nodeY: 640,
      topPercent: "31.1%",
    },
    {
      id: "hackathons",
      chapterLabel: "Chapter 04 — Hackathons & Competitive Innovation",
      headline: "From Challenges to Champions.",
      roleTitle: "1st Prize — Open Build Week · Runner-Up — Bower School AI",
      organization: "HackUnion & Bower School / STUDLYF",
      summary:
        "Secured first place with my team at HackUnion's Open Build Week Hackathon and placed Runner-Up at Bower School AI Hackathon—turning pressure and rapid collaboration into shipped AI solutions.",
      featuredAward: {
        badge: "🏆 1st Prize",
        prize: "₹15,000 Cash Prize",
        event: "Open Build Week — HackUnion",
        secondaryTitle: "Runner-Up — Bower School AI Hackathon (2025)",
        secondaryNote:
          "Built Agent Ascend from scratch in 48 hours with teammates Gufran Ahmed & Anil Reddy; finalist & Runner-Up among 1,200+ submissions, mentored by 8 industry professionals.",
      },
      tags: ["Artificial Intelligence", "Innovation", "Rapid Prototyping", "Teamwork"],
      art: "trophy-gold",
      side: "right",
      nodeX: 570,
      nodeY: 910,
      topPercent: "44.2%",
    },
    {
      id: "recognition",
      chapterLabel: "Chapter 05 — Recognition",
      headline: "When Hard Work Gets Recognized.",
      roleTitle: "Letter of Recommendation",
      organization: "From Sanketh Babdhe · Supported by Great Hire",
      summary:
        "Received a Letter of Recommendation from Sanketh Babdhe following the hackathon, recognizing the technical effort, execution, and dedication demonstrated during the event—a meaningful milestone supported by Great Hire.",
      tags: ["Recognition", "Professional Recommendation"],
      art: "letter-seal",
      side: "left",
      nodeX: 430,
      nodeY: 1185,
      topPercent: "57.5%",
    },
    {
      id: "industry-intern",
      chapterLabel: "Chapter 06 — Professional Experience",
      headline: "Stepping Into the Industry.",
      roleTitle: "Backend AI Engineer — Intern",
      organization: "FlyRank AI with Great Hire",
      summary:
        "Stepped into a professional backend AI engineering internship at FlyRank AI with Great Hire—applying Python backend development and practical AI workflows in an industry setting.",
      tags: ["Python", "Backend AI", "FlyRank AI", "Great Hire"],
      art: "backend-diagram",
      side: "right",
      nodeX: 570,
      nodeY: 1445,
      topPercent: "70.1%",
    },
    {
      id: "real-products",
      chapterLabel: "Chapter 07 — Building Real Products",
      headline: "Turning Ideas Into Reality.",
      roleTitle: "Full-Stack Development & AI Engineering",
      organization: "Production Systems & Research",
      summary:
        "Building functional software products that address real-world problems—combining artificial intelligence, backend engineering, databases, auth, deployment, and responsive UX.",
      featuredProjects: [
        {
          name: "AcceptIQ",
          note: "AI-powered UAT coordination and sign-off assistant.",
        },
        {
          name: "ModestMuse",
          note: "E-commerce platform with an integrated admin CMS.",
        },
        {
          name: "CortexFlow",
          note: "Multi-model AI orchestration.",
        },
        {
          name: "TestQ",
          note: "Autonomous AI-powered software testing.",
        },
        {
          name: "Agent Ascend",
          note: "AI orchestration and research.",
        },
      ],
      tags: ["Next.js", "Python", "FastAPI", "Supabase", "PostgreSQL", "AI Agents"],
      art: "laptop-folders",
      side: "left",
      nodeX: 430,
      nodeY: 1715,
      topPercent: "83.3%",
    },
    {
      id: "present-future",
      chapterLabel: "Chapter 08 — Present & Future",
      headline: "Building What’s Next.",
      roleTitle: "Autonomous Agents & Intelligent Systems",
      organization: "TestQ & Ongoing Engineering",
      summary:
        "Continuously exploring autonomous AI agents, deep learning, backend architecture, cloud infrastructure and creative web engineering—focused on becoming an engineer who builds meaningful, reliable and intelligent software rather than simply learning technologies.",
      tags: ["AI Agents", "Playwright", "Docker", "AWS", "Deep Learning"],
      art: "robot-leaf",
      side: "right",
      nodeX: 570,
      nodeY: 1965,
      topPercent: "95.4%",
    },
  ],
  contact: {
    eyebrow: "Contact",
    heading: "Let’s Build Something.",
    note: "Open to AI engineering, backend/full-stack roles, and thoughtful collaborations where systems architecture meets craft.",
    availability: "Available for AI Engineering & Full-Stack Roles",
    location: "Hyderabad, India · Remote-friendly",
    email: "owaiseuddin5@gmail.com",
    github: "https://github.com/Owais010",
    linkedin: "https://www.linkedin.com/in/mir-owaiseuddin-baseer-83ab24326/",
  },
};
