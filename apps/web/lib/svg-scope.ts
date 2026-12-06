import type {DesignDocument,DesignNode} from '@nm/schema';
export type SvgScope='whole'|'sections'|'layer';
export type SvgLayerChoice={id:string;name:string;depth:number;width:number;height:number};
export function svgLayerChoices(doc:DesignDocument):SvgLayerChoice[]{const list:SvgLayerChoice[]=[];function visit(n:DesignNode,depth:number){if(depth>0)list.push({id:n.id,name:n.name,depth,width:n.bounds.width,height:n.bounds.height});if(n.kind==='frame')n.children.forEach(c=>visit(c,depth+1));}visit(doc.root,0);return list;}
function isolate(doc:DesignDocument,node:DesignNode,index:number):DesignDocument{
 const {width,height}=node.bounds;
 if(![width,height].every(v=>Number.isFinite(v)&&v>0))throw Error('선택 영역 규격 오류: '+node.name);
 const local={...node,bounds:{...node.bounds,x:0,y:0}};
 const root:DesignNode=local.kind==='frame'?local:{id:'export-root-'+node.id,name:node.name,kind:'frame',bounds:{x:0,y:0,width,height},children:[local]};
 const used=new Set<string>();function visit(n:DesignNode){if(n.kind==='image')used.add(n.assetId);if(n.kind==='frame')n.children.forEach(visit);}visit(root);
 return {...doc,id:doc.id+'-part-'+index,name:doc.name+'-'+String(index).padStart(2,'0')+'-'+node.name,root,assets:doc.assets.filter(a=>used.has(a.id))};
}
export function svgExportDocuments(documents:DesignDocument[],scope:SvgScope,layerId?:string):DesignDocument[]{
 if(!documents.length)throw Error('출력할 디자인을 선택하세요.');
 if(scope==='whole')return documents;
 if(scope==='sections'){const parts=documents.flatMap(doc=>{if(doc.root.kind!=='frame')throw Error('상세페이지 프레임 오류');const frames=doc.root.children.filter(n=>n.kind==='frame');if(!frames.length)throw Error('출력할 섹션 프레임이 없습니다: '+doc.name);return frames.map((n,i)=>isolate(doc,n,i+1));});if(parts.length>100)throw Error('한 번에 최대 100개 섹션을 출력할 수 있습니다.');return parts;}
 if(documents.length!==1||!layerId)throw Error('디자인 하나와 출력할 레이어를 선택하세요.');
 const doc=documents[0];let found:DesignNode|undefined;function visit(n:DesignNode){if(n.id===layerId&&n!==doc.root){if(found)throw Error('중복 레이어 ID');found=n;}if(n.kind==='frame')n.children.forEach(visit);}visit(doc.root);if(!found)throw Error('선택 레이어가 변경되었습니다. 다시 선택하세요.');return [isolate(doc,found,1)];
}
