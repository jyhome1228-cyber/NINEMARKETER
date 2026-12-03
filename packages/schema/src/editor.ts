import type {DesignDocument,DesignNode,Bounds} from './index';
export function flattenLayers(node:DesignNode,depth=0):{node:DesignNode;depth:number}[]{return [{node,depth},...(node.kind==='frame'?node.children.flatMap(c=>flattenLayers(c,depth+1)):[])];}
export function mapLayer(node:DesignNode,id:string,change:(n:DesignNode)=>DesignNode):DesignNode{if(node.id===id)return change(node);return node.kind==='frame'?{...node,children:node.children.map(c=>mapLayer(c,id,change))}:node;}
export function updateLayer(doc:DesignDocument,id:string,change:(n:DesignNode)=>DesignNode):DesignDocument{return {...doc,root:mapLayer(doc.root,id,change)};}
export function parentLayer(root:DesignNode,id:string):Extract<DesignNode,{kind:'frame'}>|undefined{if(root.kind!=='frame')return;if(root.children.some(c=>c.id===id))return root;for(const c of root.children){const p=parentLayer(c,id);if(p)return p;}}
export function boundedMove(bounds:Bounds,parent:Bounds,patch:Partial<Bounds>):Bounds{const next={...bounds,...patch};if(Object.values(next).some(v=>!Number.isFinite(v)))throw Error('숫자 값을 확인하세요.');const width=Math.max(1,Math.min(parent.width,next.width));const height=Math.max(1,Math.min(parent.height,next.height));return {width,height,x:Math.max(0,Math.min(parent.width-width,next.x)),y:Math.max(0,Math.min(parent.height-height,next.y))};}
export function reorderLayer(doc:DesignDocument,id:string,delta:-1|1){const p=parentLayer(doc.root,id);if(!p)return doc;const i=p.children.findIndex(c=>c.id===id);const j=i+delta;if(j<0||j>=p.children.length)return doc;const children=[...p.children];[children[i],children[j]]=[children[j],children[i]];return updateLayer(doc,p.id,n=>n.kind==='frame'?{...n,children}:n);}
export function protectedCopy(node:DesignNode,parent?:DesignNode){return node.kind==='text'&&(/^(Footer and required copy|Bundle|Reference price|Sale price|Discount)$/.test(node.name)||!!parent&&/^(pricing|notice)\s*\//.test(parent.name));}
export function editorWarnings(doc:DesignDocument){const warnings:string[]=[];function walk(n:DesignNode){if(n.kind!=='frame')return;for(const c of n.children){const b=c.bounds;if(b.x<0||b.y<0||b.width<=0||b.height<=0||b.x+b.width>n.bounds.width+.01||b.y+b.height>n.bounds.height+.01)warnings.push(c.name+': 프레임 범위 확인');if(c.kind==='image'&&!doc.assets.some(a=>a.id===c.assetId))warnings.push(c.name+': 이미지 참조 누락');walk(c);}const content=n.children.filter(c=>c.kind==='text'||c.kind==='image');for(let i=0;i<content.length;i++)for(let j=i+1;j<content.length;j++){const a=content[i],b=content[j];if(a.name==='Uploaded background'||b.name==='Uploaded background')continue;const x=Math.min(a.bounds.x+a.bounds.width,b.bounds.x+b.bounds.width)-Math.max(a.bounds.x,b.bounds.x);const y=Math.min(a.bounds.y+a.bounds.height,b.bounds.y+b.bounds.height)-Math.max(a.bounds.y,b.bounds.y);if(x>2&&y>2)warnings.push(a.name+' / '+b.name+': 겹침 확인');}}walk(doc.root);return [...new Set(warnings)].slice(0,100);}

/** Replace only one direct detail section; move later sections by the height delta. */
export function replaceDetailSection(doc:DesignDocument,sectionId:string,replacement:Extract<DesignNode,{kind:'frame'}>):DesignDocument{
 if(doc.root.kind!=='frame')throw Error('상세페이지 프레임 오류');const root=doc.root;
 const index=root.children.findIndex(n=>n.id===sectionId&&n.kind==='frame');if(index<0)throw Error('선택한 섹션을 찾을 수 없습니다.');
 const old=root.children[index];const delta=replacement.bounds.height-old.bounds.height;const height=root.bounds.height+delta;if(height>100000||height<=0)throw Error('상세페이지 높이 범위 초과');
 const rekey=(n:DesignNode,prefix:string):DesignNode=>n.kind==='frame'?{...n,id:prefix,children:n.children.map((c,i)=>rekey(c,prefix+'-'+i))}:{...n,id:prefix};
 const fresh=rekey(replacement,sectionId+'-variant') as Extract<DesignNode,{kind:'frame'}>;
 const children=root.children.map((n,i)=>i===index?{...fresh,id:sectionId,bounds:{...fresh.bounds,x:old.bounds.x,y:old.bounds.y}}:i>index?{...n,bounds:{...n.bounds,y:n.bounds.y+delta}}:n);
 return {...doc,root:{...root,bounds:{...root.bounds,height},children}};
}
/** Layout alternative for a selected leaf: retain text and image references. */
export function alternativeLayer(doc:DesignDocument,id:string,variant:'center'|'left'|'right'){
 const p=parentLayer(doc.root,id);if(!p)return doc;
 return updateLayer(doc,id,n=>{if(n.kind==='frame')return n;const x=variant==='center'?(p.bounds.width-n.bounds.width)/2:variant==='left'?Math.min(64,Math.max(0,p.bounds.width-n.bounds.width)):Math.max(0,p.bounds.width-n.bounds.width-64);return {...n,bounds:boundedMove(n.bounds,p.bounds,{x}),...(n.kind==='text'?{align:variant}:{})};});
}
