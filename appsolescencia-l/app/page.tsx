"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");

  const sendMessage = async () => {
    const res = await fetch("/api/agent", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ message: input }),
});

    const data = await res.json();
    setResponse(data.reply);
  };

  return (
    <main style={{ padding: 40 }}>
      <h1>Enter the system</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Describe what you're looking for"
        style={{ padding: 10, width: "300px" }}
      />

      <button onClick={sendMessage} style={{ marginLeft: 10 }}>
        →
      </button>

      <p style={{ marginTop: 20, whiteSpace: "pre-line" }}>
        {response}
      </p>
    </main>
  );
}