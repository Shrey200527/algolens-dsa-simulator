const RecommendationPanel = ({
  recommendation,
  loading,
  error
 }) => {
 
 if(loading){
 
 return(
 
 <div className="
 bg-slate-900/60
 border
 border-slate-700
 rounded-2xl
 p-6
 ">
 
 <h2 className="
 text-sm
 font-mono
 text-indigo-300
 uppercase
 mb-5
 ">
 
 Decision Recommendation
 
 </h2>
 
 <p className="text-slate-400">
 
 Generating recommendation...
 
 </p>
 
 </div>
 
 );
 
 }
 
 
 
 if(error){
 
 return(
 
 <div className="
 bg-slate-900/60
 border
 border-rose-500/30
 rounded-2xl
 p-6
 ">
 
 <h2 className="
 text-sm
 font-mono
 text-indigo-300
 uppercase
 mb-5
 ">
 
 Decision Recommendation
 
 </h2>
 
 <p className="text-rose-400">
 
 {error}
 
 </p>
 
 </div>
 
 );
 
 }
 
 
 
 return(
 
 <div className="
 bg-slate-900/60
 border
 border-slate-700
 rounded-2xl
 p-6
 ">
 
 <h2 className="
 text-sm
 font-mono
 text-indigo-300
 uppercase
 mb-5
 ">
 
 Decision Recommendation
 
 </h2>
 
 
 
 <div className="
 rounded-xl
 border
 border-indigo-800
 bg-indigo-950/30
 p-5
 ">
 
 <p className="
 text-cyan-300
 font-mono
 text-lg
 mb-4
 ">
 
 🧠 Recommended Algorithm:
 
 <strong className="ml-2">
 
 {recommendation?.recommended_algorithm}
 
 </strong>
 
 </p>
 
 
 
 {/* WHY CHOSEN */}
 
 {recommendation?.reasons?.length>0 && (
 
 <div>
 
 <p className="
 text-emerald-300
 font-mono
 mb-3
 ">
 
 Why Chosen:
 
 </p>
 
 <ul className="
 space-y-2
 text-slate-300
 font-mono
 text-sm
 list-disc
 pl-6
 ">
 
 {recommendation.reasons.map(
 (reason,i)=>(
 
 <li key={i}>
 
 {reason}
 
 </li>
 
 ))}
 
 </ul>
 
 </div>
 
 )}
 
 </div>
 
 </div>
 
 );
 
 };
 
 export default RecommendationPanel;