import {calculateOffer} from './pricing';
import {labels,validateProductData,type ProductData} from './product-data';
export type Issue={level:'block'|'review'|'info';code:string;message:string;productId?:string;rowIds?:string[]};
const norm=(s:string)=>s.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
export function checkProduct(d:ProductData):Issue[]{const issues:Issue[]=[];const add=(level:Issue['level'],code:string,message:string,productId?:string,rowIds?:string[])=>issues.push({level,code,message,productId,rowIds});try{validateProductData(d)}catch(e){add('block','schema',e instanceof Error?e.message:'데이터 형식 오류');return issues;}
const active=d.rows.filter(r=>r.status!=='rejected');const unassigned=active.filter(r=>!r.productId);if(unassigned.length)add('block','unassigned','상품 미배정 정보 '+unassigned.length+'건',undefined,unassigned.map(r=>r.id));
for(const p of d.products){const rows=active.filter(r=>r.productId===p.id);const confirmed=rows.filter(r=>r.status==='verified');const has=(c:string)=>confirmed.some(r=>r.category===c&&r.value.trim());
for(const c of ['product','category','feature'] as const)if(!has(c))add('block','missing',p.name+': '+labels[c]+' 확인 필요',p.id);
for(const c of ['brand','volume','target'] as const)if(!has(c))add('review','recommended',p.name+': '+labels[c]+' 확인 권장',p.id);
for(const c of ['product','brand','category','volume'] as const){const group=rows.filter(r=>r.category===c&&r.value.trim());if(new Set(group.map(r=>norm(r.value))).size>1)add('block','conflict',p.name+': '+labels[c]+' 값이 서로 다릅니다. 동일 상품인지 확인하고 불필요한 값을 제외하세요.',p.id,group.map(r=>r.id));}
const seen=new Map<string,string>();for(const r of rows){const key=r.category+':'+norm(r.value);if(seen.has(key)&&r.value.trim())add('info','duplicate',p.name+': 중복 '+labels[r.category],p.id,[seen.get(key)!,r.id]);else seen.set(key,r.id);
if(r.status!=='verified')add(['required_copy','restriction'].includes(r.category)?'block':'review','unconfirmed',p.name+': '+labels[r.category]+' 검토 필요',p.id,[r.id]);
if(/(완치|치료|부작용\s*없|100\s*%\s*보장|임상|인증|특허|판매\s*1위|최고|무조건)/.test(r.value)&&r.category!=='restriction')add('review','claim',p.name+': 효능·인증·비교 표현의 증빙 및 광고 적합성 확인',p.id,[r.id]);}
const cat=confirmed.filter(r=>r.category==='category').map(r=>r.value).join(' ');
if(/식품|음료|요거트|건강기능/.test(cat)&&!has('ingredient'))add('review','category-ingredient',p.name+': 원재료 및 함량 자료 확인',p.id);
if(/화장품|스킨케어|샴푸/.test(cat)&&!has('ingredient'))add('review','category-cosmetic',p.name+': 전성분 자료 확인',p.id);
if(/식품|음료|건강기능|화장품|스킨케어/.test(cat))add('review','label-check',p.name+': 카테고리별 법정 표시사항은 별도 확인 필요',p.id);
const required=confirmed.filter(r=>r.category==='required_copy');const forbidden=confirmed.filter(r=>r.category==='restriction');for(const r of required)for(const f of forbidden)if(norm(f.value)&&norm(r.value).includes(norm(f.value)))add('block','copy-conflict',p.name+': 필수 문구와 제한 문구가 겹칩니다.',p.id,[r.id,f.id]);
const options=d.options.filter(o=>o.productId===p.id&&o.status!=='rejected');const prices=new Map<string,number>();for(const o of options){if(o.status!=='verified')add('review','option-review',p.name+': '+(o.label||'미입력 옵션')+' 검토 필요',p.id);if(o.quantity===null||o.priceKRW===null||!o.label.trim())add('block','option-incomplete',p.name+': 옵션명·수량·판매가 누락',p.id);try{calculateOffer(o.quantity,o.priceKRW,o.terms)}catch(e){add('block','offer-invalid',p.name+': '+(e instanceof Error?e.message:'구성 계산 오류'),p.id);}if(o.priceKRW===0)add('review','zero-price',p.name+': 무료 옵션인지 확인',p.id);
if(o.sourceRowIds.some(id=>!confirmed.some(r=>r.id===id&&['price','option'].includes(r.category))))add('block','option-evidence',p.name+': 옵션 근거가 미확정이거나 다른 상품에 연결됨',p.id,o.sourceRowIds);
if(!o.sourceRowIds.length)add('review','option-no-evidence',p.name+': 옵션 가격 근거 미연결',p.id);
const k=norm(o.label)+':'+o.quantity;if(o.priceKRW!==null&&o.label.trim()){if(prices.has(k)&&prices.get(k)!==o.priceKRW)add('block','price-conflict',p.name+': 동일 옵션의 판매가 불일치',p.id);prices.set(k,o.priceKRW);}}
if(confirmed.some(r=>r.category==='price')&&!options.some(o=>o.status==='verified'))add('review','price-unmapped',p.name+': 확인된 가격을 판매 옵션에 연결하세요.',p.id);
}
for(const s of d.analysis?.sources??[])if(s.status==='skipped')add('review','skipped-source',s.name+': '+s.note);
return issues;}
export function productionInput(d:ProductData,productId:string){const issues=checkProduct(d);if(issues.some(i=>i.level==='block'))throw new Error('차단된 검토 항목을 먼저 해결하세요.');const product=d.products.find(p=>p.id===productId);if(!product)throw new Error('상품을 찾을 수 없습니다.');const rows=d.rows.filter(r=>r.productId===productId&&r.status==='verified');const unique=rows.filter((r,i)=>rows.findIndex(x=>x.category===r.category&&norm(x.value)===norm(r.value))===i);return {product,copyMode:d.copyMode,rows:unique,options:d.options.filter(o=>o.productId===productId&&o.status==='verified'),warnings:issues.filter(i=>i.level==='review'&&(!i.productId||i.productId===productId))};}
