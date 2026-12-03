import {NextRequest,NextResponse} from 'next/server';
import {adminServices} from '../../../lib/server/admin';
import {getFirestore} from 'firebase-admin/firestore';
import {readUsage} from '../../../lib/server/ai-usage';
export const runtime='nodejs';
export async function GET(req:NextRequest){try{const token=req.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1];if(!token)return NextResponse.json({error:'로그인이 필요합니다.'},{status:401});const uid=(await adminServices().auth.verifyIdToken(token,true)).uid;const id=req.nextUrl.searchParams.get('projectId')||'';if(!/^[a-zA-Z0-9_-]{1,100}$/.test(id))return NextResponse.json({error:'프로젝트 오류'},{status:400});if(!(await getFirestore().doc('users/'+uid+'/projects/'+id).get()).exists)return NextResponse.json({error:'프로젝트 없음'},{status:404});return NextResponse.json(await readUsage(uid,id),{headers:{'Cache-Control':'no-store'}})}catch{return NextResponse.json({error:'사용량 조회 실패'},{status:500})}}
