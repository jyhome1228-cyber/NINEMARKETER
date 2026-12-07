import 'server-only';
import {getFirestore} from 'firebase-admin/firestore';
import {adminServices} from './admin';
import {defaultBetaSettings,validateBetaSettings} from '../beta-settings';
export function betaRef(){adminServices();return getFirestore().doc('serviceSettings/beta');}
export async function readBetaSettings(){const snap=await betaRef().get();return snap.exists?validateBetaSettings(snap.data()):defaultBetaSettings;}
