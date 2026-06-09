import { fallbackProjects, type Project, type ProjectStatus } from "@/data/site";

const API_BASE_URL = "http://localhost:4000";

type BackendProject = {
  id?: string;
  title?: string;
  description?: string | null;
  category?: string | null;
  status?: string;
  coverImage?: string | null;
  createdAt?: string;
};

type ProjectsResponse = {
  data?: BackendProject[];
};

const projectStatuses: ProjectStatus[] = [
  "DRAFT",
  "IN_PRODUCTION",
  "LIVE",
  "ARCHIVED"
];

function isProjectStatus(status: string | undefined): status is ProjectStatus {
  return Boolean(status && projectStatuses.includes(status as ProjectStatus));
}

function normalizeProject(project: BackendProject): Project {
  return {
    id: project.id,
    title: project.title ?? "Untitled Project",
    category: project.category ?? "ATLASHC",
    status: isProjectStatus(project.status) ? project.status : "DRAFT",
    summary: project.description ?? "Project details are coming soon.",
    coverImage: project.coverImage,
    createdAt: project.createdAt
  };
}

export async function getProjects(): Promise<Project[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/projects`, {
      cache: "no-store"
    });

    if (!response.ok) {
      console.error(`[api] GET /api/projects failed with status ${response.status}`);
      return fallbackProjects;
    }

    const payload = (await response.json()) as ProjectsResponse;
    const projects = payload.data?.map(normalizeProject) ?? [];

    return projects.length > 0 ? projects : fallbackProjects;
  } catch (err) {
    console.error("[api] Failed to fetch projects:", err);
    return fallbackProjects;
  }
}
