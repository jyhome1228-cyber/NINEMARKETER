import 'server-only';
import {NextRequest} from 'next/server';
import {adminServices} from './admin';
export class AdminAccessError extends Error{constructor(public status:401|403){super(status===401?'로그인이 필요합니다.':'관리자 권한이 필요합니다.');}}
export async function requireAdmin(req:NextRequest){const token=req.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1];if(!token)throw new AdminAccessError(401);let user;try{user=await adminServices().auth.verifyIdToken(token,true);}catch{throw new AdminAccessError(401);}if(user.admin!==true)throw new AdminAccessError(403);const current=await adminServices().auth.getUser(user.uid);if(current.disabled||current.customClaims?.admin!==true)throw new AdminAccessError(403);return user;}
