import {doc,getDoc,setDoc} from 'firebase/firestore';
import {firebaseServices} from './firebase';
import {validateDetail,type DetailPlan} from './detail-plan';
function target(uid:string,id:string){const {auth,db}=firebaseServices();if(auth.currentUser?.uid!==uid)throw Error('로그인이 필요합니다.');return doc(db,'users',uid,'projects',id,'data','detail');}
export async function loadDetail(uid:string|undefined,id:string):Promise<DetailPlan|null>{let d;if(uid){const snap=await getDoc(target(uid,id));d=snap.exists()?snap.data():null;}else{const raw=localStorage.getItem('nm.detail.v1.'+id);d=raw?JSON.parse(raw):null;}if(d)validateDetail(d as DetailPlan);return d as DetailPlan|null;}
export async function saveDetail(uid:string|undefined,id:string,d:DetailPlan){const next={...d,updatedAt:new Date().toISOString()};validateDetail(next);if(uid)await setDoc(target(uid,id),JSON.parse(JSON.stringify(next)));else localStorage.setItem('nm.detail.v1.'+id,JSON.stringify(next));return next;}
