export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at?: string;
}

export interface FetchAllReposResult {
  repos: GithubRepo[];
  pagesFetched: number;
  fetchedAt: string;
}

function parseNextLinkUrl(linkHeader: string | null): string | null {
  if (!linkHeader) return null;
  const parts = linkHeader.split(',');
  for (const part of parts) {
    const match = part.match(/<([^>]+)>;\s*rel="next"/);
    if (match?.[1]) {
      return match[1];
    }
  }
  return null;
}

export function safeExternalUrl(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  // Support users entering bare domains like "myapp.vercel.app" in GitHub homepage
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+([/?#].*)?$/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return undefined;
}

export async function fetchAllPublicRepos(
  username: string,
  signal?: AbortSignal
): Promise<FetchAllReposResult> {
  const allRepos: GithubRepo[] = [];
  const seenIds = new Set<number>();

  let nextUrl: string | null =
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&page=1`;
  let pagesFetched = 0;
  const maxPages = 20; // Safety bound (up to 2,000 public repos)

  while (nextUrl && pagesFetched < maxPages) {
    const response = await fetch(nextUrl, {
      signal,
      headers: {
        Accept: 'application/vnd.github+json',
      },
    });

    if (!response.ok) {
      if (response.status === 403) {
        const remaining = response.headers.get('x-ratelimit-remaining');
        if (remaining === '0') {
          throw new Error(
            'GitHub API rate limit reached for this network. Please retry shortly or browse repositories directly on GitHub.'
          );
        }
        throw new Error(
          'GitHub denied the request (HTTP 403). Please retry or browse repositories directly on GitHub.'
        );
      }
      if (response.status === 404) {
        throw new Error(`GitHub user "${username}" was not found.`);
      }
      throw new Error(
        `GitHub API returned an error (HTTP ${response.status}). Please retry.`
      );
    }

    const pageData = await response.json();
    if (!Array.isArray(pageData)) {
      throw new Error('Unexpected response format received from GitHub.');
    }

    pagesFetched += 1;
    for (const item of pageData as GithubRepo[]) {
      if (item && typeof item.id === 'number' && !seenIds.has(item.id)) {
        seenIds.add(item.id);
        allRepos.push(item);
      }
    }

    // Prefer RFC 5988 Link header; fallback to page check only if header absent & full page returned
    const headerNext = parseNextLinkUrl(response.headers.get('Link'));
    if (headerNext) {
      nextUrl = headerNext;
    } else if (pageData.length === 100 && !response.headers.get('Link')) {
      nextUrl = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&page=${pagesFetched + 1}`;
    } else {
      nextUrl = null;
    }
  }

  return {
    repos: allRepos,
    pagesFetched,
    fetchedAt: new Date().toISOString(),
  };
}

export function formatRepoDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Unknown';
  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatRepoTitle(name: string): string {
  return name.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
}
