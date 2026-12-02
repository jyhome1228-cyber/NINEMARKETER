import type { ReactNode } from 'react';
import {Header} from '../components/shell';
import './globals.css';
export const metadata = {title:'NINEMARKETER',description:'제품에서 마케팅으로.'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="ko"><body><Header/>{children}</body></html>;}
