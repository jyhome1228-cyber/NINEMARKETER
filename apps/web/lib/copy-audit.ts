import type {ProductData} from './product-data';
import type {CampaignBrief} from './marketing';
import {calculateOffer} from './pricing';
import {copyWarnings} from './copy-quality';
export type CopyIssue={level:'block'|'review';code:string;message:string};
type Copy={headline:string;body?:string;subline?:string;footer?:string;sourceIds:string[]};
const norm=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
const numeric=(s:string)=>Array.from(s.normalize('NFKC').matchAll(/\d+(?:,\d{3})*(?:\.\d+)?\s*(?:%|원|개|매|포|정|mg|kg|ml|mm|cm|g|l|시간|분|배)(?![a-z])/gi),m=>m[0].replace(/[,\s]/g,'').toLowerCase());
const risk=/(완치|치료|부작용\s*없|무조건|100\s*%\s*보장|최고|최초|유일|판매\s*1\s*위|임상|인증|특허|경쟁사|타사\s*대비)/;
export function auditCopy(copy:Copy,data:ProductData,productId:string,channel:'feed'|'detail',campaign?:CampaignBrief):CopyIssue[]{
 const issues:CopyIssue[]=[];const add=(level:CopyIssue['level'],code:string,message:string)=>issues.push({level,code,message});
 const rows=data.rows.filter(r=>r.productId===productId&&r.status==='verified');
 const options=data.options.filter(o=>o.productId===productId&&o.status==='verified');
 const body=copy.body??copy.subline??'',text=[copy.headline,body,copy.footer??''].join('\n');
 const ids=new Set(copy.sourceIds);const linked=rows.filter(r=>ids.has(r.id)&&r.category!=='restriction');
 const linkedOptions=options.filter(o=>ids.has(o.id)||o.sourceRowIds.length>0&&o.sourceRowIds.every(id=>ids.has(id)&&rows.some(r=>r.id===id&&['price','option'].includes(r.category))));
 const campaignLinked=!!campaign?.confirmed&&ids.has('campaign');
 const known=new Set([...rows.filter(r=>r.category!=='restriction').map(r=>r.id),...options.map(o=>o.id),...(campaignLinked?['campaign']:[])]);
 if(!copy.headline.trim())add('block','empty','제목이 비어 있습니다.');
 if(copy.sourceIds.some(id=>!known.has(id)))add('block','source','미확정 또는 다른 상품의 근거가 연결되었습니다.');
 if(!ids.size)add('review','no-source','연결 근거가 없습니다.');
 for(const r of rows.filter(r=>r.category==='restriction'))if(norm(r.value)&&norm(text).includes(norm(r.value)))add('block','restricted','사용자 지정 제한 문구: '+r.value);
 if(risk.test(text))add('review','claim','효능·인증·비교·최상급 표현의 증빙 확인 필요');
 const facts=new Set(linked.flatMap(r=>numeric(r.value)));
 if(campaignLinked&&campaign)for(const v of [campaign.title,campaign.period,campaign.events,campaign.shipping,campaign.notes])for(const n of numeric(v))facts.add(n);
 for(const o of linkedOptions){try{const v=calculateOffer(o.quantity,o.priceKRW,o.terms);for(const s of [v.quantity+'개',v.priceKRW+'원',v.referenceKRW===null?'':v.referenceKRW+'원',v.discountPercent===null?'':v.discountPercent+'%',v.paid===null?'':v.paid+'개',v.bonus+'개',v.shippingKRW===null?'':v.shippingKRW+'원',v.remoteExtraKRW===null?'':v.remoteExtraKRW+'원'])if(s)facts.add(s);}catch{add('block','offer','판매 옵션 계산 오류');}}
 for(const n of new Set(numeric(text)))if(!facts.has(n))add('block','number','연결 근거에서 확인되지 않은 수치: '+n);
 for(const w of copyWarnings(copy.headline,body,channel))add('review','style',w);
 if(/\{(?:feature|product)\}|을\(를\)|이\(가\)|으로\(로\)/.test(text))add('block','placeholder','치환되지 않은 문장 패턴');
 if(/([!?.,])\1{2,}/.test(text))add('review','punctuation','반복 문장부호 확인');
 const a=norm(copy.headline).replace(/[.!?,。]/g,''),b=norm(body).replace(/[.!?,。]/g,'');
 if(a.length>=5&&b===a)add('review','repeat','제목과 본문이 동일합니다.');
 return issues;
}
export function auditRewrite(before:string,after:string,required:string[]=[]){const issues:CopyIssue[]=[];const a=numeric(before).sort().join('|'),b=numeric(after).sort().join('|');if(a!==b)issues.push({level:'block',code:'number-change',message:'원문 수치 변경'});if(required.some(s=>before.includes(s)&&!after.includes(s)))issues.push({level:'block',code:'required-change',message:'필수 문구 변경'});return issues;}
