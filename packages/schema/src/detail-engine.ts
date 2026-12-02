import {wrapText,type MeasureText} from './typography';
import type {Asset,Bounds,DesignDocument,DesignNode} from './index';
import {validateTokens,contrast,type DesignTokens} from './campaign';
export const DETAIL_KINDS=['hero','problem','introduction','benefits','ingredients','technology','evidence','usage','lifestyle','pricing','faq','product_info','notice','cta'] as const;
export type DetailKind=typeof DETAIL_KINDS[number];
export type DetailLayout='center'|'split'|'list'|'table'|'visual'|'statement';
export type DetailModule={type:DetailKind;layouts:[DetailLayout,DetailLayout];image:boolean;dark:boolean};
const modules:Record<DetailKind,DetailModule>={
hero:{type:'hero',layouts:['visual','split'],image:true,dark:false},
problem:{type:'problem',layouts:['statement','list'],image:false,dark:false},
introduction:{type:'introduction',layouts:['split','visual'],image:true,dark:false},
benefits:{type:'benefits',layouts:['list','split'],image:true,dark:false},
ingredients:{type:'ingredients',layouts:['list','table'],image:false,dark:false},
technology:{type:'technology',layouts:['statement','split'],image:true,dark:false},
evidence:{type:'evidence',layouts:['table','list'],image:false,dark:false},
usage:{type:'usage',layouts:['list','split'],image:true,dark:false},
lifestyle:{type:'lifestyle',layouts:['visual','split'],image:true,dark:false},
pricing:{type:'pricing',layouts:['table','list'],image:false,dark:true},
faq:{type:'faq',layouts:['list','table'],image:false,dark:false},
product_info:{type:'product_info',layouts:['table','list'],image:false,dark:false},
notice:{type:'notice',layouts:['list','table'],image:false,dark:false},
cta:{type:'cta',layouts:['statement','center'],image:false,dark:true}};
export const detailModules=Object.values(modules);
export type DetailContent={id:string;type:DetailKind;headline:string;body:string;visual:string;sourceIds:string[]};
export type DetailDesignInput={id:string;name:string;width:number;tokens:DesignTokens;sections:DetailContent[];variants:Record<string,0|1>;product?:Asset;sectionAssets?:Record<string,Asset>;logo?:Asset;brand:string;measure?:MeasureText};
export function buildDetail(input:DetailDesignInput):{document:DesignDocument;warnings:string[]}{const {tokens:t,width:w}=input;validateTokens(t);if(!Number.isInteger(w)||w<760||w>1600||!input.sections.length||input.sections.length>24)throw Error('상세페이지 규격 또는 섹션 수 오류');const margin=Math.round(t.safeMargin*w/1080);const inner=w-2*margin;const gap=Math.max(16,Math.round(t.spacing*w/1080));const pad=margin;const warnings:string[]=[];const frames:DesignNode[]=[];let y=0;let serial=0;const next=()=>input.id+'-'+(++serial);const b=(x:number,y:number,width:number,height:number):Bounds=>({x,y,width,height});const size=(n:number)=>Math.max(14,Math.round(n*w/1080));const titleSize=size(t.headlineSize*.78);const bodySize=size(t.bodySize*.82);const caption=size(t.captionSize);
function textHeight(value:string,width:number,font:number,weight=400){return Math.ceil(wrapText(value,width,font,weight,t.fontFamily,input.measure).length*font*1.5+font*.5);}
const allAssets=[input.product,input.logo,...Object.values(input.sectionAssets??{})].filter((a):a is Asset=>!!a).filter((a,i,all)=>all.findIndex(v=>v.id===a.id)===i);
for(const [index,s] of input.sections.entries()){const module=modules[s.type];if(!module)throw Error('지원하지 않는 상세페이지 모듈');const layout=module.layouts[input.variants[s.id]===1?1:0];const nodes:DesignNode[]=[];const dark=module.dark;const bg=dark?t.palette.eventBackground:index%2===0?t.palette.background:'#FFFFFF';const fg=dark?t.palette.eventForeground:(contrast(t.palette.foreground,bg)>=4.5?t.palette.foreground:'#171717');const accent=t.palette.accent;let cursor=pad;const align=layout==='center'||layout==='statement'||layout==='visual'?'center':'left';
function rect(name:string,bounds:Bounds,fill:string){nodes.push({id:next(),name,kind:'rectangle',bounds,fill});}
function text(name:string,value:string,x:number,top:number,width:number,font:number,weight:number,alignment:'left'|'center'='left',color=fg){if(!value.trim())return 0;const height=Math.ceil(textHeight(value,width,font,weight));nodes.push({id:next(),name,kind:'text',text:value,bounds:b(x,top,width,height),fontFamily:t.fontFamily,fontSize:font,fontWeight:weight,color,align:alignment,lineHeight:1.5});return height;}
function image(asset:Asset|undefined,x:number,top:number,width:number,height:number){if(!asset){rect('Image placeholder',b(x,top,width,height),dark?'#666666':'#E1E1DC');warnings.push(s.type+': 원본 이미지 미선택');return;}nodes.push({id:next(),name:'Original image',kind:'image',assetId:asset.id,bounds:b(x,top,width,height),fit:'contain',locked:true});}
const asset=input.sectionAssets?.[s.id]??(module.image?input.product:undefined);
if(s.type==='hero'&&input.logo){const lw=Math.min(inner,t.logoWidth);nodes.push({id:next(),name:'Brand logo',kind:'image',assetId:input.logo.id,bounds:b((w-lw)/2,cursor,lw,Math.min(80,lw*.4)),fit:'contain',locked:true});cursor+=Math.min(80,lw*.4)+gap;}else if(s.type==='hero'&&input.brand){cursor+=text('Brand',input.brand,margin,cursor,inner,caption,600,'center')+gap;}
rect('Accent rule',b(align==='center'?(w-64)/2:margin,cursor,64,4),accent);cursor+=gap;
cursor+=text('Headline',s.headline,margin,cursor,inner,titleSize,t.headlineWeight,align)+gap;
if(layout==='split'){const half=(inner-gap)/2;const th=text('Body',s.body,margin,cursor,half,bodySize,400,'left');const ih=Math.max(340,Math.min(720,half*1.2));image(asset,margin+half+gap,cursor,half,ih);cursor+=Math.max(th,ih)+gap;}
else if(layout==='visual'){cursor+=text('Body',s.body,margin,cursor,inner,bodySize,400,'center')+gap;const iw=Math.min(inner,w*t.productScale*1.3);const ih=Math.min(w*.85,Math.max(w*.4,iw*(asset?asset.height/Math.max(1,asset.width):1)));image(asset,(w-iw)/2,cursor,iw,ih);cursor+=ih+gap;}
else if(layout==='list'||layout==='table'){const lines=s.body.split('\n').filter(v=>v.trim());for(const [i,line] of lines.entries()){const inset=layout==='table'?20:16;const rowH=Math.ceil(textHeight(line,inner-2*inset,bodySize))+2*inset;rect('Row '+(i+1),b(margin,cursor,inner,rowH),dark?'#555555':i%2===0?'#F0F0ED':'#FFFFFF');text('Row text '+(i+1),line,margin+inset,cursor+inset,inner-2*inset,bodySize,400,'left',dark?'#FFFFFF':'#171717');cursor+=rowH+Math.max(4,gap*.35);}if(asset){const iw=Math.min(inner,w*t.productScale);image(asset,(w-iw)/2,cursor,iw,Math.min(w*.55,iw));cursor+=Math.min(w*.55,iw)+gap;}}
else{cursor+=text('Body',s.body,margin,cursor,inner,bodySize,400,align)+gap;if(input.sectionAssets?.[s.id]){const iw=Math.min(inner,w*t.productScale);image(asset,(w-iw)/2,cursor,iw,Math.min(w*.8,iw*(asset?asset.height/Math.max(1,asset.width):1)));cursor+=Math.min(w*.8,iw*(asset?asset.height/Math.max(1,asset.width):1))+gap;}}
const height=Math.max(180,Math.ceil(cursor+pad));frames.push({id:next(),name:s.type+' / '+s.headline.slice(0,50),kind:'frame',bounds:b(0,y,w,height),background:bg,layout:'absolute',children:nodes});y+=height;}
if(y>100000)throw Error('상세페이지 높이가 너무 큽니다. 섹션을 나누세요.');return {document:{schemaVersion:'1.0.0',id:input.id,name:input.name,assets:allAssets,root:{id:input.id+'-root',name:input.name,kind:'frame',bounds:b(0,0,w,y),layout:'absolute',children:frames}},warnings:[...new Set(warnings),'서체 대체 및 최종 광고 문구, 실제 줄바꿈을 검수하세요.']};}
