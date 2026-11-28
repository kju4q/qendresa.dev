// TODO(goals): the squares only count this repo's git commits for now, from
// src/content/commits.json (written by scripts/commits.mjs at build time).
// Later this will also take daily goals (posting, running, etc.) from a
// separate file and merge them into the same day records.
import commitsData from "@/content/commits.json";
import GoalsTooltip from "./GoalsTooltip";

type Day = { count: number; messages: string[] };

const LEVELS = 4;
const days = commitsData.days as Record<string, Day>;

// Everything here is in the local timezone of the machine that renders the
// page, the same timezone scripts/commits.mjs uses to bucket commits
const pad = (n: number) => String(n).padStart(2, "0");
const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const shortDate = (d: Date) => d.toLocaleDateString("en", { month: "short", day: "numeric" });
const shortMonth = (d: Date) => d.toLocaleString("en", { month: "short" });

export default function GoalsGraph() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const today = new Date(y, m, now.getDate());
  // A rolling three months: the previous, the current and the next month in full
  const first = new Date(y, m - 1, 1);
  const last = new Date(y, m + 2, 0);
  // Columns are weeks starting on Sunday, so the Mon/Wed/Fri labels line up with rows 1, 3, 5
  const lead = first.getDay();
  // Days are stepped by calendar date, never by 24h, so DST changes can't skip or repeat one
  const dateAt = (i: number) => new Date(y, m - 1, 1 - lead + i);
  const span = lead + Math.round((last.getTime() - first.getTime()) / 86400000) + 1;
  const weeks = Math.ceil(span / 7);

  // Shades scale by the busiest day in this window
  let max = 0;
  for (let d = new Date(first); d <= today && d <= last; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
    max = Math.max(max, days[dayKey(d)]?.count ?? 0);
  }

  // Label the column that holds the 1st of each month
  const labelAt = new Map<number, string>();
  for (let i = 0; i < weeks * 7; i++) {
    const d = dateAt(i);
    if (d.getDate() === 1 && d >= first && d <= last) labelAt.set(Math.floor(i / 7), shortMonth(d));
  }

  const cells = [];
  for (let i = 0; i < weeks * 7; i++) {
    const date = dateAt(i);
    const key = dayKey(date);
    if (date < first || date > last) {
      cells.push(<i key={key} className="out" aria-hidden="true" />);
      continue;
    }
    if (date > today) {
      cells.push(<i key={key} className="l0" aria-hidden="true" />);
      continue;
    }
    const day = days[key];
    const count = day?.count ?? 0;
    const level = count && max ? Math.max(1, Math.ceil((count / max) * LEVELS)) : 0;
    const head = `${shortDate(date)}: ${count ? `${count} commit${count === 1 ? "" : "s"}` : "no commits"}`;
    cells.push(
      <i
        key={key}
        className={`l${level}`}
        data-t={[head, ...(day?.messages ?? []).map((msg) => `· ${msg}`)].join("\n")}
      />
    );
  }

  const columns = { gridTemplateColumns: `repeat(${weeks}, var(--cell))` };

  return (
    <section className="sec goals">
      <div className="rule">
        <span className="eb">in progress, updated daily</span>
        <i />
      </div>
      {/* Centered under the eyebrow for now. Once the goals card exists, this row
          becomes two cards side by side: the graph on the left, goals on the right. */}
      <GoalsTooltip>
        <div className="gwrap" style={{ "--weeks": weeks } as React.CSSProperties}>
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
