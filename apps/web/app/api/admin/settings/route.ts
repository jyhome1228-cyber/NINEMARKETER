import {NextRequest,NextResponse} from 'next/server';
import {requireAdmin,AdminAccessError} from '../../../../lib/server/admin-access';
import {readBetaSettings,betaRef} from '../../../../lib/server/beta-settings';
import {validateBetaSettings} from '../../../../lib/beta-settings';
import {FieldValue} from 'firebase-admin/firestore';
export const runtime='nodejs';export const dynamic='force-dynamic';
const headers={'Cache-Control':'private, no-store'};
const fail=(e:unknown)=>NextResponse.json({error:e instanceof AdminAccessError?e.message:'운영 설정 처리 실패'},{status:e instanceof AdminAccessError?e.status:503,headers});
export async function GET(req:NextRequest){try{await requireAdmin(req);return NextResponse.json(await readBetaSettings(),{headers});}catch(e){return fail(e);}}
export async function POST(req:NextRequest){try{const admin=await requireAdmin(req);const raw=await req.text();if(raw.length>4096)return NextResponse.json({error:'입력 한도 초과'},{status:413,headers});let settings;try{settings=validateBetaSettings(JSON.parse(raw));}catch{return NextResponse.json({error:'운영 설정 오류'},{status:400,headers});}await betaRef().set({...settings,updatedBy:admin.uid,updatedAt:FieldValue.serverTimestamp()});return NextResponse.json(settings,{headers});}catch(e){return fail(e);}}
