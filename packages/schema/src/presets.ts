import {defaultTokens,type DesignTokens,type Format} from './campaign';
export const POST_KINDS=['open','promotion','first_come','gift','draw','key_point','ingredients','how_to_use','price_comparison'] as const;
export type PostKind=typeof POST_KINDS[number];
export type LayoutKind='centered'|'split'|'comparison'|'event'|'editorial'|'icon_rows'|'overlay'|'type_first';
export type FeedPreset={id:string;name:string;post:PostKind;layout:LayoutKind;surface:'light'|'dark';accent:'brand'|'event'|'secondary';assetRole:'product'|'gift';description:string};
const names:Record<PostKind,[string,LayoutKind,LayoutKind,'light'|'dark','brand'|'event'|'secondary','product'|'gift']>={
open:['오픈 안내','centered','type_first','light','brand','product'],
promotion:['프로모션','comparison','split','dark','brand','product'],
first_come:['선착순 이벤트','event','type_first','dark','event','gift'],
gift:['구매 사은품','event','split','dark','secondary','gift'],
draw:['추첨 이벤트','event','editorial','dark','event','gift'],
key_point:['핵심 소구점','editorial','split','light','brand','product'],
ingredients:['원료 및 성분','icon_rows','editorial','light','brand','product'],
how_to_use:['사용 방법','overlay','icon_rows','light','brand','product'],
price_comparison:['가격 및 구성','comparison','type_first','dark','brand','product']};
export const feedPresets:FeedPreset[]=POST_KINDS.flatMap(post=>{const [name,a,b,surface,accent,assetRole]=names[post];return [a,b].map((layout,i)=>({id:post+'-'+(i+1),name:name+' '+(i===0?'기본형':'변형형'),post,layout,surface,accent,assetRole,description:i===0?'목적별 기본 레이아웃':'대체 콘텐츠 배치'}));});
export const styles=[
{id:'minimal',name:'미니멀 화이트',description:'밝은 배경, 정제된 타이포그래피',palette:{background:'#FAFAF8',foreground:'#191919',accent:'#42634E',eventBackground:'#414141',eventForeground:'#FFFFFF',eventAccent:'#D43F70',secondaryAccent:'#C4A044'},weight:600,theme:'neutral'},
{id:'charcoal',name:'다크 프로모션',description:'차콜과 대비감 있는 이벤트 포인트',palette:{background:'#EDEDEC',foreground:'#161616',accent:'#343434',eventBackground:'#343434',eventForeground:'#FFFFFF',eventAccent:'#EF527E',secondaryAccent:'#E0B844'},weight:800,theme:'neutral'},
{id:'editorial',name:'프리미엄 에디토리얼',description:'웜톤과 여백 중심의 제품 연출',palette:{background:'#EFE8DD',foreground:'#332A25',accent:'#866449',eventBackground:'#322B27',eventForeground:'#FFFFFF',eventAccent:'#D4AA83',secondaryAccent:'#C9A15E'},weight:500,theme:'neutral'},
{id:'winter',name:'윈터 시즌',description:'차가운 밝은 배경과 딥그린',palette:{background:'#E9EFF0',foreground:'#21332D',accent:'#275746',eventBackground:'#32413F',eventForeground:'#FFFFFF',eventAccent:'#D79AAB',secondaryAccent:'#D0BD88'},weight:700,theme:'winter'},
{id:'graphic',name:'볼드 그래픽',description:'강한 제목과 색면 중심',palette:{background:'#F2EBDC',foreground:'#202020',accent:'#3454A1',eventBackground:'#242E4D',eventForeground:'#FFFFFF',eventAccent:'#FFAF80',secondaryAccent:'#F3D268'},weight:800,theme:'neutral'},
{id:'clinical',name:'클리니컬',description:'정보 중심의 깨끗한 화이트와 블루',palette:{background:'#F1F5F7',foreground:'#172B40',accent:'#245B87',eventBackground:'#233B52',eventForeground:'#FFFFFF',eventAccent:'#94C2DF',secondaryAccent:'#B8D3E5'},weight:600,theme:'neutral'}
] as const;
export type StyleId=typeof styles[number]['id'];
export type PresetSelection={version:1;style:StyleId|'custom';layouts:Partial<Record<PostKind,string>>};
export const defaultSelection:PresetSelection={version:1,style:'custom',layouts:{}};
export function applyStyle(id:StyleId,current:DesignTokens):DesignTokens{const s=styles.find(x=>x.id===id);if(!s)throw Error('스타일을 찾을 수 없습니다.');return {...current,palette:{...s.palette},headlineWeight:s.weight,theme:s.theme};}
export function validateSelection(s:PresetSelection){if(s.version!==1||!(s.style==='custom'||styles.some(x=>x.id===s.style))||!s.layouts||typeof s.layouts!=='object')throw Error('프리셋 설정 오류');for(const [post,id] of Object.entries(s.layouts))if(!feedPresets.some(p=>p.id===id&&p.post===post))throw Error('피드 유형과 프리셋 불일치');}
export function resolvePreset(s:PresetSelection,post:PostKind){validateSelection(s);const p=feedPresets.find(x=>x.id===s.layouts[post]&&x.post===post)??feedPresets.find(x=>x.post===post);if(!p)throw Error('피드 프리셋 없음');return p;}
