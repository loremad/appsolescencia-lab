"use client";

import { useState } from "react";

type Node = {
  id: number;
  label: string;
  x: number;
  y: number;
  media?: string | null;
};

type Edge = {
  from: number;
  to: number;
};

export default function Home() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  const explore = async (input: string, origin?: Node) => {
    const res = await fetch("/api/agent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    const baseX = origin ? origin.x : window.innerWidth / 2;
    const baseY = origin ? origin.y : window.innerHeight / 2;

    const angle = Math.random() * Math.PI * 2;
    const distance = 120 + Math.random() * 80;

    const newNode: Node = {
      id: Date.now(),
      label: data.project,
      x: baseX + Math.cos(angle) * distance,
      y: baseY + Math.sin(angle) * distance,
      media: data.image,
    };

    const nextNode: Node = {
      id: Date.now() + 1,
      label: data.question,
      x: newNode.x + Math.cos(angle + 1) * distance,
      y: newNode.y + Math.sin(angle + 1) * distance,
    };

    setNodes((prev) => [...prev, newNode, nextNode]);

    setEdges((prev) => [
      ...prev,
      { from: newNode.id, to: nextNode.id },
    ]);
  };

  return (
    <main
      style={{
        width: "100vw",
        height: "100vh",
        background: "black",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* entrada */}
      <button
        onClick={() => explore("memory")}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 10,
          color: "white",
          background: "transparent",
          border: "1px solid white",
          padding: "8px 12px",
        }}
      >
        enter
      </button>

      {/* conexiones */}
      <svg
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        {edges.map((edge, i) => {
          const from = nodes.find((n) => n.id === edge.from);
          const to = nodes.find((n) => n.id === edge.to);

          if (!from || !to) return null;

          return (
            <line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="white"
              strokeOpacity="0.15"
            />
          );
        })}
      </svg>

      {/* nodos */}
      {nodes.map((node) => (
        <div
          key={node.id}
          onClick={() => explore(node.label, node)}
          style={{
            position: "absolute",
            top: node.y,
            left: node.x,
            transform: "translate(-50%, -50%)",
            cursor: "pointer",
          }}
        >
          {/* media */}
          {node.media && node.media.endsWith(".mp4") ? (
            <video
              src={node.media}
              autoPlay
              loop
              muted
              style={{
                width: 120,
                opacity: 0.6,
                mixBlendMode: "screen",
              }}
            />
          ) : node.media ? (
            <img
              src={node.media}
              style={{
                width: 120,
                opacity: 0.5,
                mixBlendMode: "screen",
                filter: "grayscale(100%) contrast(120%)",
              }}
            />
          ) : null}

          {/* texto */}
          <div
            style={{
              color: "white",
              fontSize: "10px",
              marginTop: 4,
              maxWidth: 120,
            }}
          >
            {node.label}
          </div>
        </div>
      ))}
    </main>
  );
}