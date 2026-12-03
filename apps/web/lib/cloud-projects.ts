import {collection,doc,getDocs,getDoc,setDoc,deleteDoc} from 'firebase/firestore';
import {firebaseServices} from './firebase';
import {listAttachments,removeAttachment} from './attachments';
import {newDraft,type Draft} from './projects';
function scope(uid:string){const {auth,db}=firebaseServices();if(!uid||auth.currentUser?.uid!==uid)throw new Error('로그인이 필요합니다.');return collection(db,'users',uid,'projects');}
export async function cloudList(uid:string){const result=await getDocs(scope(uid));return result.docs.map(d=>({...d.data(),id:d.id} as Draft));}
export async function cloudGet(uid:string,id:string){const result=await getDoc(doc(scope(uid),id));return result.exists()?({...result.data(),id:result.id} as Draft):undefined;}
export async function cloudSave(uid:string,draft:Draft){const next={...draft,updatedAt:new Date().toISOString()};await setDoc(doc(scope(uid),next.id),JSON.parse(JSON.stringify(next)));return next;}
export async function cloudDelete(uid:string,id:string){const target=doc(scope(uid),id);for(const v of (await getDocs(collection(target,'designVersions'))).docs)await deleteDoc(v.ref);for(const a of await listAttachments(uid,id))await removeAttachment(uid,id,a.id);await deleteDoc(doc(target,'data','detail'));await deleteDoc(doc(target,'data','campaign'));await deleteDoc(doc(target,'data','product'));await deleteDoc(target);}
export async function cloudDuplicate(uid:string,id:string){const old=await cloudGet(uid,id);if(!old)throw new Error('프로젝트를 찾을 수 없습니다.');return cloudSave(uid,{...old,...newDraft(old.name+' 복사본'),brief:old.brief,links:old.links,outputs:[...old.outputs],attachmentNames:[],status:'draft'});}
