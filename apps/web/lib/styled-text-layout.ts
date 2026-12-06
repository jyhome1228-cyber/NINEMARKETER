import type {DesignNode} from '@nm/schema';
export type TextNode=Extract<DesignNode,{kind:'text'}>;
export type TextSpan={text:string;weight:number;color:string;width:number};
export type TextLine={spans:TextSpan[];width:number;baseline:number};
export const fontSpec=(n:TextNode,weight=n.fontWeight)=>weight+' '+n.fontSize+'px '+JSON.stringify(n.fontFamily)+', Arial, sans-serif';
export function textFonts(n:TextNode){return [...new Set([n.fontWeight,...(n.runs??[]).map(r=>r.weight??n.fontWeight)])].map(w=>({font:fontSpec(n,w),sample:n.text.slice(0,200)}))}
export function layoutStyledText(n:TextNode,ctx:CanvasRenderingContext2D):TextLine[]{
 const runs=n.runs??[];let end=0;for(const r of runs){if(!Number.isInteger(r.start)||!Number.isInteger(r.end)||r.start<end||r.end<=r.start||r.end>n.text.length)throw Error('텍스트 강조 범위 오류: '+n.name);end=r.end;}
 const lh=n.fontSize*(n.lineHeight??1.25);if(!Number.isFinite(lh)||lh<=0||n.fontSize<=0)throw Error('텍스트 크기 오류: '+n.name);
 const segments:{text:string;start:number;weight:number;color:string}[]=[];let offset=0;for(const ch of Array.from(n.text)){const run=runs.find(r=>r.start<=offset&&offset<r.end);segments.push({text:ch,start:offset,weight:run?.weight??n.fontWeight,color:run?.color??n.color});offset+=ch.length;}
 type Segment=typeof segments[number];
 function measure(items:Segment[]){const spans:TextSpan[]=[];for(const s of items){const prev=spans[spans.length-1];if(prev&&prev.weight===s.weight&&prev.color===s.color)prev.text+=s.text;else spans.push({text:s.text,weight:s.weight,color:s.color,width:0});}let width=0;for(const s of spans){ctx.font=fontSpec(n,s.weight);s.width=ctx.measureText(s.text).width;width+=s.width;}return {spans,width};}
 const lines:TextLine[]=[];let line:Segment[]=[];let token:Segment[]=[];const push=()=>{const m=measure(line);lines.push({...m,baseline:0});line=[];};
 function append(items:Segment[]){if(!items.length)return;if(line.length&&measure([...line,...items]).width>n.bounds.width+.01)push();for(const ch of items){if(line.length&&measure([...line,ch]).width>n.bounds.width+.01)push();line.push(ch);}}
 for(const ch of segments){if(ch.text==='\n'){append(token);token=[];push();}else{token.push(ch);if(/\s/u.test(ch.text)){append(token);token=[];}}}append(token);push();
 if(lines.length*lh>n.bounds.height+.5||lines.some(l=>l.width>n.bounds.width+.5))throw Error('텍스트 넘침: '+n.name+' — 편집기에서 영역을 조정하세요.');
 ctx.font=fontSpec(n);const m=ctx.measureText('한글Ag');const ascent=m.fontBoundingBoxAscent||n.fontSize*.8,descent=m.fontBoundingBoxDescent||n.fontSize*.2;
 return lines.map((line,i)=>({...line,baseline:i*lh+(lh-ascent-descent)/2+ascent}));
}
