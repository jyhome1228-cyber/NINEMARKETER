export const OUTPUTS=['상세페이지','제품 썸네일','마케팅 카피 및 후킹','가격 및 옵션 디자인','제품 연출 이미지','인스타그램 피드 캠페인'];
export type Draft={id:string;name:string;brief:string;links:string;outputs:string[];attachmentNames?:string[];status?:'draft'|'review';createdAt:string;updatedAt:string};
const KEY='nm.projects.v1';
export function readProjects():Draft[]{const raw=localStorage.getItem(KEY);if(!raw)return [];const data:unknown=JSON.parse(raw);if(!Array.isArray(data)||!data.every(p=>p&&typeof p.id==='string'&&typeof p.name==='string'&&typeof p.brief==='string'&&typeof p.links==='string'&&Array.isArray(p.outputs)&&p.outputs.every((o:unknown)=>typeof o==='string')&&typeof p.createdAt==='string'&&typeof p.updatedAt==='string'))throw new Error('저장된 프로젝트 형식을 확인할 수 없습니다.');return data;}
export function writeProjects(items:Draft[]){localStorage.setItem(KEY,JSON.stringify(items));}
export function newDraft(name='새 프로젝트'):Draft{const now=new Date().toISOString();return {id:crypto.randomUUID(),name,brief:'',links:'',outputs:OUTPUTS.slice(0,4),createdAt:now,updatedAt:now};}
export function saveDraft(draft:Draft){const items=readProjects();const next={...draft,updatedAt:new Date().toISOString()};writeProjects([next,...items.filter(p=>p.id!==draft.id)]);return next;}
export function duplicateDraft(id:string){const source=readProjects().find(p=>p.id===id);if(!source)throw new Error('프로젝트를 찾을 수 없습니다.');return saveDraft({...source,...newDraft(source.name+' 복사본'),brief:source.brief,links:source.links,outputs:[...source.outputs],status:'draft'});}
export function deleteDraft(id:string){writeProjects(readProjects().filter(p=>p.id!==id));localStorage.removeItem('nm.product.v1.'+id);localStorage.removeItem('nm.campaign.v1.'+id);localStorage.removeItem('nm.detail.v1.'+id);}
