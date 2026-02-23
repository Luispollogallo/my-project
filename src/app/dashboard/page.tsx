"use client";
import { useState, useEffect } from "react";

export default function DashboardAGI() {
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<string[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const executeTask = async () => {
    if (!input) return;
    setLoading(true);
    setLogs((prev) => [...prev, `🧠 Procesando: "${input}"`]);
    const res = await fetch("/api/agi/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ problem: input }),
    });
    const data = await res.json();
    setLoading(false);
    if (data.result) {
      setLogs((prev) => [
        ...prev,
        "🤔 Razonamiento: " + data.result.reasoning,
        "⚙️ Acción: " + data.result.action,
      ]);
      loadMemory();
    } else {
      setLogs((prev) => [...prev, "❌ Error al ejecutar"]);
    }
  };

  const loadMemory = async () => {
    const res = await fetch("/api/agi/memory");
    const data = await res.json();
    if (data.history) setHistory(data.history);
  };

  useEffect(() => {
    loadMemory();
  }, []);

  return (
    <div className="min-h-screen bg-black text-green-400 p-8 font-mono">
      <h1 className="text-3xl mb-2">🛡️ C4-ULTRA ∞ / OMNISENTINEL v11.0</h1>
      <h2 className="text-xl mb-6">Supremo Arquitecto de Realidades: #GALLO_CABAÑAS</h2>

      <div className="flex gap-2 mb-4">
        <input
          className="flex-1 p-2 bg-gray-900 border border-green-600 rounded"
          placeholder="Describe la tarea o problema..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={executeTask}
          disabled={loading}
          className="bg-green-600 text-black px-4 py-2 rounded hover:bg-green-700"
        >
          {loading ? "Procesando..." : "⚙️ Ejecutar"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-gray-900 p-4 rounded border border-green-600">
          <h3 className="text-lg mb-2">🧩 Razonamiento en tiempo real</h3>
          <div className="max-h-[60vh] overflow-y-auto">
            {logs.map((log, i) => (
              <p key={i} className="mb-2">{log}</p>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 p-4 rounded border border-green-600">
          <h3 className="text-lg mb-2">💾 Memoria Persistente</h3>
          <div className="max-h-[60vh] overflow-y-auto">
            {history.length === 0 && <p className="text-gray-500">Sin registros previos.</p>}
            {history.map((h, i) => (
              <div key={i} className="mb-3">
                <p className="text-green-400">🧠 {h.topic}</p>
                <p className="text-green-300 text-sm">→ {h.reasoning}</p>
                <p className="text-green-200 text-sm">⚙️ {h.action}</p>
                <p className="text-xs text-gray-400">{h.timestamp}</p>
                <hr className="border-green-800 my-2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
