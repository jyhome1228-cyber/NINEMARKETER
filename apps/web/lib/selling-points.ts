import type {ProductData,Row} from './product-data';
import {purchasePurposes} from './purchase-purpose';
const norm=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
const risky=/(완치|치료|예방|부작용\s*없|무조건|보장|최고|최초|유일|1\s*위|임상|인증|특허|경쟁사|타사|비교\s*우위|[0-9]+\s*배\s*(효과|개선))/;
const generic=/^(좋은|우수한|뛰어난|특별한|프리미엄|고품질|고급|최고급|편리한|좋아요|품질)$/;
const numeric=/\d+(?:[.,]\d+)?\s*(?:mg|kg|ml|mm|cm|wh|mah|w|g|l|개|매|포|정|시간|분|%)(?![a-z])/i;
export type SellingPoint={row:Row;score:number;purposes:string[];valueKind:'functional'|'experiential'|'information';specificity:'concrete'|'descriptive'|'generic';review:string[];eligible:boolean};
export function sellingPoints(data:ProductData,productId:string):SellingPoint[]{
 const rows=data.rows.filter(r=>r.productId===productId&&r.status==='verified'&&r.value.trim());
 const restrictions=rows.filter(r=>r.category==='restriction').map(r=>norm(r.value)).filter(Boolean);
 const purposes=purchasePurposes(data,productId);
 const seen=new Set<string>();const result:SellingPoint[]=[];
 for(const row of rows.filter(r=>['feature','ingredient','volume'].includes(r.category))){
  const key=norm(row.value);if(seen.has(key))continue;seen.add(key);
  const linked=purposes.filter(p=>p.matches.some(m=>m.rowId===row.id));
  const specificity=numeric.test(row.value)?'concrete':generic.test(row.value.trim())||row.value.trim().length<3?'generic':'descriptive';
  const review:string[]=[];
  if(restrictions.some(r=>key.includes(r)))review.push('사용자 지정 제한 문구 포함');
  if(risky.test(row.value))review.push('효능·인증·비교 표현 증빙 확인 필요');
  if(specificity==='generic')review.push('구체적 특징 추가 필요');
  if(/(아니|않[은는]|없[는음]|미포함|제외)/.test(row.value))review.push('부정·제외 문맥 직접 확인');
  const valueKind=row.category!=='feature'?'information':linked.some(p=>['sensory','design','gift','premium'].includes(p.id))?'experiential':'functional';
  const score=(row.category==='feature'?6:2)+(specificity==='concrete'?4:specificity==='descriptive'?2:0)+Math.min(4,linked.length)+(row.evidence?1:0);
  result.push({row,score,purposes:linked.map(p=>p.label),valueKind,specificity,review,eligible:review.length===0});
 }
 return result.sort((a,b)=>Number(b.eligible)-Number(a.eligible)||b.score-a.score||a.row.id.localeCompare(b.row.id));
}
export function prioritizedFeatures(data:ProductData,productId:string){return sellingPoints(data,productId).filter(p=>p.eligible&&p.row.category==='feature').map(p=>p.row);}
