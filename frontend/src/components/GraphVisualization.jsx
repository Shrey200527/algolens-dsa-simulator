import {useState,useEffect} from "react";

const POSITIONS={

A:{x:120,y:80},
B:{x:280,y:50},
C:{x:280,y:200},
D:{x:440,y:130}

};


const GraphVisualization=({
 graph,
 startNode,
 goalNode,
 results
})=>{

const [edges,setEdges]=
 useState([]);

useEffect(()=>{

 try{

   const parsed=
    JSON.parse(graph);

   const temp=[];

   for(
    const from in parsed
   ){

    for(
     const to in parsed[from]
    ){

      temp.push({

       from,

       to,

       weight:
       parsed[from][to]

      });

    }

   }

   setEdges(temp);

 }

 catch(e){

   console.log(
    "graph parse error"
   );

 }

},[graph]);


const cost=

results?.metrics?.[
 results?.winner
]?.path_cost || "-";


return(

<div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6">

<div className="flex items-center justify-between mb-5">

<h2 className="text-sm font-mono text-emerald-300 uppercase">
Graph Visualization
</h2>

</div>



<svg
viewBox="0 0 560 260"
className="w-full"
>

{edges.map(
(e,i)=>{

const p1=
 POSITIONS[e.from];

const p2=
 POSITIONS[e.to];

if(!p1||!p2)
 return null;

return(

<g key={i}>

<line

x1={p1.x}
y1={p1.y}

x2={p2.x}
y2={p2.y}

stroke="#22d3ee"

strokeWidth="2"

/>

<text

x={(p1.x+p2.x)/2}

y={(p1.y+p2.y)/2-10}

fill="#22d3ee"

fontSize="10"

>

{e.weight}

</text>

</g>

);

})}



{Object.entries(
POSITIONS
).map(
([id,p])=>(

<g key={id}>

<circle

cx={p.x}

cy={p.y}

r="18"

fill={
id===startNode
?"#064e3b"

:id===goalNode
?"#4c0519"

:"#083344"
}

stroke={
id===startNode
?"#10b981"

:id===goalNode
?"#f43f5e"

:"#22d3ee"
}

strokeWidth="2"

/>


<text

x={p.x}

y={p.y+5}

textAnchor="middle"

fill="white"

>

{id}

</text>

</g>

)

)}

</svg>



<div className="
mt-4
px-3
py-2
rounded-xl
bg-cyan-950/30
border
border-cyan-900/30
text-center
">

<span className="text-cyan-300">

Optimal Path:

{startNode}

→

{goalNode}

</span>

<span className="ml-4 text-slate-400">

(cost:

{cost}

)

</span>

</div>

</div>

);

};

export default GraphVisualization;