import {calculateOffer} from './pricing';
import type {ProductData} from './product-data';
import {productionInput} from './product-checks';
export const POST_TYPES=['open','promotion','first_come','gift','draw','key_point','ingredients','how_to_use','price_comparison'] as const;
export type PostType=typeof POST_TYPES[number];
export const POST_LABELS:Record<PostType,string>={open:'오픈 안내',promotion:'프로모션',first_come:'선착순 이벤트',gift:'사은품 증정',draw:'추첨 이벤트',key_point:'핵심 소구점',ingredients:'원료 소개',how_to_use:'사용 방법',price_comparison:'가격 비교'};
export type CampaignBrief={title:string;period:string;season:string;offers:string;events:string;shipping:string;notes:string;confirmed:boolean};
export const emptyCampaign:CampaignBrief={title:'',period:'',season:'',offers:'',events:'',shipping:'',notes:'',confirmed:false};
export type MarketingPlan={strategies:{title:string;audience:string;angle:string;reason:string}[];hooks:{headline:string;subline:string;sourceIds:string[]}[];posts:{type:PostType;headline:string;body:string;footer:string;sourceIds:string[]}[];missing:string[];mandatory:string[]};
export function marketingInput(data:ProductData,productId:string,campaign:CampaignBrief){const p=productionInput(data,productId);const rows=p.rows.map(r=>({id:r.id,category:r.category,value:r.value}));return {...p,rows,options:p.options.map(o=>({id:o.id,label:o.label,sourceRowIds:o.sourceRowIds,...calculateOffer(o.quantity,o.priceKRW,o.terms)})),campaign:campaign.confirmed?campaign:{...emptyCampaign},mandatory:rows.filter(r=>r.category==='required_copy').map(r=>r.value),restrictions:rows.filter(r=>r.category==='restriction').map(r=>r.value)};}
export function originalPlan(input:ReturnType<typeof marketingInput>):MarketingPlan{const rows=input.rows.filter(r=>['product','feature','ingredient','required_copy'].includes(r.category));return {strategies:[],hooks:rows.map(r=>({headline:r.value,subline:'',sourceIds:[r.id]})),posts:[],missing:['원본 모드: 문구 재작성 및 캠페인 카피 자동 생성 제외'],mandatory:input.mandatory};}
