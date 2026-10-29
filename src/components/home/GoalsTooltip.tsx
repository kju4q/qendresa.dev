"use client";

import { useRef, useState } from "react";

type Tip = { text: string; left: number; top: number };

export default function GoalsTooltip({ children }: { children: React.ReactNode }) {
  const graphRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);

  const handleOver = (e: React.MouseEvent<HTMLDivElement>) => {
    const graph = graphRef.current;
    const cell = (e.target as HTMLElement).closest<HTMLElement>("i[data-t]");
    if (!graph || !cell) {
      setTip(null);
      return;
    }
    const g = graph.getBoundingClientRect();
    const c = cell.getBoundingClientRect();
    setTip({
      text: cell.dataset.t ?? "",
      left: c.left - g.left + c.width / 2 + graph.scrollLeft,
      top: c.top - g.top,
    });
  };

  return (
    <div
      ref={graphRef}
      className="graph"
      onMouseOver={handleOver}
      onMouseLeave={() => setTip(null)}
    >
      {children}
      {tip && (
        <div className="tip" style={{ left: tip.left, top: tip.top }}>
          {tip.text}
        </div>
      )}
    </div>
  );
}
