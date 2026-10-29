import goalsData from "@/content/goals.json";
import GoalsTooltip from "./GoalsTooltip";

const WEEKS = 52;
const DAY = 24 * 60 * 60 * 1000;
const days = goalsData.days as Record<string, string[]>;

const dayKey = (d: Date) => d.toISOString().slice(0, 10);
const shortDate = (d: Date) =>
  d.toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" });
const shortMonth = (d: Date) =>
  d.toLocaleString("en", { month: "short", timeZone: "UTC" });

export default function GoalsGraph() {
  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  // Columns are weeks starting on Sunday, so the Mon/Wed/Fri labels line up with rows 1, 3, 5
  const start = today - (WEEKS - 1) * 7 * DAY - now.getUTCDay() * DAY;

  const weekStarts = Array.from({ length: WEEKS }, (_, w) => new Date(start + w * 7 * DAY));
  // A month label goes on the first week of each month; skip one that would
  // collide with the next label less than three weeks later
  const changes = weekStarts
    .map((d, w) => ({ w, m: d.getUTCMonth() }))
    .filter((x, i, all) => x.w < WEEKS - 1 && (i === 0 || all[i - 1].m !== x.m));
  const labelAt = new Map<number, string>();
  changes.forEach((x, i) => {
    const next = changes[i + 1];
    if (!next || next.w - x.w >= 3) labelAt.set(x.w, shortMonth(weekStarts[x.w]));
  });

  const cells = [];
  for (let w = 0; w < WEEKS; w++) {
    for (let r = 0; r < 7; r++) {
      const time = start + (w * 7 + r) * DAY;
      if (time > today) {
        cells.push(<i key={time} className="future" aria-hidden="true" />);
        continue;
      }
      const date = new Date(time);
      const done = days[dayKey(date)] ?? [];
      const level = Math.min(done.length, 4);
      cells.push(
        <i
          key={time}
          className={level ? `l${level}` : undefined}
          data-t={`${shortDate(date)}: ${done.length ? done.join(", ") : "nothing logged"}`}
        />
      );
    }
  }

  return (
    <section className="sec goals">
      <div className="rule">
        <span className="eb">in progress, updated daily</span>
        <i />
      </div>
      <GoalsTooltip>
        <div className="gwrap">
          <div className="months">
            {weekStarts.map((d, w) => (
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
            <div className="cells">{cells}</div>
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
