// Split on stable JSON section boundaries. A length change in the live fleet
// then leaves the deployment, phase snapshot and dictionaries reusable.
export function blocks(text){
 const cuts=[0];
 for(const m of text.matchAll(/"(?:instances|initialScene|terrain|specialRuntime|settlementRuntime|attackBatchRuntime|phaseFinishRuntime|observedRoundReports|fleetEncoding|table|aviationRuntime|reconMemory|movementRuntime|groups)":(?=[{[])/g)){
  if(m.index-cuts.at(-1)>16384)cuts.push(m.index);
 }
 cuts.push(text.length);
 const out=[];
 for(let i=1;i<cuts.length;i++){
  for(let a=cuts[i-1];a<cuts[i];a+=65536)out.push(text.slice(a,Math.min(a+65536,cuts[i])));
 }
 return out;
}
