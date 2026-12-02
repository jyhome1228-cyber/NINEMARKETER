import {doc,getDoc,setDoc} from 'firebase/firestore';
import {firebaseServices} from './firebase';
import {validateTokens,type DesignTokens} from '@nm/schema';
import type {CampaignBrief,MarketingPlan} from './marketing';
export type CampaignData={version:1;productId:string;brief:CampaignBrief;tokens:DesignTokens;plan:MarketingPlan|null;productUpdatedAt:string;updatedAt:string};
function target(uid:string,id:string){const {auth,db}=firebaseServices();if(auth.currentUser?.uid!==uid)throw Error('로그인이 필요합니다.');return doc(db,'users',uid,'projects',id,'data','campaign');}
export function validateCampaign(d:CampaignData){if(d.version!==1||typeof d.productId!=='string'||!d.productId||typeof d.productUpdatedAt!=='string'||typeof d.brief.confirmed!=='boolean')throw Error('캠페인 데이터 오류');for(const k of ['title','period','season','offers','events','shipping','notes'] as const)if(typeof d.brief[k]!=='string'||d.brief[k].length>3000)throw Error('캠페인 입력 한도 초과');validateTokens(d.tokens);if(new TextEncoder().encode(JSON.stringify(d)).length>300000)throw Error('캠페인 데이터 용량 초과');}
export async function loadCampaign(uid:string|undefined,id:string):Promise<CampaignData|null>{let data;if(uid){const snap=await getDoc(target(uid,id));data=snap.exists()?snap.data():null;}else{const raw=localStorage.getItem('nm.campaign.v1.'+id);data=raw?JSON.parse(raw):null;}if(data)validateCampaign(data as CampaignData);return data as CampaignData|null;}
export async function saveCampaign(uid:string|undefined,id:string,data:CampaignData){const next={...data,updatedAt:new Date().toISOString()};validateCampaign(next);if(uid)await setDoc(target(uid,id),JSON.parse(JSON.stringify(next)));else localStorage.setItem('nm.campaign.v1.'+id,JSON.stringify(next));return next;}
