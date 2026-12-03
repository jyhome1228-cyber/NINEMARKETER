// R05: 50 headline structures × 20 subline structures. These are combinations, not 1000 independently authored headlines.
export const hookFamilies=[
  {
    "id": "empathy",
    "label": "소비자 공감",
    "headlines": [
      "{feature}, 이런 구성을 찾고 있다면",
      "{feature}, 선택할 때 확인하세요",
      "{feature}을(를) 살펴볼 시간",
      "{feature}, 구매 전 체크 포인트",
      "{feature}이(가) 궁금하다면"
    ]
  },
  {
    "id": "problem",
    "label": "문제 해결 검토",
    "headlines": [
      "{feature}, 사용 조건부터 확인",
      "{feature}으로(로) 살펴보는 제품 선택",
      "{feature}, 필요한 기능인지 확인",
      "{feature}, 선택 기준을 구체적으로",
      "{feature}에 주목해 보세요"
    ]
  },
  {
    "id": "benefit",
    "label": "구매 혜택",
    "headlines": [
      "{feature}, 구매 구성의 포인트",
      "{feature}, 구성부터 살펴보세요",
      "{feature}, 선택의 기준",
      "{feature}, 구매 전 알아둘 정보",
      "{feature}, 확인할 만한 특징"
    ]
  },
  {
    "id": "function",
    "label": "기능 강조",
    "headlines": [
      "{feature}",
      "핵심 특징, {feature}",
      "{feature}에 주목",
      "제품의 주요 특징: {feature}",
      "{feature}, 한눈에 확인"
    ]
  },
  {
    "id": "emotion",
    "label": "감각 소구",
    "headlines": [
      "{feature}, 취향의 선택",
      "{feature}, 감각에 주목",
      "{feature}, 제품의 인상",
      "{feature}, 눈여겨볼 디테일",
      "{feature}, 취향에 맞는지 살펴보세요"
    ]
  },
  {
    "id": "premium",
    "label": "소재·공정",
    "headlines": [
      "{feature}, 디테일을 살펴보세요",
      "{feature}, 제작의 특징",
      "{feature}, 소재와 구성에 주목",
      "{feature}, 제품을 알아가는 기준",
      "{feature}, 가까이에서 확인"
    ]
  },
  {
    "id": "question",
    "label": "질문 유도",
    "headlines": [
      "{feature}, 어떤 특징일까요?",
      "{feature}, 구매 전 확인하셨나요?",
      "{feature}을(를) 찾고 있나요?",
      "{feature}, 내게 맞는 구성일까요?",
      "{feature}, 자세히 살펴볼까요?"
    ]
  },
  {
    "id": "numeric",
    "label": "수치 강조",
    "headlines": [
      "{feature}, 숫자로 확인",
      "{feature}, 규격부터 확인",
      "{feature}, 한눈에 보는 사양",
      "{feature}, 구체적인 제품 정보",
      "{feature}, 확인된 구성"
    ]
  },
  {
    "id": "lifestyle",
    "label": "사용 상황",
    "headlines": [
      "{feature}, 사용 상황을 고려한 선택",
      "{feature}, 일상에서 살펴볼 특징",
      "{feature}, 사용 전에 확인",
      "{feature}, 사용 환경에 맞는지 확인",
      "{feature}, 사용을 위한 체크 포인트"
    ]
  },
  {
    "id": "event",
    "label": "행사 안내",
    "headlines": [
      "{feature}",
      "판매 안내: {feature}",
      "구매 전 확인: {feature}",
      "이번 판매 정보: {feature}",
      "{feature}, 행사 조건 확인"
    ]
  }
];
export const sublinePatterns=[
  "{product}",
  "{product} 제품 정보",
  "{product}의 확인된 특징",
  "{product} 구매 안내",
  "{product} 구성 및 규격 확인",
  "{product} 상세 정보",
  "{product} 선택 가이드",
  "{product} 제품 소개",
  "{product} 구매 전 확인",
  "{product} 상품 안내",
  "{product} · 상세페이지에서 확인",
  "{product} · 제품 특징",
  "{product} · 상품 정보",
  "{product} · 구매 정보",
  "{product} · 구성 확인",
  "{product} · 제품 알아보기",
  "{product} · 선택 전 확인",
  "{product} · 상세 규격 확인",
  "{product} · 확인된 정보",
  "{product} · 자세한 내용 확인"
];
export const hookPatternCount=hookFamilies.reduce((n,f)=>n+f.headlines.length*sublinePatterns.length,0);
export type HookPattern={id:string;family:string;headline:string;subline:string};
export const hookPatterns:HookPattern[]=hookFamilies.flatMap(f=>f.headlines.flatMap((headline,i)=>sublinePatterns.map((subline,j)=>({id:f.id+'-'+(i+1)+'-'+(j+1),family:f.id,headline,subline}))));
