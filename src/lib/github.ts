import { PROJECTS } from "@/data/projects.config";
import type { EnrichedProject } from "@/types/portfolio";

interface GitHubRepoResponse {
  name: string;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
}

const GITHUB_API_TIMEOUT_MS = 5000;

export async function getEnrichedProjects(): Promise<EnrichedProject[]> {
  const username = process.env.GITHUB_USERNAME || "abhijitsantra01";
  const token = process.env.GITHUB_TOKEN;

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "MyPortfolio-NextJS",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), GITHUB_API_TIMEOUT_MS);

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`,
      {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return PROJECTS.map((project) => ({ ...project }));
    }

    const repos = (await response.json()) as GitHubRepoResponse[];
    const repoMap = new Map<string, GitHubRepoResponse>();

    for (const repo of repos) {
      if (repo?.name) {
        repoMap.set(repo.name.toLowerCase(), repo);
      }
    }

    return PROJECTS.map((project) => {
      const match = repoMap.get(project.repoName.toLowerCase());
      if (!match) {
        return { ...project };
      }

      return {
        ...project,
        stars: match.stargazers_count,
        language: match.language,
        updatedAt: match.pushed_at,
      };
    });
  } catch {
    return PROJECTS.map((project) => ({ ...project }));
  } finally {
    clearTimeout(timeoutId);
  }
}
