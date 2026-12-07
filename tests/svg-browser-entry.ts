import {renderSvg} from '../apps/web/lib/svg-export';
import {svgExportDocuments} from '../apps/web/lib/svg-scope';
import {makeZip} from '../apps/web/lib/zip-export';
import type {DesignDocument} from '../packages/schema/src/index';
function check(value:unknown,message:string){if(!value)throw Error(message);}
export async function verifySvg(){
 const canvas=document.createElement('canvas');canvas.width=40;canvas.height=80;const ctx=canvas.getContext('2d')!;ctx.fillStyle='#27694E';ctx.fillRect(0,0,40,80);const url=canvas.toDataURL('image/png');
 const doc:DesignDocument={schemaVersion:'1.0.0',id:'svg-qa',name:'한글 & SVG',assets:[{id:'p',kind:'product',storagePath:'fixture.png',width:40,height:80,locked:true}],root:{kind:'frame',id:'root',name:'root',bounds:{x:0,y:0,width:500,height:600},children:[{kind:'frame',id:'section',name:'섹션',bounds:{x:0,y:100,width:500,height:500},background:'#FFFFFF',children:[{kind:'text',id:'title',name:'Headline',bounds:{x:20,y:10,width:460,height:100},fontFamily:'Arial',fontSize:24,fontWeight:600,color:'#171717',align:'left',text:'상품 & <안내>\nSALE',runs:[{start:0,end:2,color:'#27694E',weight:700}]},{kind:'image',id:'image1',name:'Product',assetId:'p',bounds:{x:20,y:130,width:180,height:220},fit:'contain',locked:true},{kind:'image',id:'image2',name:'Product 2',assetId:'p',bounds:{x:220,y:130,width:180,height:220},fit:'cover',locked:true}]}]}};
 const parse=async(blob:Blob)=>new DOMParser().parseFromString(await blob.text(),'image/svg+xml');
 const normal=await renderSvg(doc,{p:url});const xml=await parse(normal);
 check(!xml.querySelector('parsererror'),'XML syntax');check(xml.documentElement.getAttribute('viewBox')==='0 0 500 600','viewBox');check(xml.querySelector('text')?.textContent==='상품 & <안내>SALE','live editable text and escaped characters');check(xml.querySelector('tspan[font-weight="700"]')?.getAttribute('fill')==='#27694E','styled text');
 const images=[...xml.querySelectorAll('image')];check(images.length===2,'direct image embedding');check(images.every(i=>i.getAttributeNS('http://www.w3.org/1999/xlink','href')===url),'original PNG bytes');check(images[0].getAttribute('preserveAspectRatio')==='xMidYMid meet','contain');check(images[1].getAttribute('preserveAspectRatio')==='xMidYMid slice','cover');
 const compact=await renderSvg(doc,{p:url},'compact');const c=await parse(compact);check(c.querySelectorAll('defs image').length===1,'deduplicated source');check(c.querySelectorAll('use').length===2,'image references');check(c.querySelectorAll('clipPath').length===1,'cover clipping');
 const [part]=svgExportDocuments([doc],'sections');const section=await renderSvg(part,{p:url});const sx=await parse(section);check(sx.documentElement.getAttribute('viewBox')==='0 0 500 500','section size');check(sx.querySelector('g')?.getAttribute('transform')==='translate(0 0)','section coordinates');
 const [layer]=svgExportDocuments([doc],'layer','title');const lx=await parse(await renderSvg(layer,{}));check(lx.querySelectorAll('image').length===0,'layer isolation');check(lx.documentElement.getAttribute('viewBox')==='0 0 460 100','layer size');
 const zip=await makeZip([{name:'전체.svg',blob:normal},{name:'섹션.svg',blob:section}]);const bytes=new DataView(await zip.arrayBuffer());check(bytes.getUint32(0,true)===0x04034b50,'ZIP local header');check(bytes.getUint16(bytes.byteLength-12,true)===2,'ZIP file count');
 let rejected=false;try{await renderSvg(doc,{});}catch{rejected=true;}check(rejected,'missing original rejected');
 for(const blob of [normal,compact,section]){const source=URL.createObjectURL(blob);try{const image=new Image();image.src=source;await image.decode();check(image.naturalWidth===500,'browser image decode');}finally{URL.revokeObjectURL(source);}}
 return {checks: 'XML, text, original bytes, compact images, clipping, section and layer scope, ZIP, missing assets, browser decode'};
}
