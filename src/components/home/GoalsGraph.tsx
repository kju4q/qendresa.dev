// TODO(goals): the squares only count this repo's git commits for now, from
// src/content/commits.json (written by scripts/commits.mjs at build time).
// Later this will also take daily goals (posting, running, etc.) from a
// separate file and merge them into the same day records.
import commitsData from "@/content/commits.json";
import GoalsTooltip from "./GoalsTooltip";

type Day = { count: number; messages: string[] };

const DAY = 24 * 60 * 60 * 1000;
const LEVELS = 4;
const days = commitsData.days as Record<string, Day>;

const dayKey = (d: Date) => d.toISOString().slice(0, 10);
const shortDate = (d: Date) =>
  d.toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" });
const shortMonth = (d: Date) =>
  d.toLocaleString("en", { month: "short", timeZone: "UTC" });

export default function GoalsGraph() {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const today = Date.UTC(y, m, now.getUTCDate());
  // A rolling three months: the previous, the current and the next month in full
  const first = Date.UTC(y, m - 1, 1);
  const last = Date.UTC(y, m + 2, 0);
  // Columns are weeks starting on Sunday, so the Mon/Wed/Fri labels line up with rows 1, 3, 5
  const start = first - new Date(first).getUTCDay() * DAY;
  const weeks = Math.ceil(((last - start) / DAY + 1) / 7);

  // Shades scale by the busiest day in this window
  let max = 0;
  for (let t = first; t <= Math.min(today, last); t += DAY) {
    max = Math.max(max, days[dayKey(new Date(t))]?.count ?? 0);
  }

  // Label the column that holds the 1st of each month
  const labelAt = new Map<number, string>();
  for (let mm = m - 1; mm <= m + 1; mm++) {
    const t = Date.UTC(y, mm, 1);
    labelAt.set(Math.floor((t - start) / DAY / 7), shortMonth(new Date(t)));
  }

  const cells = [];
  for (let w = 0; w < weeks; w++) {
    for (let r = 0; r < 7; r++) {
      const time = start + (w * 7 + r) * DAY;
      if (time < first || time > last) {
        cells.push(<i key={time} className="out" aria-hidden="true" />);
        continue;
      }
      if (time > today) {
        cells.push(<i key={time} className="l0" aria-hidden="true" />);
        continue;
      }
      const date = new Date(time);
      const day = days[dayKey(date)];
      const count = day?.count ?? 0;
      const level = count && max ? Math.max(1, Math.ceil((count / max) * LEVELS)) : 0;
      const head = `${shortDate(date)}: ${count ? `${count} commit${count === 1 ? "" : "s"}` : "no commits"}`;
      cells.push(
        <i
          key={time}
          className={`l${level}`}
          data-t={[head, ...(day?.messages ?? []).map((msg) => `· ${msg}`)].join("\n")}
        />
      );
    }
  }

  const columns = { gridTemplateColumns: `repeat(${weeks}, var(--cell))` };

  return (
    <section className="sec goals">
      <div className="rule">
        <span className="eb">in progress, updated daily</span>
        <i />
      </div>
      <GoalsTooltip>
        <div className="gwrap">
          <div className="months" style={columns}>
            {Array.from({ length: weeks }, (_, w) => (
              <span key={w}>{labelAt.get(w)}</span>
            ))}
          </div>
          <div className="gbody">
            <div className="dayl">
              <span />
              <span>Mon</span>
              <span />
              <span>Wed</span>
              <span />
              <span>Fri</span>
              <span />
            </div>
            <div className="cells" style={columns}>
              {cells}
            </div>
          </div>
          <div className="legend">
            <span>less</span>
            <i className="l0" />
            <i className="l1" />
            <i className="l2" />
            <i className="l3" />
            <i className="l4" />
            <span>more</span>
          </div>
        </div>
      </GoalsTooltip>
    </section>
  );
}
