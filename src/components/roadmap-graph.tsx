"use client";
import {
  Background,
  Controls,
  ReactFlow,
  type Edge,
  type Node,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import Link from "next/link";
import type { Roadmap } from "@/types/graph";
/** Interactive roadmap canvas: every skill node links to its detail page. */
export function RoadmapGraph({ roadmap }: { roadmap: Roadmap }) {
  const nodes: Node[] = roadmap.skills.map((skill, i) => ({
    id: skill.id,
    position: { x: 80 + (i % 4) * 210, y: 80 + Math.floor(i / 4) * 135 },
    data: {
      label: (
        <Link
          className="block rounded-lg bg-white px-3 py-2 text-sm font-semibold shadow-md ring-1 ring-blue-200 hover:bg-blue-50"
          href={`/skills/${skill.id}`}
        >
          {skill.name}
        </Link>
      ),
    },
  }));
  const edges: Edge[] = roadmap.prerequisites.map((e, i) => ({
    id: `${e.source}-${e.target}-${i}`,
    source: e.source,
    target: e.target,
    animated: true,
    style: { stroke: "#60a5fa" },
  }));
  return (
    <div className="h-[460px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
      <ReactFlow nodes={nodes} edges={edges} fitView nodesDraggable={false}>
        <Background gap={18} size={1} />
        <Controls />
      </ReactFlow>
    </div>
  );
}
