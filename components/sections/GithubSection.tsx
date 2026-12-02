const GITHUB_USER = "jDxve";

type Day = { date: string; count: number };

const LEVELS = [
  "bg-ink/[0.08]",
  "bg-ink/28",
  "bg-ink/52",
  "bg-ink/80",
  "bg-accent",
];

function levelOf(count: number) {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

async function getContributions(): Promise<{
  total: number;
  days: Day[];
} | null> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return {
      total: data?.total?.lastYear ?? 0,
      days: Array.isArray(data?.contributions) ? data.contributions : [],
    };
  } catch {
    return null;
  }
}

async function getRepoCount(): Promise<number | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data?.public_repos === "number" ? data.public_repos : null;
  } catch {
    return null;
  }
}

export default async function GithubSection() {
  const [data, repoCount] = await Promise.all([
    getContributions(),
    getRepoCount(),
  ]);

  // Full 52-week year fills the full page width edge-to-edge cleanly
  const cells: (Day | null)[] = [];
  if (data?.days.length) {
    const offset = new Date(data.days[0].date).getDay();
    for (let i = 0; i < offset; i++) cells.push(null);
    cells.push(...data.days);
  }

  return (
    <div id="github" className="w-full">
      {/* Clean Seamless Header — Zero Divider Lines */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
        <a
          href={`https://github.com/${GITHUB_USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-ink hover:text-accent transition-colors"
        >
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em]">
            Open Source / GitHub
          </span>
          <span className="font-mono text-xs text-faint group-hover:text-accent transition-transform group-hover:translate-x-0.5">
            ↗
          </span>
        </a>

        <div className="flex flex-wrap items-center gap-4 font-mono text-[10.5px] uppercase tracking-[0.12em] tabular">
          {data && (
            <span className="text-ink font-semibold">
              {data.total.toLocaleString()}{" "}
              <span className="text-muted font-normal">commits / year</span>
            </span>
          )}
          {repoCount !== null && (
            <span className="text-ink font-semibold">
              {repoCount}{" "}
              <span className="text-muted font-normal">public repos</span>
            </span>
          )}
          <div className="hidden sm:flex items-center gap-1.5 text-[9.5px] text-faint ml-2">
            <span>Less</span>
            {LEVELS.map((cls, idx) => (
              <span key={idx} className={`w-2.5 h-2.5 rounded-[2px] ${cls}`} />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>

      {/* Full-Width 52-Week Contribution Heatmap */}
      {cells.length > 0 ? (
        <div className="overflow-x-auto pb-1">
          <div
            className="grid grid-flow-col gap-[4px] w-full min-w-[680px]"
            style={{
              gridTemplateRows: "repeat(7, minmax(0, 1fr))",
              gridAutoColumns: "minmax(10px, 1fr)",
            }}
          >
            {cells.map((day, i) => {
              if (!day) {
                return <span key={i} className="aspect-square" />;
              }
              const lvlCls = LEVELS[levelOf(day.count)];
              return (
                <span
                  key={i}
                  title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                  className={`aspect-square rounded-[2.5px] ${lvlCls} transition-transform duration-150 hover:scale-125`}
                />
              );
            })}
          </div>
        </div>
      ) : (
        <p className="font-mono text-xs text-muted">github.com/{GITHUB_USER}</p>
      )}
    </div>
  );
}
