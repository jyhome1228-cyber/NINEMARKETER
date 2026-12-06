import type {ProductData} from './product-data';
import type {MarketingPlan} from './marketing';
import {sellingPoints} from './selling-points';
import {calculateOffer} from './pricing';
type Hook=MarketingPlan['hooks'][number];
const norm=(s:string)=>s.normalize('NFKC').replace(/\s+/g,'').toLowerCase();
export function composedHooks(data:ProductData,productId:string):Hook[]{
 if(data.copyMode==='original')return [];
 const rows=data.rows.filter(r=>r.productId===productId&&r.status==='verified');
 const product=rows.find(r=>r.category==='product');if(!product)return [];
 const points=sellingPoints(data,productId).filter(p=>p.eligible&&p.row.category==='feature');
 const restrictions=rows.filter(r=>r.category==='restriction').map(r=>norm(r.value)).filter(Boolean);
 const result:Hook[]=[];const seen=new Set<string>();
 const add=(headline:string,subline:string,ids:string[])=>{if(Array.from(headline).length>32||Array.from(subline).length>100||restrictions.some(r=>norm(headline+' '+subline).includes(r))||seen.has(norm(headline)))return;seen.add(norm(headline));result.push({headline,subline,sourceIds:[...new Set([product.id,...ids])]});};
 // Closed transformations: exact phrases only. Do not infer a benefit from a loose keyword.
 const exact:Record<string,string>={'간편한섭취':'섭취는 간편하게.','간편한사용':'사용은 간편하게.','개별포장':'하나씩 꺼내는 개별 포장.','휴대용소포장':'휴대를 위한 소포장.','은은한향':'은은하게 느껴지는 향.','부드러운식감':'부드러운 식감.','매일사용':'매일 사용하는 제품.','무향':'향을 더하지 않은 제품.'};
 for(const p of points.slice(0,8)){const v=p.row.value.trim();const h=exact[norm(v)];if(h&&norm(v)!=='무향')add(h,product.value+' · '+v,[p.row.id]);}
 // Pair two independently confirmed exact phrases, without implying causation.
 const pairs=[['대용량구성','휴대용소포장','대용량과 휴대용 소포장, 두 가지 구성.'],['간편한섭취','개별포장','개별 포장으로, 섭취는 간편하게.'],['은은한향','부드러운식감','은은한 향, 부드러운 식감.']];
 for(const [a,b,h] of pairs){const x=points.find(p=>norm(p.row.value)===a),y=points.find(p=>norm(p.row.value)===b);if(x&&y)add(h,product.value+' · '+x.row.value+' / '+y.row.value,[x.row.id,y.row.id]);}
 return result;
}
export function offerCopy(data:ProductData,productId:string){const verified=new Set(data.rows.filter(r=>r.productId===productId&&r.status==='verified'&&['price','option'].includes(r.category)).map(r=>r.id));return data.options.filter(o=>o.productId===productId&&o.status==='verified'&&o.sourceRowIds.length&&o.sourceRowIds.every(id=>verified.has(id))).map(o=>{const v=calculateOffer(o.quantity,o.priceKRW,o.terms);const headline=v.paid!==null&&v.bonus>0?v.paid+'개 구매하면, '+v.bonus+'개 더.':o.label+' · '+v.quantity+'개';const body='총 '+v.quantity+'개 · '+v.priceKRW.toLocaleString('ko-KR')+'원'+(v.discountPercent!==null&&v.discountPercent>0?' · '+v.discountPercent+'% 할인':'');return {headline,body,sourceIds:o.sourceRowIds,optionId:o.id};});}
