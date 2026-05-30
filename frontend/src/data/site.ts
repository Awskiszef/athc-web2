export type Division = {
  name: string;
  focus: string;
  description: string;
};

export type Project = {
  title: string;
  division: string;
  status: "Concept" | "In Production" | "Live";
  summary: string;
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

export const projects: Project[] = [
  {
    title: "Platform Foundation",
    division: "ATLASHC TECH",
    status: "In Production",
    summary: "Core web platform and future dashboard surface."
  },
  {
    title: "Studio Release System",
    division: "ATLASHC MUSIC",
    status: "Concept",
    summary: "Release catalog structure for artists and streaming links."
  },
  {
    title: "Production Archive",
    division: "ATLASHC FILMS",
    status: "Concept",
    summary: "Portfolio grid for films, videos, and production showcases."
  }
];

export const values = ["Clarity", "Craft", "Reliability", "Scalability"];
