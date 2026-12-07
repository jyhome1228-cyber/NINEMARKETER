import {doc,getDoc,setDoc} from 'firebase/firestore';
import {firebaseServices} from './firebase';
import {validateProductData,type ProductData} from './product-data';
function target(uid:string,id:string){const {auth,db}=firebaseServices();if(auth.currentUser?.uid!==uid)throw new Error('로그인이 필요합니다.');return doc(db,'users',uid,'projects',id,'data','product');}
export async function loadProductData(uid:string|undefined,id:string):Promise<ProductData|null>{let data:ProductData|null;if(uid){const snap=await getDoc(target(uid,id));data=snap.exists()?snap.data() as ProductData:null;}else{const raw=localStorage.getItem('nm.product.v1.'+id);data=raw?JSON.parse(raw):null;}if(data)validateProductData(data);return data;}
export async function saveProductData(uid:string|undefined,id:string,data:ProductData){const next={...data,updatedAt:new Date().toISOString()};validateProductData(next);if(uid)await setDoc(target(uid,id),JSON.parse(JSON.stringify(next)));else localStorage.setItem('nm.product.v1.'+id,JSON.stringify(next));return next;}
