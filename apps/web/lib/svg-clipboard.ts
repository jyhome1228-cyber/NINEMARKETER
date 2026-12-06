// Clipboard writes must begin on a direct user gesture. Prepare the SVG separately.
export const MAX_CLIPBOARD_BYTES=20*1024*1024;
export async function prepareSvgClipboard(blob:Blob):Promise<string>{if(blob.size>MAX_CLIPBOARD_BYTES)throw Error('클립보드용 SVG는 20MB 이하만 지원합니다. 파일 다운로드를 이용하세요.');const text=(await blob.text()).replace(/^\s*<\?xml[^?]*\?>\s*/,'');if(!text.startsWith('<svg '))throw Error('SVG 형식 오류');return text;}
export async function copySvgText(text:string){if(!window.isSecureContext||!navigator.clipboard?.writeText)throw Error('이 환경에서는 클립보드 복사를 지원하지 않습니다. SVG 다운로드를 이용하세요.');await navigator.clipboard.writeText(text);}
