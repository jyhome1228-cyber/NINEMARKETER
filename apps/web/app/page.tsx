import {SCHEMA_VERSION} from '@nm/schema';
import Link from 'next/link';
export default function Home(){return <main><section><p>AI MARKETING & DESIGN WORKSPACE</p><h1>제품에서 마케팅으로.</h1><p>상품 분석부터 편집 가능한 커머스 디자인까지.</p><Link className="nm-button nm-button--primary" style={{display:"inline-block",marginRight:12}} href="/brief">제작 시작</Link><Link className="nm-button nm-button--secondary" style={{display:'inline-block'}} href="/design-system">디자인 시스템 확인</Link><small style={{marginTop:32}}>개발 초기 버전 · 디자인 스키마 {SCHEMA_VERSION}</small></section></main>}
