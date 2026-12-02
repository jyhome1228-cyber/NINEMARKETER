import 'server-only';
import {getApps,initializeApp,applicationDefault,cert} from 'firebase-admin/app';
import {getAuth} from 'firebase-admin/auth';
import {getStorage} from 'firebase-admin/storage';
export function adminServices(){const projectId=process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;const storageBucket=process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;if(!projectId||!storageBucket)throw new Error('Firebase configuration missing');const raw=process.env.FIREBASE_SERVICE_ACCOUNT_JSON;const app=getApps()[0]??initializeApp({projectId,storageBucket,credential:raw?cert(JSON.parse(raw)):applicationDefault()});return {auth:getAuth(app),bucket:getStorage(app).bucket()};}
