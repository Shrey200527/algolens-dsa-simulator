import { useEffect, useState } from "react";

const ALGO_COLORS = {
  BFS: { border: "border-violet-500/50", accent: "text-violet-300", bg: "bg-violet-500/10", dot: "bg-violet-400" },
  Dijkstra: { border: "border-amber-500/50", accent: "text-amber-300", bg: "bg-amber-500/10", dot: "bg-amber-400" },
  "A*": { border: "border-cyan-500/50", accent: "text-cyan-300", bg: "bg-cyan-500/10", dot: "bg-cyan-400" },
};

const MetricRow = ({ label, value, unit }) => (
  <div className="flex items-center justify-between py-2 border-b border-slate-800/60 last:border-0">
    <span className="text-xs font-mono text-slate-500 tracking-wider uppercase">{label}</span>
    <span className="text-sm font-mono text-slate-200 tabular-nums">
      {value}
      {unit && <span className="text-xs text-slate-500 ml-1">{unit}</span>}
    </span>
  </div>
);

const AlgoCard = ({ name, metrics, isWinner, delay }) => {
  const [visible, setVisible] = useState(false);
  const colors = ALGO_COLORS[name] || ALGO_COLORS.BFS;

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div className={`relative bg-slate-900/70 border ${colors.border} rounded-2xl p-5 backdrop-blur-sm transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"} ${isWinner ? "ring-1 ring-cyan-500/40 shadow-lg shadow-cyan-500/10" : ""}`}>
      {isWinner && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-cyan-500 text-xs font-mono font-bold text-slate-900 tracking-wider">
          WINNER
        </div>
      )}

      <div className="flex items-center gap-2 mb-4">
        <div className={`w-2 h-2 rounded-full ${colors.dot}`} />
        <h3 className={`text-base font-mono font-bold ${colors.accent}`}>{name}</h3>
      </div>

      <div className={`inline-block px-2 py-1 rounded-lg text-xs font-mono ${colors.bg} ${colors.accent} mb-4`}>
        Pathfinding Algorithm
      </div>

      <div>
        <MetricRow
          label="Execution Time"
          value={metrics.time_ms ?? "—"}
          unit={typeof metrics.time_ms === "number" ? "ms" : ""}
        />
        <MetricRow
          label="Nodes Explored"
          value={metrics.nodes_explored ?? "—"}
        />
        <MetricRow
          label="Path Cost"
          value={metrics.path_cost ?? "—"}
        />
      </div>
    </div>
  );
};

const ResultsDashboard = ({ results, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {["BFS", "Dijkstra", "A*"].map((name) => (
          <div key={name} className="bg-slate-900/40 border border-slate-800/40 rounded-2xl p-5 animate-pulse">
            <div className="h-4 bg-slate-800 rounded w-1/3 mb-4" />
            <div className="space-y-3">
              <div className="h-3 bg-slate-800 rounded" />
              <div className="h-3 bg-slate-800 rounded w-2/3" />
              <div className="h-3 bg-slate-800 rounded w-3/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!results) return null;

  const { metrics, winner } = results;

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-6 bg-cyan-400 rounded-full" />
        <h2 className="text-sm font-mono tracking-widest text-cyan-300 uppercase">Algorithm Results</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(metrics).map(([name, m], i) => (
          <AlgoCard
            key={name}
            name={name}
            metrics={m}
            isWinner={name === winner}
            delay={i * 150}
          />
        ))}
      </div>
    </div>
  );
};

export default ResultsDashboard;