import {firebaseConfigured,firebaseServices} from './firebase';
import type {ErrorKind} from './error-codes';
export async function recordError(kind:ErrorKind){try{if(!firebaseConfigured)return;const user=firebaseServices().auth.currentUser;if(!user)return;await fetch('/api/error-event',{method:'POST',headers:{Authorization:'Bearer '+await user.getIdToken(),'Content-Type':'application/json'},body:JSON.stringify({kind,id:crypto.randomUUID()}),keepalive:true});}catch{/* Never interfere with production or recurse into error logging. */}}
