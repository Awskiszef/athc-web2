export type Division = {
  name: string;
  focus: string;
  description: string;
};

export type ProjectStatus = "DRAFT" | "IN_PRODUCTION" | "LIVE" | "ARCHIVED";

export type Project = {
  id?: string;
  title: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  coverImage?: string | null;
  createdAt?: string;
};

export const divisions: Division[] = [
  {
    name: "ATLASHC MUSIC",
    focus: "Music Production",
    description: "Artist development, releases, scoring, and production."
  },
  {
    name: "ATLASHC FILMS",
    focus: "Film Production",
    description: "Narrative, commercial, and documentary production."
  },
  {
    name: "ATLASHC TECH",
    focus: "Software Development",
    description: "Applications, platforms, APIs, and infrastructure tooling."
  },
  {
    name: "ATLASHC LIVE",
    focus: "Streaming",
    description: "Live broadcasts, remote production, and event distribution."
  },
  {
    name: "ATLASHC PHOTO",
    focus: "Photography",
    description: "Editorial, production, brand, and portfolio photography."
  }
];

export const fallbackProjects: Project[] = [
  {
    title: "Platform Foundation",
    category: "ATLASHC TECH",
    status: "IN_PRODUCTION",
    summary: "Core web platform and future dashboard surface."
  },
  {
    title: "Studio Release System",
    category: "ATLASHC MUSIC",
    status: "DRAFT",
    summary: "Release catalog structure for artists and streaming links."
  },
  {
    title: "Live Production Stack",
    category: "ATLASHC LIVE",
    status: "LIVE",
    summary: "Streaming and production workflow surface for live operations."
  },
  {
    title: "Production Archive",
    category: "ATLASHC FILMS",
    status: "ARCHIVED",
    summary: "Portfolio grid for films, videos, and production showcases."
  }
];

export const values = ["Clarity", "Craft", "Reliability", "Scalability"];

export const contactEmails = [
  "business@atlashc.pl",
  "music@atlashc.pl",
  "films@atlashc.pl",
  "tech@atlashc.pl"
];
