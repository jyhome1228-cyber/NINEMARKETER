import type {ProductData} from './product-data';
import {detailInput,finalizeSections,type Direction,type DetailSection,type SectionType} from './detail-plan';
import {classifyCategory} from './industry-taxonomy';
import {prioritizedFeatures} from './selling-points';
import {composedHooks} from './copy-composer';
import {auditCopy} from './copy-audit';
const profiles:Record<string,{benefits:string;ingredients:string;order:SectionType[];visual:string}>={
 food:{benefits:'맛과 제품 특징',ingredients:'원재료 및 구성',order:['introduction','benefits','ingredients','product_info'],visual:'제공된 음식 및 제품 사진'},
 drink:{benefits:'맛과 향의 특징',ingredients:'원료 및 성분',order:['introduction','benefits','ingredients','product_info'],visual:'제공된 음료와 패키지 이미지'},
 health:{benefits:'확인된 제품 특징',ingredients:'원료 및 함량',order:['introduction','ingredients','benefits','product_info'],visual:'제공된 제품 및 원료 이미지'},
 beauty:{benefits:'제형과 제품 특징',ingredients:'전성분 및 원료 정보',order:['introduction','benefits','ingredients','product_info'],visual:'제공된 제형 및 제품 이미지'},
 home:{benefits:'사용 편의와 제품 특징',ingredients:'소재 및 구성',order:['benefits','introduction','ingredients','product_info'],visual:'제공된 사용 환경 및 제품 이미지'},
 pet:{benefits:'반려동물 제품 특징',ingredients:'원료 및 소재',order:['introduction','ingredients','benefits','product_info'],visual:'제공된 반려동물 상품 이미지'},
 fashion:{benefits:'디자인과 제품 특징',ingredients:'소재 정보',order:['introduction','benefits','ingredients','product_info'],visual:'제공된 착용 및 디테일 이미지'},
 electronics:{benefits:'기능 및 제품 사양',ingredients:'소재 및 구성',order:['benefits','introduction','product_info','ingredients'],visual:'제공된 제품 디테일 이미지'},
 living:{benefits:'공간과 제품 특징',ingredients:'소재 정보',order:['introduction','benefits','ingredients','product_info'],visual:'제공된 공간 및 제품 이미지'},
 hobby:{benefits:'제품 특징 및 활용',ingredients:'소재 및 구성',order:['introduction','benefits','ingredients','product_info'],visual:'제공된 제품 및 활용 이미지'}
};
export function buildStory(data:ProductData,id:string,direction:Direction,input:ReturnType<typeof detailInput>){
 const rows=input.rows;const p=rows.find(r=>r.category==='product');const name=p?.value??input.product.name;
 const cat=classifyCategory(rows.find(r=>r.category==='category')?.value??'');
 const profile=profiles['industry' in cat?cat.industry?.id??'':'']??{benefits:'제품 특징',ingredients:'원료 및 소재',order:['introduction','benefits','ingredients','product_info'] as SectionType[],visual:'제공된 상품 이미지'};
 const features=prioritizedFeatures(data,id),ingredients=rows.filter(r=>r.category==='ingredient'),info=rows.filter(r=>['brand','volume','category','other'].includes(r.category));const warnings:string[]=[];
 const sections:DetailSection[]=[];const add=(type:SectionType,headline:string,body:string,visual:string,sourceIds:string[])=>{const s={id:type+'-'+sections.length,type,headline,body,visual,sourceIds:[...new Set(sourceIds)]};const issues=auditCopy(s,data,id,'detail');if(issues.some(i=>i.level==='block')){warnings.push(type+' 제외: '+issues.map(i=>i.message).join(' / '));return;}sections.push(s);warnings.push(...issues.map(i=>type+': '+i.message));};
 const hook=direction==='function'?composedHooks(data,id).find(h=>!auditCopy(h,data,id,'detail').some(i=>i.level==='block')):undefined;
 add('hero',hook?.headline??name,hook?.subline??features[0]?.value??'',profile.visual,p?[p.id,...(hook?.sourceIds??(features[0]?[features[0].id]:[]))]:[]);
 if(!sections.length)throw Error('메인 카피의 상품 정보와 제한 문구를 확인하세요.');
 const order=direction==='problem'||direction==='function'?['benefits',...profile.order.filter(t=>t!=='benefits')]:profile.order;
 for(const type of order){if(type==='introduction'&&p)add('introduction',name,rows.filter(r=>r.category==='brand'||r.category==='category').map(r=>r.value).join('\n'),profile.visual,[p.id,...rows.filter(r=>r.category==='brand'||r.category==='category').map(r=>r.id)]);if(type==='benefits'&&features.length)add('benefits',profile.benefits,features.map(r=>r.value).join('\n'),profile.visual,features.map(r=>r.id));if(type==='ingredients'&&ingredients.length)add('ingredients',profile.ingredients,ingredients.map(r=>r.value).join('\n'),'제공된 원료 이미지 또는 정보 표',ingredients.map(r=>r.id));if(type==='product_info'&&info.length)add('product_info','상품 정보',info.map(r=>r.value).join('\n'),'정보 표',info.map(r=>r.id));}
 if(!ingredients.length&&['food','health','beauty','pet'].includes('industry' in cat?cat.industry?.id??'':''))warnings.push('원료·성분 자료가 없어 해당 섹션을 생략했습니다.');
 warnings.push('사용 방법, 인증, FAQ 등 별도 근거가 필요한 섹션은 자동 작성하지 않습니다.');
 return {sections:finalizeSections(sections,input),warnings};
}
