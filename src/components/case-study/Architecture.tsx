"use client";

import type { CaseStudy, DiagramNode } from "@/content/projects";
import { useI18n } from "@/i18n/I18nProvider";

type Data = NonNullable<CaseStudy["architecture"]>;

const W = 1312;
const H = 380;
const CARD = { w: 200, h: 88 };
const INK = "#0B0B0F";
const ORANGE = "#D85A30";

/** A straight arrow between two cards in the same row or column. */
function arrow(from: DiagramNode, to: DiagramNode) {
  if (from.y === to.y) {
    const y = from.y + CARD.h / 2;
    const forward = to.x > from.x;
    const x1 = forward ? from.x + CARD.w : from.x;
    const x2 = forward ? to.x - 5 : to.x + CARD.w + 5;
    return { x1, y1: y, x2, y2: y, lx: (x1 + x2) / 2, ly: y - 14 };
  }
  const x = to.x + CARD.w / 2 - 4;
  const down = to.y > from.y;
  const y1 = down ? from.y + CARD.h : from.y;
  const y2 = down ? to.y - 5 : to.y + CARD.h + 5;
  return { x1: x, y1, x2: x, y2, lx: x + 34, ly: (y1 + y2) / 2 + 4 };
}

/**
 * Architecture diagram: clean boxes and lines in the grid style, with
 * orange for the public read path. Desktop draws the full map as an SVG
 * that scales with the page; small screens get a top-to-bottom flow.
 */
export function Architecture({ data }: { data: Data }) {
  const { pick } = useI18n();
  const byId = new Map(data.nodes.map((n) => [n.id, n]));

  return (
    <>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={data.caption}
        className="hidden h-auto w-full lg:block"
        data-reveal="up"
      >
        <defs>
          {[INK, ORANGE].map((color) => (
            <marker
              key={color}
              id={`arrow-${color.slice(1)}`}
              orient="auto"
              markerWidth="5"
              markerHeight="5"
              refX="2"
              refY="2"
              overflow="visible"
            >
              <path d="M0 0 L4 2 L0 4 Z" fill={color} />
            </marker>
          ))}
        </defs>

        <text x="0" y="36" className="fill-muted font-mono text-[11px] tracking-[0.06em]">
          {data.caption}
        </text>

        {data.edges.map((edge) => {
          const from = byId.get(edge.from);
          const to = byId.get(edge.to);
          if (!from || !to) return null;
          const a = arrow(from, to);
          const color = edge.accent ? ORANGE : INK;
          return (
            <g key={`${edge.from}-${edge.to}`}>
              <line
                x1={a.x1}
                y1={a.y1}
                x2={a.x2}
                y2={a.y2}
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                markerEnd={`url(#arrow-${color.slice(1)})`}
              />
              {edge.label ? (
                <text
                  x={a.lx}
                  y={a.ly}
                  textAnchor="middle"
                  className="fill-muted font-mono text-[13px]"
                >
                  {pick(edge.label)}
                </text>
              ) : null}
            </g>
          );
        })}

        {data.nodes.map((node) => (
          <g key={node.id}>
            <rect
              x={node.x + 0.5}
              y={node.y + 0.5}
              width={CARD.w - 1}
              height={CARD.h - 1}
              rx="4"
              fill="#FBFAF7"
              stroke={node.accent ? ORANGE : INK}
              strokeDasharray={node.dashed ? "4 3" : undefined}
            />
            <text
              x={node.x + CARD.w / 2}
              y={node.y + 40}
              textAnchor="middle"
              className="fill-ink font-sans text-[14px] font-semibold"
            >
              {node.title}
            </text>
            <text
              x={node.x + CARD.w / 2}
              y={node.y + 58}
              textAnchor="middle"
              className="fill-ink font-sans text-[14px]"
            >
              {pick(node.sub)}
            </text>
          </g>
        ))}
      </svg>

      <div className="flex flex-col gap-1.5 lg:hidden">
        {data.flow.map((step, i) => (
          <div key={i} className="contents">
            <div
              data-reveal="up"
              className={`rounded-[4px] border bg-card px-4 py-3.5 text-[15px] leading-[1.4] ${
                step.accent ? "border-orange" : "border-ink"
              }`}
            >
              <b className="font-semibold">{pick(step.title)}</b>
              <br />
              <span className="text-muted">{pick(step.sub)}</span>
            </div>
            {i < data.flow.length - 1 ? (
              <span
                aria-hidden="true"
                className={`mono text-center ${
                  data.flow[i + 1].accent ? "text-orange-deep" : "text-muted"
                }`}
              >
                ↓ {step.edge ? pick(step.edge) : ""}
              </span>
            ) : null}
          </div>
        ))}
        <p className="mono mt-3.5 text-[10px] leading-[1.7] text-muted">{pick(data.note)}</p>
      </div>
    </>
  );
}
