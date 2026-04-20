import {useState} from "react";
import {compareAlgorithms} from "../services/api";

const ComparePanel = ({
 graphInput,
 startNode,
 goalNode,
 problemType,
 onRun
}) => {

const [loading,setLoading]=useState(false);

const [error,setError]=useState("");


const handleCompare = async()=>{

 try{

   setLoading(true);

   setError("");

   let result;


   // -------------------
   // SHORTEST PATH
   // -------------------

   if(problemType==="Shortest Path"){

      const raw=
        JSON.parse(
          graphInput
        );

      const converted={};

      for(
       const node in raw
      ){

       converted[node]=
        Object.entries(
         raw[node]
        );

      }

      result=
       await compareAlgorithms({

         graph:converted,

         start:startNode,

         goal:goalNode

       });

   }



   // -------------------
   // KNAPSACK
   // -------------------

   else if(
    problemType==="Knapsack"
   ){

      const res=
       await fetch(
        "http://127.0.0.1:5000/compare_knapsack",
        {

         method:"POST",

         headers:{
          "Content-Type":
          "application/json"
         },

         body:JSON.stringify({

           weights:[10,20,30],

           values:[60,100,120],

           capacity:50

         })

        }
       );

      result=
       await res.json();

   }



   // -------------------
   // LCS
   // -------------------

   else if(
    problemType==="LCS"
   ){

      const res=
       await fetch(
        "http://127.0.0.1:5000/lcs",
        {

         method:"POST",

         headers:{
          "Content-Type":
          "application/json"
         },

         body:JSON.stringify({

           string1:"ABCBDAB",

           string2:"BDCAB"

         })

        }
       );

      const lcsRaw=
       await res.json();


      result={

       metrics:{

        "LCS":{

         time_ms:0,

         nodes_explored:"-",

         path_cost:
           lcsRaw.lcs_length

        }

       },

       winner:"LCS",

       ranking:["LCS"]

      };

   }



   await new Promise(
    r=>setTimeout(
      r,
      1500
    )
   );


   if(onRun){

    onRun(
      result
    );

   }

 }

 catch(err){

   console.error(
    err
   );

   setError(
    err.message
   );

 }

 finally{

   setLoading(false);

 }

};



return(

<div className="space-y-3">

<button

 onClick={handleCompare}

 disabled={loading}

 className="
 w-full
 relative
 group
 overflow-hidden
 rounded-2xl
 py-4
 px-6
 font-mono
 font-bold
 text-sm
 tracking-widest
 uppercase
 transition-all
 duration-300
 disabled:opacity-50
 disabled:cursor-not-allowed
 "

 style={{

 background:

 loading

 ? "linear-gradient(135deg,#1e293b,#1e293b)"

 : "linear-gradient(135deg,#0891b2,#4f46e5)",

 boxShadow:

 loading

 ? "none"

 : "0 0 40px rgba(8,145,178,0.25)"

 }}

>

<span className="
relative
z-10
flex
items-center
justify-center
gap-3
text-white
">

{loading ? (

<>

<svg
 className="animate-spin h-4 w-4"
 viewBox="0 0 24 24"
 fill="none"
>

<circle
 className="opacity-25"
 cx="12"
 cy="12"
 r="10"
 stroke="currentColor"
 strokeWidth="4"
/>

<path
 className="opacity-75"
 fill="currentColor"
 d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
/>

</svg>

Running Simulation...

</>

)

:

(

<>

<span>⚡</span>

Run Algorithm Comparison

</>

)}

</span>


{!loading && (

<div className="
absolute
inset-0
bg-white/0
group-hover:bg-white/5
transition-colors
duration-300
"/>

)}

</button>



{error && (

<div className="
flex
items-start
gap-3
px-4
py-3
rounded-xl
bg-rose-500/10
border
border-rose-500/30
">

<span className="
text-rose-400
text-sm
mt-0.5
">

⚠

</span>

<div>

<p className="
text-xs
font-mono
font-bold
text-rose-400
mb-1
">

Connection Error

</p>

<p className="
text-xs
font-mono
text-slate-400
">

{error}

</p>

</div>

</div>

)}

</div>

);

};

export default ComparePanel;