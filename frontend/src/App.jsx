import {useState} from "react";

import Hero from "./components/Hero";

import GraphInput,{
 SAMPLE_GRAPH
}
from "./components/GraphInput";

import ComparePanel from "./components/ComparePanel";

import ResultsDashboard from "./components/ResultsDashboard";

import WinnerCard from "./components/WinnerCard";

import RankingPanel from "./components/RankingPanel";

import GraphVisualization from "./components/GraphVisualization";

import RecommendationPanel from "./components/RecommendationPanel";

import {
 getRecommendation
}
from "./services/api";



export default function App(){

const [graph,setGraph]=
 useState(
  SAMPLE_GRAPH
 );

const [startNode,setStartNode]=
 useState("A");

const [goalNode,setGoalNode]=
 useState("D");


/* FIXED */
const [problemType,setProblemType]=
 useState(
  "Shortest Path"
 );


const [results,setResults]=
 useState(null);


const [recommendation,
 setRecommendation]=
 useState(null);


const [recLoading,
 setRecLoading]=
 useState(false);


const [recError,
 setRecError]=
 useState(null);



/* Called after ComparePanel returns result */
const handleResults=
 async(result)=>{

   setResults(
    result
   );

   try{

    setRecLoading(true);

    setRecError(null);

    const reasons={

      "BFS":[
      "Suitable for unweighted shortest paths",
      "Explored fewer levels efficiently",
      "Lowest measured runtime",
      "Low algorithmic overhead"
      ],
      
      "Dijkstra":[
      "Supports weighted edges correctly",
      "Found minimum cost path",
      "Efficient for this graph",
      "Better fit than BFS for weighted search"
      ],
      
      "A*":[
      "Heuristic reduced search space",
      "Found optimal path efficiently",
      "Lowest execution time",
      "Strong goal-directed search"
      ],
      
      "Bellman-Ford":[
      "Negative edges detected",
      "Safest valid algorithm",
      "Correct where Dijkstra may fail",
      "Correctness prioritized over speed"
      ],
      
      "LCS":[
      "Appropriate for sequence matching",
      "Dynamic programming gives optimal result",
      "Correct algorithm for this problem"
      ]
      
      };
      
      
      setRecommendation({
      
      recommended_algorithm:
      result.winner,
      
      reasons:
      reasons[
       result.winner
      ] || []
      
      });
   }

   catch(err){

    setRecError(
      err.message
    );

   }

   finally{

    setRecLoading(false);

   }

};



return(

<div className="min-h-screen bg-slate-950 text-slate-100">

<div className="relative z-10">

<Hero/>

<main className="max-w-7xl mx-auto px-4 py-10 space-y-8">


<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

<div className="space-y-4">


<GraphInput

 graph={graph}
 setGraph={setGraph}

 startNode={startNode}
 setStartNode={setStartNode}

 goalNode={goalNode}
 setGoalNode={setGoalNode}

 problemType={problemType}
 setProblemType={setProblemType}

/>



<ComparePanel

 graphInput={graph}

 startNode={startNode}

 goalNode={goalNode}

 problemType={problemType}

 onRun={handleResults}

/>


</div>


<GraphVisualization

 startNode={startNode}
 graph={graph}
 goalNode={goalNode}
 results={results}
/>


</div>



{results?.ranking && (

<ResultsDashboard

 results={results}

/>

)}



{results && (

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

<WinnerCard

 winner={results?.winner}

/>

<RankingPanel

 ranking={results?.ranking}

/>

</div>

)}



{(recommendation
 || recLoading
 || recError) && (

<RecommendationPanel

 recommendation={
  recommendation
 }

 loading={
  recLoading
 }

 error={
  recError
 }

/>

)}



</main>



<footer className="border-t border-slate-800 mt-16 py-8 text-center">

<p className="text-xs font-mono text-slate-600">

AlgoLens — Algorithm Decision Simulator

</p>

</footer>


</div>

</div>

);

}