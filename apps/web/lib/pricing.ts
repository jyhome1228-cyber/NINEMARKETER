export type OfferTerms={paid:number|null;bonus:number;referenceKRW:number|null;referenceConfirmed:boolean;shippingKRW:number|null;remoteExtraKRW:number|null;gift:string;note:string};
export const emptyTerms:OfferTerms={paid:null,bonus:0,referenceKRW:null,referenceConfirmed:false,shippingKRW:null,remoteExtraKRW:null,gift:'',note:''};
const integer=(n:unknown):n is number=>typeof n==='number'&&Number.isSafeInteger(n)&&n>=0;
export function calculateOffer(quantity:number|null,priceKRW:number|null,terms:OfferTerms=emptyTerms){
 if(!integer(quantity)||quantity===0||!integer(priceKRW))throw Error('수량과 판매가를 확인하세요.');
 const t=terms;
 if(!integer(t.bonus)||t.paid!==null&&(!integer(t.paid)||t.paid===0||BigInt(t.paid)+BigInt(t.bonus)!==BigInt(quantity))||t.paid===null&&t.bonus!==0)throw Error('구매 수량과 추가 증정 수량의 합이 전체 수량과 일치해야 합니다.');
 for(const n of [t.referenceKRW,t.shippingKRW,t.remoteExtraKRW])if(n!==null&&!integer(n))throw Error('금액은 0 이상의 정수로 입력하세요.');
 if(typeof t.referenceConfirmed!=='boolean'||typeof t.gift!=='string'||typeof t.note!=='string'||t.gift.length>2000||t.note.length>2000)throw Error('혜택 정보를 확인하세요.');
 if(t.referenceConfirmed&&(t.referenceKRW===null||t.referenceKRW<=0||t.referenceKRW<priceKRW))throw Error('확인된 비교 기준가는 판매가 이상이어야 합니다.');
 const reference=t.referenceConfirmed?t.referenceKRW:null;
 const savings=reference===null?null:reference-priceKRW;
 const discountPercent=reference===null||savings===null?null:Number(BigInt(savings)*100n/BigInt(reference));
 const total=t.shippingKRW===null?null:priceKRW+t.shippingKRW;
 const remoteTotal=total===null||t.remoteExtraKRW===null?null:total+t.remoteExtraKRW;
 if([total,remoteTotal].some(n=>n!==null&&!Number.isSafeInteger(n)))throw Error('결제 금액 범위 초과');
 return {quantity,priceKRW,paid:t.paid,bonus:t.bonus,bundleLabel:t.paid!==null&&t.bonus>0?t.paid+'+'+t.bonus:quantity+'개',referenceKRW:reference,savings,discountPercent,unitKRW:Number((BigInt(priceKRW)*2n+BigInt(quantity))/(2n*BigInt(quantity))),shippingKRW:t.shippingKRW,remoteExtraKRW:t.remoteExtraKRW,total,remoteTotal,gift:t.gift,note:t.note};
}
