'use client';
import {useState} from 'react';
import type {DesignDocument} from '@nm/schema';
import {Button} from './ui';
import {makeFigmaPackage} from '../lib/figma-package';
import {downloadBlob} from '../lib/design-export';
export function FigmaExport({documents,urls}:{documents:DesignDocument[];urls:Record<string,string>}){const [busy,setBusy]=useState(false);const [error,setError]=useState('');async function run(){setBusy(true);setError('');try{downloadBlob(await makeFigmaPackage(documents,urls),'ninemarketer.nmfigma.json')}catch(e){setError(e instanceof Error?e.message:'전송 파일 생성 실패')}finally{setBusy(false)}}return <section className="nm-section"><h3>Figma 편집용 전송</h3><p>현재 디자인과 사용된 원본 이미지를 하나의 전송 파일에 포함합니다. 전용 개발 플러그인에서 가져오세요.</p><Button disabled={busy||!documents.length} onClick={()=>void run()}>{busy?'전송 파일 준비 중':'Figma 전송 파일 다운로드'}</Button>{error&&<p role="alert" className="nm-error">{error}</p>}<small>플러그인 설치 및 실제 가져오기 검증이 필요합니다. 전송 파일에는 고객 원본 이미지가 포함되므로 외부 공개를 피하세요.</small></section>}
