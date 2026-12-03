// R02: editorial taxonomy, not regulatory classifications or verified product claims.
export type Industry={id:string;label:string;angles:string[];items:{id:string;label:string;aliases:string[]}[]};
const raw: [string,string,string,string[]][]=[
  [
    "food",
    "식품",
    "맛과 식감|원재료|섭취 상황|보관 방법",
    [
      "쌀·잡곡:쌀,현미,잡곡",
      "면류:라면,국수,파스타",
      "빵·베이커리:빵,베이커리,식빵",
      "과자·스낵:과자,스낵,쿠키",
      "초콜릿·캔디:초콜릿,캔디,사탕",
      "유제품:요거트,요구르트,치즈,우유",
      "육가공:햄,소시지,육포",
      "수산가공:어묵,참치캔,건어물",
      "즉석식품:밀키트,즉석식품,간편식",
      "소스·조미료:소스,조미료,양념"
    ]
  ],
  [
    "drink",
    "음료",
    "맛과 향|음용 상황|용량|원재료",
    [
      "커피:커피,원두,콜드브루",
      "차:차류,녹차,홍차,허브티",
      "과채주스:주스,착즙",
      "탄산음료:탄산음료,탄산수",
      "생수:생수,먹는샘물",
      "식물성 음료:두유,오트밀크",
      "스포츠음료:이온음료,스포츠음료",
      "분말음료:분말음료,음료분말",
      "농축액:농축액,청음료",
      "기타 음료:음료"
    ]
  ],
  [
    "health",
    "건강기능식품",
    "확인된 기능성|섭취량|원료 함량|섭취 주의사항",
    [
      "멀티비타민:멀티비타민,종합비타민",
      "비타민C:비타민c",
      "비타민D:비타민d",
      "유산균:유산균,프로바이오틱스",
      "오메가3:오메가3,오메가-3",
      "미네랄:마그네슘,칼슘,아연",
      "홍삼:홍삼",
      "루테인:루테인",
      "단백질 보충제:단백질보충제,프로틴",
      "기타 건강기능식품:건강기능식품,건기식"
    ]
  ],
  [
    "beauty",
    "화장품",
    "사용감|제형|전성분|사용 순서",
    [
      "클렌저:클렌저,클렌징폼,세안제",
      "토너:토너,스킨토너",
      "세럼·앰플:세럼,앰플",
      "크림:크림,보습크림",
      "선케어:선크림,자외선차단제",
      "마스크팩:마스크팩,시트팩",
      "샴푸:샴푸",
      "트리트먼트:트리트먼트,헤어팩",
      "두피 케어:두피토닉,헤어토닉,두피케어",
      "메이크업:립스틱,쿠션팩트,파운데이션"
    ]
  ],
  [
    "home",
    "생활용품",
    "사용 상황|규격|사용 편의|소재",
    [
      "세정제:세정제,클리너",
      "청소포:청소포,물걸레포",
      "물티슈:물티슈",
      "세탁세제:세탁세제",
      "주방세제:주방세제",
      "방향제:방향제,디퓨저",
      "수납용품:수납함,정리함",
      "주방용품:조리도구,식기",
      "욕실용품:욕실용품,샤워기",
      "위생용품:위생용품,휴지"
    ]
  ],
  [
    "pet",
    "반려동물",
    "급여 또는 사용 방법|대상 동물|원료·소재|규격",
    [
      "강아지 사료:강아지사료,개사료",
      "고양이 사료:고양이사료",
      "반려동물 간식:펫간식,강아지간식,고양이간식",
      "덴탈껌:덴탈껌,치석껌",
      "영양 보조:반려동물영양제,펫영양제",
      "배변용품:배변패드,고양이모래",
      "펫 장난감:펫장난감,강아지장난감",
      "산책용품:리드줄,하네스",
      "펫 위생:펫샴푸,반려동물샴푸",
      "펫 가구:캣타워,펫침대"
    ]
  ],
  [
    "fashion",
    "패션·잡화",
    "소재|핏과 사이즈|스타일|관리 방법",
    [
      "상의:티셔츠,셔츠,블라우스",
      "하의:팬츠,바지,스커트",
      "아우터:재킷,코트,점퍼",
      "원피스:원피스",
      "신발:운동화,구두,샌들",
      "가방:가방,백팩,토트백",
      "주얼리:주얼리,목걸이,귀걸이",
      "모자:모자,볼캡",
      "이너웨어:속옷,이너웨어",
      "스포츠웨어:스포츠웨어,운동복"
    ]
  ],
  [
    "electronics",
    "전자·가전",
    "기능과 사양|호환성|사용 방법|구성품",
    [
      "스마트폰:스마트폰,휴대폰",
      "컴퓨터:노트북,컴퓨터",
      "모니터:모니터",
      "오디오:이어폰,헤드폰,스피커",
      "충전기:충전기,보조배터리",
      "청소가전:청소기,로봇청소기",
      "주방가전:전자레인지,에어프라이어",
      "계절가전:선풍기,공기청정기",
      "생활가전:드라이어,전기면도기",
      "스마트기기:스마트워치,스마트기기"
    ]
  ],
  [
    "living",
    "리빙·인테리어",
    "공간 활용|소재|치수|관리 방법",
    [
      "침구:이불,침구,베개",
      "침대:침대,매트리스",
      "소파:소파",
      "테이블:테이블,식탁",
      "의자:의자,체어",
      "조명:조명,스탠드",
      "커튼·블라인드:커튼,블라인드",
      "러그:러그,카페트",
      "홈데코:홈데코,오브제",
      "가구수납:서랍장,책장"
    ]
  ],
  [
    "hobby",
    "취미·기타 상품",
    "사용 목적|구성품|규격|사용 방법",
    [
      "문구:문구,노트,펜",
      "완구:완구,장난감",
      "스포츠용품:스포츠용품,운동기구",
      "캠핑:캠핑,텐트",
      "여행용품:캐리어,여행용품",
      "원예:원예,화분",
      "공예:공예,DIY",
      "악기:악기,기타악기",
      "자동차용품:자동차용품,차량용품",
      "향수:향수,퍼퓸"
    ]
  ]
];
export const industries:Industry[]=raw.map(([id,label,angles,items])=>({id,label,angles:angles.split('|'),items:items.map((s,i)=>{const [label,aliases]=s.split(':');return {id:id+'-'+(i+1),label,aliases:aliases.split(',')};})}));
const norm=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/[\s·\-_/]/g,'');
export function classifyCategory(value:string){const v=norm(value);if(!v)return {status:'unknown' as const,candidates:[]};const candidates=industries.flatMap(industry=>industry.items.map(item=>({industry,item,score:Math.max(0,...[item.label,...item.aliases].map(a=>{const k=norm(a);return v===k?1000+k.length:k.length>=2&&v.includes(k)?k.length:0}))}))).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);if(!candidates.length){const group=industries.find(i=>norm(i.label)===v);return group?{status:'industry' as const,industry:group,candidates:[]}:{status:'unknown' as const,candidates:[]};}const top=candidates.filter(x=>x.score===candidates[0].score);if(top.length!==1)return {status:'ambiguous' as const,candidates:top};return {status:'matched' as const,industry:top[0].industry,item:top[0].item,candidates:top};}
