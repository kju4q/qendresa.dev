"use client";

import { useState } from "react";

export type Moment = "know" | "think" | "build" | "check";
export type ResourceType = "prompt" | "skill" | "doc" | "gist" | "repo";
export type Resource = {
  title: string;
  description: string;
  moment: Moment;
  type: ResourceType;
  keyword: string;
  url: string;
};

export const MOMENTS: { key: Moment; label: string }[] = [
  { key: "know", label: "know yourself" },
  { key: "think", label: "think" },
  { key: "build", label: "build" },
  { key: "check", label: "check" },
];
const TYPES: ResourceType[] = ["prompt", "skill", "doc", "gist", "repo"];
const momentLabel = Object.fromEntries(MOMENTS.map((m) => [m.key, m.label])) as Record<Moment, string>;

export default function ResourceLibrary({ items }: { items: Resource[] }) {
  const [moment, setMoment] = useState<Moment | "all">("all");
  const [type, setType] = useState<ResourceType | "all">("all");

  const shown = items.filter(
    (r) => (moment === "all" || r.moment === moment) && (type === "all" || r.type === type)
  );

  return (
    <>
      <div className="filters">
        <div className="fgroup" role="group" aria-label="Filter by moment">
          <button
            type="button"
            className={`tag all${moment === "all" ? " on" : ""}`}
            aria-pressed={moment === "all"}
            onClick={() => setMoment("all")}
          >
            all
          </button>
          {MOMENTS.map((m) => (
            <button
              key={m.key}
              type="button"
              className={`tag m-${m.key}${moment === m.key ? " on" : ""}`}
              aria-pressed={moment === m.key}
              onClick={() => setMoment(m.key)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="fgroup" role="group" aria-label="Filter by type">
          {(["all", ...TYPES] as const).map((t) => (
            <button
              key={t}
              type="button"
              className={`tag ton${type === t ? " on" : ""}`}
              aria-pressed={type === t}
              onClick={() => setType(t)}
            >
              {t === "all" ? "any type" : t}
            </button>
          ))}
        </div>
        <span className="count" aria-live="polite">
          {shown.length} {shown.length === 1 ? "resource" : "resources"}
        </span>
      </div>

      {shown.length ? (
        <div className="rgrid">
          {shown.map((r) => (
            <a
              key={r.url}
              className={`rc m-${r.moment}`}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="dot" aria-hidden="true" />
              <span className="rtop">
                <span className="eb">{momentLabel[r.moment]}</span>
                <span className="ty">{r.type}</span>
              </span>
              <span className="serif t">{r.title}</span>
              <span className="d">{r.description}</span>
              <span className="rfoot">
                <span className="kw">[ {r.keyword} ]</span>
                <span className="go">open →</span>
              </span>
            </a>
          ))}
        </div>
      ) : (
        <div className="empty">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/complaining-cat.svg" alt="" width={72} height={72} />
          <span className="serif">Nothing here yet.</span>
          <span className="d">Try another filter.</span>
        </div>
      )}
    </>
  );
}
