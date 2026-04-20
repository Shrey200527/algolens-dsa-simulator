import { useEffect, useState } from "react";

const ALGO_EMOJI = { BFS: "🔵", Dijkstra: "🟡", "A*": "🩵" };

const WinnerCard = ({ winner, loading }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (winner) {
      setVisible(false);
      const t = setTimeout(() => setVisible(true), 100);
      return () => clearTimeout(t);
    }
  }, [winner]);

  if (loading) {
    return (
      <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 animate-pulse">
        <div className="h-4 bg-slate-800 rounded w-1/3 mb-4" />
        <div className="h-10 bg-slate-800 rounded w-1/2" />
      </div>
    );
  }

  if (!winner) return null;

  return (
    <div className={`relative bg-slate-900/60 border border-cyan-500/40 rounded-2xl p-6 backdrop-blur-sm overflow-hidden transition-all duration-700 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-indigo-500/5 pointer-events-none" />

      <div className="flex items-center gap-2 mb-3">
        <div className="w-1 h-6 bg-cyan-400 rounded-full" />
        <h2 className="text-sm font-mono tracking-widest text-cyan-300 uppercase">Winner</h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-2xl">
          {ALGO_EMOJI[winner] || "🏆"}
        </div>
        <div>
          <div className="text-3xl font-black font-mono text-white tracking-tight">{winner}</div>
          <div className="text-xs font-mono text-slate-500 mt-1">Fastest runtime for current scenario</div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 w-fit">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-xs font-mono text-emerald-400">Optimal algorithm selected</span>
      </div>
    </div>
  );
};

export default WinnerCard;