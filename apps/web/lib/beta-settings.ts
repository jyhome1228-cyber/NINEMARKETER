export type BetaSettings={registrationOpen:boolean;maintenance:boolean;notice:string};
export const defaultBetaSettings:BetaSettings={registrationOpen:false,maintenance:false,notice:''};
export function validateBetaSettings(value:unknown):BetaSettings{if(!value||typeof value!=='object')throw Error('운영 설정 오류');const v=value as BetaSettings;if(typeof v.registrationOpen!=='boolean'||typeof v.maintenance!=='boolean'||typeof v.notice!=='string'||v.notice.length>500)throw Error('운영 설정 오류');return {registrationOpen:v.registrationOpen,maintenance:v.maintenance,notice:v.notice.trim()};}
