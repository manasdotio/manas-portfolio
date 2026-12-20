import { NextResponse } from "next/server";

const GITHUB_USERNAME = "manasdotio";
const DAYS_WINDOW = 30;

export const revalidate = 600; // Cache for 10 minutes

type GitHubRepo = {
  name: string;
  pushed_at: string;
  html_url: string;
  fork: boolean;
};

type GitHubPushEvent = {
  type?: string;
  created_at?: string;
  payload?: {
    size?: number;
    commits?: Array<unknown>;
  };
};

function getGithubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "manas-portfolio",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function GET() {
  const headers = getGithubHeaders();

  try {
    const [reposRes, eventsRes] = await Promise.all([
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&direction=desc&per_page=10`,
        { headers, next: { revalidate: 600 } }
      ),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/events?per_page=100`,
        { headers, next: { revalidate: 600 } }
      ),
    ]);

    if (!reposRes.ok) {
      return NextResponse.json({ repo: null, pushedAt: null, days: [] });
    }

    const repos: GitHubRepo[] = await reposRes.json();
    const activeRepo =
      repos.find(
        (r) => r.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase() && !r.fork
      ) ?? repos[0];

    if (!activeRepo) {
      return NextResponse.json({ repo: null, pushedAt: null, days: [] });
    }

    // Fetch latest commit message for the active repo
    let commitMessage: string | null = null;
    let commitSha: string | null = null;

    try {
      const commitRes = await fetch(
        `https://api.github.com/repos/${GITHUB_USERNAME}/${activeRepo.name}/commits?per_page=1`,
        { headers, next: { revalidate: 600 } }
      );

      if (commitRes.ok) {
        const commits = await commitRes.json();
        if (Array.isArray(commits) && commits.length > 0) {
          commitMessage = commits[0]?.commit?.message?.split("\n")[0] ?? null;
          commitSha = commits[0]?.sha?.slice(0, 7) ?? null;
        }
      }
    } catch {
      // Non-critical metadata
    }

    // Tally public push events by UTC date without fabricating missing days
    const events: unknown = eventsRes.ok ? await eventsRes.json() : [];
    const pushEvents: GitHubPushEvent[] = Array.isArray(events)
      ? events.filter(
          (e): e is GitHubPushEvent =>
            typeof e === "object" &&
            e !== null &&
            (e as GitHubPushEvent).type === "PushEvent"
        )
      : [];

    const countsByDate: Record<string, number> = {};
    for (const event of pushEvents) {
      const dateKey = event.created_at?.slice(0, 10);
      if (dateKey) {
        const commitCount =
          typeof event.payload?.size === "number" && event.payload.size > 0
            ? event.payload.size
            : event.payload?.commits?.length || 1;
        countsByDate[dateKey] = (countsByDate[dateKey] || 0) + commitCount;
      }
    }

    const days: Array<{
      date: string;
      count: number;
      level: 0 | 1 | 2 | 3;
    }> = [];

    const now = new Date();
    const todayUtcMs = Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate()
    );

    for (let i = DAYS_WINDOW - 1; i >= 0; i--) {
      const d = new Date(todayUtcMs - i * 86_400_000);
      const dateStr = d.toISOString().slice(0, 10);
      const count = countsByDate[dateStr] || 0;

      let level: 0 | 1 | 2 | 3 = 0;
      if (count === 1) level = 1;
      else if (count >= 2 && count <= 3) level = 2;
      else if (count > 3) level = 3;

      days.push({ date: dateStr, count, level });
    }

    const totalRecentCommits = days.reduce((sum, d) => sum + d.count, 0);

    return NextResponse.json({
      repo: activeRepo.name,
      pushedAt: activeRepo.pushed_at,
      repoUrl: activeRepo.html_url,
      commitMessage,
      commitSha,
      totalRecentCommits,
      days,
    });
  } catch {
    return NextResponse.json({ repo: null, pushedAt: null, days: [] });
  }
}
