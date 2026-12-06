import type {CampaignBrief,MarketingPlan,PostType} from './marketing';
type Post=MarketingPlan['posts'][number];
export const eventFields=[['선착순','first_come'],['사은품','gift'],['추첨','draw']] as const;
export function eventPosts(c:CampaignBrief):{posts:Post[];warnings:string[]}{
 const posts:Post[]=[],warnings:string[]=[];if(!c.confirmed){if(c.events.trim())warnings.push('확정하지 않은 행사 조건은 제작에서 제외됩니다.');return {posts,warnings};}
 const grouped=new Map<PostType,string[]>();
 for(const line of c.events.split(/\r?\n/)){if(!line.trim())continue;const m=line.match(/^\s*(선착순|사은품|추첨)\s*[:：]\s*(.+)$/);if(!m){warnings.push('행사 유형과 조건을 구분해 입력하세요: '+line);continue;}const type=eventFields.find(f=>f[0]===m[1])![1];const body=m[2].trim();if(!body){warnings.push(m[1]+' 조건 누락');continue;}grouped.set(type,[...(grouped.get(type)??[]),body]);}
 for(const [label,type] of eventFields){const lines=grouped.get(type);if(!lines)continue;const text=lines.join('\n');const count=/[1-9]\d*\s*(?:명|건|개|팀)/.test(text);const action=/(구매|주문|참여|응모|댓글|신청)/.test(text);const benefit=/(증정|제공|지급|당첨|할인)/.test(text);if(!action||!benefit||((type==='first_come'||type==='draw')&&!count)){warnings.push(label+' 조건 확인 필요: 대상·참여 방법·혜택'+(type==='gift'?'':'·인원 또는 수량'));continue;}posts.push({type,headline:label+' 이벤트',body:text,footer:[c.period,c.notes].filter(Boolean).join('\n'),sourceIds:['campaign']});}
 return {posts,warnings};
}
const order:PostType[]=['open','key_point','ingredients','how_to_use','promotion','price_comparison','first_come','gift','draw'];
export function orderCampaign(posts:Post[]){return [...posts].sort((a,b)=>order.indexOf(a.type)-order.indexOf(b.type));}
