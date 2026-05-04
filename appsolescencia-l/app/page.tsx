"use client";

import { useState } from "react";

type Node = {
  id: number;
  label: string;
  x: number;
  y: number;
};

type Edge = {
  from: number;
  to: number;
};

export default function Home() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [image, setImage] = useState("");

  const explore = async (input: string) => {
    const res = await fetch("/api/agent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();
    console.log("DATA:", data);

    const newNodeId = Date.now();

    // 🧠 NODOS CORRECTOS
    const projectNode: Node = {
      id: newNodeId,
      label: data.project,
      x: Math.random() * 600,
      y: Math.random() * 400,
    };

    const connectionNode: Node = {
      id: newNodeId + 1,
      label: data.connection,
      x: Math.random() * 600,
      y: Math.random() * 400,
    };

    const questionNode: Node = {
      id: newNodeId + 2,
      label: data.question,
      x: Math.random() * 600,
      y: Math.random() * 400,
    };

    // 🔗 GUARDAR NODOS
    setNodes((prev) => [...prev, projectNode, connectionNode, questionNode]);

    // 🔗 CONEXIONES (grafo real)
    setEdges((prev) => [
      ...prev,
      { from: projectNode.id, to: connectionNode.id },
      { from: connectionNode.id, to: questionNode.id },
    ]);

    setImage(data.image);
  };

  return (
    <main
      style={{
        height: "100vh",
        background: "black",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* botón inicial */}
      <button
        onClick={() => explore("ritual")}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 10,
        }}
      >
        enter
      </button>

      {/* SVG conexiones */}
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
              strokeOpacity="0.2"
            />
          );
        })}
      </svg>

      {/* nodos */}
      {nodes.map((node) => (
        <div
          key={node.id}
          onClick={() => explore(node.label)}
          style={{
            position: "absolute",
            top: node.y,
            left: node.x,
            cursor: "pointer",
            opacity: 0.85,
            fontSize: "12px",
            maxWidth: "140px",
          }}
        >
          {node.label}
        </div>
      ))}

      {/* imagen */}
      {image && (
        <img
          src={image}
          style={{
            position: "absolute",
            bottom: 20,
            right: 20,
            width: 300,
            opacity: 0.4,
            mixBlendMode: "screen",
            filter: "grayscale(100%) contrast(120%)",
          }}
        />
      )}
    </main>
  );
}