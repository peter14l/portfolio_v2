import { PROFILE } from "@/data/profile";

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forksCount: number;
  isPrivate: boolean;
  isFork: boolean;
  isArchived: boolean;
  updatedAt: string;
  url: string | null;
  homepage: string | null;
}

export interface GitHubFetchResult {
  repos: GitHubRepo[];
  includesPrivate: boolean;
  error: string | null;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  private: boolean;
  fork: boolean;
  archived: boolean;
  updated_at: string;
  html_url: string;
  homepage: string | null;
}

export async function getAllRepositories(): Promise<GitHubFetchResult> {
  const token = process.env.GITHUB_TOKEN?.trim();
  const includesPrivate = Boolean(token);

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const allRaw: RawGitHubRepo[] = [];

  try {
    for (let page = 1; page <= 10; page++) {
      const endpoint = token
        ? `https://api.github.com/user/repos?affiliation=owner&sort=updated&per_page=100&page=${page}`
        : `https://api.github.com/users/${PROFILE.handle}/repos?type=owner&sort=updated&per_page=100&page=${page}`;

      const res = await fetch(endpoint, {
        headers,
        next: { revalidate: 300 },
      });

      if (!res.ok) {
        return {
          repos: [],
          includesPrivate,
          error: `GitHub API returned ${res.status}`,
        };
      }

      const batch = (await res.json()) as RawGitHubRepo[];
      allRaw.push(...batch);

      if (batch.length < 100) break;
    }

    const repos: GitHubRepo[] = allRaw.map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description,
      language: r.language,
      topics: r.topics ?? [],
      stars: r.stargazers_count,
      forksCount: r.forks_count,
      isPrivate: Boolean(r.private),
      isFork: Boolean(r.fork),
      isArchived: Boolean(r.archived),
      updatedAt: r.updated_at,
      // Never expose private repository URLs to public visitors
      url: r.private ? null : r.html_url,
      homepage: r.private ? null : r.homepage || null,
    }));

    return {
      repos,
      includesPrivate,
      error: null,
    };
  } catch (err) {
    return {
      repos: [],
      includesPrivate,
      error: err instanceof Error ? err.message : "Failed to fetch repositories",
    };
  }
}
