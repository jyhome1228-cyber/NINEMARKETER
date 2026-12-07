import {NextRequest,NextResponse} from 'next/server';
import {requireAdmin,AdminAccessError} from '../../../../lib/server/admin-access';
import {getFirestore} from 'firebase-admin/firestore';
import {errorKinds} from '../../../../lib/error-codes';
export const runtime='nodejs';export const dynamic='force-dynamic';
const headers={'Cache-Control':'private, no-store'};
export async function GET(req:NextRequest){try{await requireAdmin(req);const now=Date.now();const days=Array.from({length:30},(_,i)=>new Date(now+9*3600000-(29-i)*86400000).toISOString().slice(0,10));const db=getFirestore();const docs=await db.getAll(...days.map(day=>db.doc('serviceErrors/'+day)));return NextResponse.json({series:docs.map((d,i)=>({day:days[i],counts:Object.fromEntries(errorKinds.map(k=>[k,typeof d.get(k)==='number'?d.get(k):0]))}))},{headers});}catch(e){return NextResponse.json({error:e instanceof AdminAccessError?e.message:'오류 집계를 조회할 수 없습니다.'},{status:e instanceof AdminAccessError?e.status:503,headers});}}
