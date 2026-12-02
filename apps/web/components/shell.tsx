import Link from 'next/link';
import type {ReactNode} from 'react';
export function Header(){return <header className="nm-header"><div className="nm-container nm-header-inner"><Link href="/" className="nm-wordmark">NINEMARKETER</Link><nav aria-label="주 메뉴"><Link href="/design-system">디자인 시스템</Link></nav></div></header>;}
export function WorkspaceShell({sidebar,children}:{sidebar:ReactNode;children:ReactNode}){return <div className="nm-workspace nm-container"><aside className="nm-sidebar" aria-label="작업 메뉴">{sidebar}</aside><div className="nm-workspace-body">{children}</div></div>;}
