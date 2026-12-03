import type {ProductData} from './product-data';
import {classifyCategory} from './industry-taxonomy';
// Editorial purchase-purpose hypotheses, not consumer research or verified behavioral predictions.
type Rule={id:string;label:string;question:string;content:string;keywords:string[]};
const raw:string[][]=[
  [
    "value",
    "경제성",
    "구매 구성과 실제 지출",
    "가격표와 옵션 비교",
    "가격|할인|가성비|대용량|묶음|세트|절약|리필|단가|합리적"
  ],
  [
    "ease",
    "편의성",
    "사용 과정과 준비 부담",
    "사용 단계와 이용 상황",
    "간편|편리|휴대|원터치|개별포장|소포장|빠른 준비|세척|보관|간편식"
  ],
  [
    "performance",
    "기능·성능",
    "필요 기능과 확인된 사양",
    "특징과 구체적 사양",
    "성능|기능|출력|속도|흡입|용량|내구|방수|배터리|호환"
  ],
  [
    "sensory",
    "감각적 경험",
    "맛과 향, 사용감",
    "제품 클로즈업과 감각 묘사",
    "맛|식감|향|향기|촉감|제형|부드러운|상큼|고소|산뜻"
  ],
  [
    "design",
    "디자인·취향",
    "스타일과 공간 조화",
    "제품 이미지와 소재",
    "디자인|컬러|색상|미니멀|스타일|핏|실루엣|인테리어|패턴|외관"
  ],
  [
    "trust",
    "신뢰·정보 투명성",
    "확인 가능한 원료와 제조 정보",
    "원문 근거와 상품 정보",
    "원료|성분|원산지|제조|시험|인증|함량|소재|품질|생산"
  ],
  [
    "premium",
    "프리미엄 가치",
    "소재와 제작 방식의 차별점",
    "디테일과 제작 설명",
    "프리미엄|수작업|장인|정제|한정판|고급|공정|공예|커스텀|소재"
  ],
  [
    "gift",
    "선물·기념",
    "선물 목적과 구성",
    "패키지와 증정 조건",
    "선물|기념일|생일|명절|선물포장|답례|증정|사은품|기프트|축하"
  ],
  [
    "routine",
    "일상·재구매",
    "반복 사용과 소비 상황",
    "일상 사용 장면과 규격",
    "매일|일상|데일리|루틴|정기|재구매|반복|소모|리필|습관"
  ],
  [
    "fit",
    "적합성·상황",
    "대상과 환경에 맞는 규격",
    "사이즈와 사용 조건",
    "사이즈|치수|규격|대상|연령|공간|실내|실외|맞춤|사용환경"
  ]
];
export const purchaseRules:Rule[]=raw.map(([id,label,question,content,keywords])=>({id,label,question,content,keywords:keywords.split('|')}));
const normalize=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
const preferred:Record<string,string[]>={food:['sensory','ease','routine'],drink:['sensory','routine','ease'],health:['routine','trust','ease'],beauty:['sensory','trust','routine'],home:['ease','value','performance'],pet:['fit','trust','routine'],fashion:['design','fit','premium'],electronics:['performance','fit','ease'],living:['design','fit','trust'],hobby:['fit','performance','design']};
export type PurchasePurpose={id:string;label:string;question:string;content:string;score:number;matches:{rowId:string;value:string;keywords:string[]}[];basis:'matched'|'industry-review'};
export function purchasePurposes(data:ProductData,productId:string):PurchasePurpose[]{const verified=data.rows.filter(r=>r.productId===productId&&r.status==='verified'&&r.value.trim());const relevant=verified.filter(r=>['feature','ingredient','volume','target','option','price'].includes(r.category));const cat=classifyCategory(verified.find(r=>r.category==='category')?.value??'');const industry='industry' in cat?cat.industry?.id:undefined;const priors=industry?preferred[industry]??[]:[];return purchaseRules.map(rule=>{const matches=relevant.map(r=>({rowId:r.id,value:r.value,keywords:rule.keywords.filter(k=>normalize(r.value).includes(normalize(k)))})).filter(r=>r.keywords.length);const score=matches.length*3+Math.min(4,new Set(matches.flatMap(m=>m.keywords)).size)+(priors.includes(rule.id)?1:0);return {id:rule.id,label:rule.label,question:rule.question,content:rule.content,score,matches,basis:matches.length?'matched' as const:'industry-review' as const}}).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));}
