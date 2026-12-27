import {gazeForm} from './unit-icon-renderer.js?v=5930r32';

// Only immutable, catalogued geometry. Never forward the live unit's HP,
// sections, fires, deck count, expenditure or the current viewpoint.
export const edition='5930.41.1';
export const labels={side:'侧视',top:'俯视',angle:'斜视'};
export function catalogForm(s,branch=s?.branch,size=s?.sizeLevel){
 if(!s||s.special||s.building||!['navy','air','army'].includes(branch))return null;
 // Legacy branch-only entries follow the catalog editor's own preview rules.
 const field={navy:'naval',air:'aircraft',army:'army'}[branch];
 const snapshot=s[field]?s:{...s,[field]:{}};
 const form=gazeForm({branch,snapshot,sizeLevel:size,observationOwn:false,observationLevel:'identified'},0);
 const plan=form?.layout?.plan;
 if(!plan||plan.branch!==branch)return null;
 return {plan,length:form.length,key:JSON.stringify([edition,form.length,plan])};
}
