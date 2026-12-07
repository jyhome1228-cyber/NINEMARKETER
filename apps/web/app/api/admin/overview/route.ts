import {NextRequest,NextResponse} from 'next/server';
import {requireAdmin,AdminAccessError} from '../../../../lib/server/admin-access';
import {adminServices} from '../../../../lib/server/admin';
import {getFirestore} from 'firebase-admin/firestore';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(req:NextRequest){const headers={'Cache-Control':'private, no-store'};try{await requireAdmin(req);const db=getFirestore();const {auth}=adminServices();let users=0,disabled=0;let page:string|undefined;let complete=true;for(let i=0;i<10;i++){const result=await auth.listUsers(1000,page);users+=result.users.length;disabled+=result.users.filter(u=>u.disabled).length;page=result.pageToken;if(!page)break;if(i===9)complete=false;}const projects=await db.collectionGroup('projects').count().get();return NextResponse.json({users,disabled,usersComplete:complete,projects:projects.data().count,externalAI:process.env.AI_EXTERNAL_ENABLED==='true',checkedAt:new Date().toISOString()},{headers});}catch(e){if(e instanceof AdminAccessError)return NextResponse.json({error:e.message},{status:e.status,headers});return NextResponse.json({error:'관리자 통계를 조회할 수 없습니다. 서버 설정 및 권한을 확인하세요.'},{status:503,headers});}}
