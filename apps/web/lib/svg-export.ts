import {type DesignDocument,type DesignNode} from '@nm/schema';
import {layoutStyledText,textFonts} from './styled-text-layout';
import {prepareSvgImages,imagePlacement,type SvgImageMode} from './svg-images';
// Serialize only known design primitives. Never inject arbitrary SVG markup.
const esc=(v:string)=>v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
const num=(v:number)=>{if(!Number.isFinite(v)||Math.abs(v)>1000000)throw Error('SVG 좌표 범위 오류');return String(Math.round(v*1000)/1000)};
const color=(v:string)=>{if(!/^#[0-9a-f]{6}$/i.test(v))throw Error('SVG 색상 형식 오류');return v};
export async function renderSvg(doc:DesignDocument,urls:Record<string,string>,mode:SvgImageMode='compatible'):Promise<Blob>{
 const root=doc.root;if(root.kind!=='frame')throw Error('최상위 프레임이 필요합니다.');
 const {width,height}=root.bounds;if(width<=0||height<=0)throw Error('SVG 규격 오류');
 const canvas=document.createElement('canvas');const ctx=canvas.getContext('2d');if(!ctx)throw Error('서체 측정 실패');
 const imageIds=new Set<string>();const fonts=new Map<string,string>();let count=0;
 const visit=(n:DesignNode,depth=0)=>{if(++count>15000||depth>24)throw Error('SVG 레이어 한도 초과');if(n.kind==='frame')n.children.forEach(c=>visit(c,depth+1));if(n.kind==='text'){for(const f of textFonts(n))fonts.set(f.font,f.sample);}if(n.kind==='image')imageIds.add(n.assetId);if(n.kind==='svg')throw Error('외부 SVG 레이어 삽입은 아직 지원하지 않습니다.');};visit(root);
 if(document.fonts){await Promise.all([...fonts].map(([f,t])=>document.fonts.load(f,t).catch(()=>[])));await document.fonts.ready;}
 const images=await prepareSvgImages(imageIds,urls,mode);
 const defs=mode==='compact'?'<defs>'+[...new Set(images.values())].map(img=>'<image id="'+img.id+'" width="'+num(img.width)+'" height="'+num(img.height)+'" xlink:href="'+esc(img.data)+'"/>').join('')+'</defs>':'';
 let estimatedBytes=defs.length;
 let seq=0;
 function draw(n:DesignNode,isRoot=false):string{const b=n.bounds;if(b.width<=0||b.height<=0)throw Error('레이어 크기 오류: '+n.name);const w=num(b.width),h=num(b.height),id='nm-'+(++seq);const attrs='id="'+id+'" data-name="'+esc(n.name)+'" transform="translate('+num(isRoot?0:b.x)+' '+num(isRoot?0:b.y)+')"';let inner='';
 if(n.kind==='frame'){inner=(n.background?'<rect width="'+w+'" height="'+h+'" fill="'+color(n.background)+'"/>':'')+n.children.map(c=>draw(c)).join('');}
 else if(n.kind==='rectangle')inner='<rect width="'+w+'" height="'+h+'" fill="'+color(n.fill)+'"/>';
 else if(n.kind==='image'){const img=images.get(n.assetId);if(!img)throw Error('이미지 누락');const p=imagePlacement(img,b.width,b.height,n.fit);if(mode==='compatible'){estimatedBytes+=img.data.length;if(estimatedBytes>145*1024*1024)throw Error('반복 이미지 출력 용량 초과: 용량 최적화 모드를 사용하세요.');inner='<image x="0" y="0" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid '+(n.fit==='cover'?'slice':'meet')+'" xlink:href="'+esc(img.data)+'"/>';}else{const scale=p.width/img.width;inner='<use xlink:href="#'+img.id+'" transform="translate('+num(p.x)+' '+num(p.y)+') scale('+String(scale)+')"/>';if(n.fit==='cover')inner='<defs><clipPath id="'+id+'-clip"><rect width="'+w+'" height="'+h+'"/></clipPath></defs><g clip-path="url(#'+id+'-clip)">'+inner+'</g>';}}
 else if(n.kind==='text'){if(n.fontSize<=0||n.fontWeight<100||n.fontWeight>900)throw Error('서체 설정 오류');const lines=layoutStyledText(n,ctx!);const anchor=n.align==='left'?'start':n.align==='right'?'end':'middle';const x=n.align==='left'?0:n.align==='right'?b.width:b.width/2;inner='<text xml:space="preserve" font-family="'+esc(n.fontFamily)+', Arial, sans-serif" font-size="'+num(n.fontSize)+'" font-weight="'+num(n.fontWeight)+'" fill="'+color(n.color)+'" text-anchor="'+anchor+'"'+(n.decoration==='line-through'?' text-decoration="line-through"':'')+'>'+lines.map(line=>'<tspan x="'+num(x)+'" y="'+num(line.baseline)+'">'+line.spans.map(s=>'<tspan font-weight="'+num(s.weight)+'" fill="'+color(s.color)+'">'+esc(s.text)+'</tspan>').join('')+'</tspan>').join('')+'</text>';}
 else throw Error('지원하지 않는 SVG 레이어');return '<g '+attrs+'>'+inner+'</g>';}
 const svg='<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+num(width)+'" height="'+num(height)+'" viewBox="0 0 '+num(width)+' '+num(height)+'"><title>'+esc(doc.name)+'</title>'+defs+draw(root,true)+'</svg>';const parsed=new DOMParser().parseFromString(svg,'image/svg+xml');if(parsed.querySelector('parsererror')||parsed.documentElement.localName!=='svg')throw Error('SVG XML 구조 오류');const blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'});if(blob.size>150*1024*1024)throw Error('SVG 출력 용량 초과');return blob;
}
