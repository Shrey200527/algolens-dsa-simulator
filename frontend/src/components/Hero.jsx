import { useEffect, useState } from "react";

const Hero = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <header className="relative overflow-hidden border-b border-cyan-900/40">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(34,211,238,0.3) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(34,211,238,0.3) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />
      {/* Radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className={`relative z-10 max-w-7xl mx-auto px-6 py-16 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-mono tracking-[0.3em] text-cyan-400/70 uppercase">Academic Research Tool v1.0</span>
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        </div>

        <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none mb-4"
          style={{ fontFamily: "'DM Mono', 'Courier New', monospace" }}>
          <span className="text-white">Algo</span>
          <span className="text-transparent bg-clip-text"
            style={{ backgroundImage: "linear-gradient(90deg, #22d3ee, #6366f1)" }}>
            Lens
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-8 font-light tracking-wide">
          A simulation framework for understanding{" "}
          <span className="text-cyan-300 font-medium">algorithmic decision-making</span>.
          Compare, visualize, and analyze pathfinding algorithms in real-time.
        </p>

        <div className="flex flex-wrap gap-3">
          {["BFS", "Dijkstra", "A*", "Knapsack", "LCS"].map((algo, i) => (
            <span
              key={algo}
              className="px-3 py-1 rounded-full text-xs font-mono border border-cyan-800/60 text-cyan-400/80 bg-cyan-950/30"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {algo}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Hero;