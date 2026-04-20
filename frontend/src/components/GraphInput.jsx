const SAMPLE_GRAPH = `{
  "A":{"B":1,"C":4},
  "B":{"A":1,"C":2,"D":5},
  "C":{"A":4,"B":2,"D":1},
  "D":{"B":5,"C":1}
  }`;
  
  
  const GraphInput = ({
   graph,
   setGraph,
  
   startNode,
   setStartNode,
  
   goalNode,
   setGoalNode,
  
   problemType,
   setProblemType
  
  }) => {
  
  return (
  
  <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
  
  <div className="flex items-center gap-2 mb-5">
  
  <div className="w-1 h-6 bg-cyan-400 rounded-full"/>
  
  <h2 className="text-sm font-mono tracking-widest text-cyan-300 uppercase">
  Problem Simulator
  </h2>
  
  </div>
  
  
  <div className="space-y-5">
  
  
  {/* -------------------- */}
  {/* Problem Type FIRST */}
  {/* -------------------- */}
  
  <div>
  
  <label className="block text-xs font-mono text-slate-400 mb-2 uppercase">
  Problem Type
  </label>
  
  <select
  
   value={problemType}
  
   onChange={(e)=>
     setProblemType(
      e.target.value
     )
   }
  
   className="w-full bg-slate-950/80 border border-slate-700 rounded-xl px-4 py-3"
  
  >
  
  <option value="Shortest Path">
  Shortest Path
  </option>
  
  <option value="Knapsack">
  Knapsack
  </option>
  
  <option value="LCS">
  LCS
  </option>
  
  </select>
  
  </div>
  
  
  
  {/* -------------------- */}
  {/* Graph Input */}
  {/* Only for Shortest Path */}
  {/* -------------------- */}
  
  {problemType==="Shortest Path" && (
  
  <>
  
  <div>
  
  <label className="block text-xs font-mono text-slate-400 mb-2 uppercase">
  Graph Definition
  </label>
  
  <div className="relative">
  
  <textarea
  
   value={graph}
  
   onChange={(e)=>
    setGraph(
     e.target.value
    )
   }
  
   rows={8}
  
   className="w-full bg-slate-950/80 border border-slate-700 rounded-xl px-4 py-3 text-sm font-mono text-cyan-100"
  
   placeholder={SAMPLE_GRAPH}
  
  />
  
  
  <button
  
   onClick={()=>
     setGraph(
      SAMPLE_GRAPH
     )
   }
  
   className="absolute top-2 right-2 text-xs"
  
  >
  
  reset sample
  
  </button>
  
  </div>
  
  </div>
  
  
  
  <div className="grid grid-cols-2 gap-4">
  
  <div>
  
  <label className="block text-xs mb-2">
  Start Node
  </label>
  
  <input
  
   value={startNode}
  
   onChange={(e)=>
    setStartNode(
     e.target.value.toUpperCase()
    )
   }
  
   className="w-full bg-slate-950/80 border border-slate-700 rounded-xl px-4 py-3 text-center"
  
  />
  
  </div>
  
  
  <div>
  
  <label className="block text-xs mb-2">
  Goal Node
  </label>
  
  <input
  
   value={goalNode}
  
   onChange={(e)=>
    setGoalNode(
     e.target.value.toUpperCase()
    )
   }
  
   className="w-full bg-slate-950/80 border border-slate-700 rounded-xl px-4 py-3 text-center"
  
  />
  
  </div>
  
  </div>
  
  </>
  
  )}
  
  
  
  {/* -------------------- */}
  {/* Knapsack Inputs */}
  {/* -------------------- */}
  
  {problemType==="Knapsack" && (
  
  <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-700">
  
  <p className="font-mono text-cyan-300 mb-2">
  Sample Knapsack Input
  </p>
  
  <p className="text-sm">
  Weights:
  [10,20,30]
  </p>
  
  <p className="text-sm">
  Values:
  [60,100,120]
  </p>
  
  <p className="text-sm">
  Capacity:
  50
  </p>
  
  </div>
  
  )}
  
  
  
  {/* -------------------- */}
  {/* LCS Inputs */}
  {/* -------------------- */}
  
  {problemType==="LCS" && (
  
  <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-700">
  
  <p className="font-mono text-cyan-300 mb-2">
  Sample LCS Input
  </p>
  
  <p className="text-sm">
  String 1:
  ABCBDAB
  </p>
  
  <p className="text-sm">
  String 2:
  BDCAB
  </p>
  
  </div>
  
  )}
  
  
  </div>
  
  </div>
  
  );
  
  };
  
  
  export {SAMPLE_GRAPH};
  
  export default GraphInput;