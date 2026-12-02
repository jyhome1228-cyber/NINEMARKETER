import type { ReactNode } from 'react';
import {Header} from '../components/shell';
import './globals.css';
import {AuthProvider} from '../components/auth-provider';
export const metadata = {title:'NINEMARKETER',description:'제품에서 마케팅으로.'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="ko"><body><AuthProvider><Header/>{children}</AuthProvider></body></html>;}
