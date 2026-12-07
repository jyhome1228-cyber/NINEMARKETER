import {NextResponse} from 'next/server';
import {readBetaSettings} from '../../../lib/server/beta-settings';
export const runtime='nodejs';export const dynamic='force-dynamic';
export async function GET(){const headers={'Cache-Control':'no-store'};try{return NextResponse.json(await readBetaSettings(),{headers});}catch{return NextResponse.json({error:'운영 상태를 확인할 수 없습니다.'},{status:503,headers});}}
