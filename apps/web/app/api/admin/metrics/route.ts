import {NextRequest,NextResponse} from 'next/server';
import {requireAdmin,AdminAccessError} from '../../../../lib/server/admin-access';
import {getFirestore} from 'firebase-admin/firestore';
import {adminServices} from '../../../../lib/server/admin';
export const runtime='nodejs';export const dynamic='force-dynamic';
const headers={'Cache-Control':'private, no-store'};
const day=(offset:number)=>new Date(Date.now()+9*3600000-offset*86400000).toISOString().slice(0,10);
const keys=['detail_generated','feed_generated','thumbnail_generated','svg_download_requested','other_download_requested'] as const;
export async function GET(req:NextRequest){try{await requireAdmin(req);const db=getFirestore();const days=Array.from({length:30},(_,i)=>day(29-i));const docs=await db.getAll(...days.map(d=>db.doc('serviceMetrics/'+d)));const series=docs.map((d,i)=>({day:days[i],...Object.fromEntries(keys.map(k=>[k,typeof d.get(k)==='number'?d.get(k):0]))}));const {auth}=adminServices();let cursor:string|undefined;let complete=true;const signups:Record<string,number>=Object.fromEntries(days.map(d=>[d,0]));for(let i=0;i<10;i++){const r=await auth.listUsers(1000,cursor);for(const u of r.users){const time=Date.parse(u.metadata.creationTime);if(Number.isFinite(time)){const k=new Date(time+9*3600000).toISOString().slice(0,10);if(Object.hasOwn(signups,k))signups[k]++;}}cursor=r.pageToken;if(!cursor)break;if(i===9)complete=false;}
return NextResponse.json({series,signups,complete,externalAI:process.env.AI_EXTERNAL_ENABLED==='true'},{headers});}catch(e){return NextResponse.json({error:e instanceof AdminAccessError?e.message:'이용 통계를 조회할 수 없습니다.'},{status:e instanceof AdminAccessError?e.status:503,headers});}}
