import { useEffect, useState } from "react";

const MEDALS = ["🥇", "🥈", "🥉"];
const RANK_LABELS = ["1st", "2nd", "3rd"];
const RANK_COLORS = [
  "border-amber-400/50 bg-amber-500/10 text-amber-300",
  "border-slate-500/50 bg-slate-500/10 text-slate-300",
  "border-orange-700/50 bg-orange-800/10 text-orange-400",
];

const RankingPanel = ({ ranking, loading }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (ranking?.length) {
      setVisible(false);
      const t = setTimeout(() => setVisible(true), 200);
      return () => clearTimeout(t);
    }
  }, [ranking]);

  if (loading) {
    return (
      <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 animate-pulse">
        <div className="h-4 bg-slate-800 rounded w-1/3 mb-4" />
        <div className="space-y-3">
          {[0, 1, 2].map((i) => <div key={i} className="h-10 bg-slate-800 rounded-xl" />)}
        </div>
      </div>
    );
  }

  if (!ranking?.length) return null;

  return (
    <div className={`bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
      <div className="flex items-center gap-2 mb-5">
        <div className="w-1 h-6 bg-indigo-400 rounded-full" />
        <h2 className="text-sm font-mono tracking-widest text-indigo-300 uppercase">Algorithm Ranking</h2>
      </div>

      <div className="space-y-3">
        {ranking.map((algo, i) => (
          <div
            key={algo}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl border transition-all duration-500 ${RANK_COLORS[i] || "border-slate-700 text-slate-400"}`}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <span className="text-xl">{MEDALS[i]}</span>
            <div className="flex-1">
              <span className="font-mono font-bold text-sm">{algo}</span>
            </div>
            <span className="text-xs font-mono opacity-60">{RANK_LABELS[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RankingPanel;