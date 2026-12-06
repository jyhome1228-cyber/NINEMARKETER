// Dependency-free ZIP32 writer. UTF-8 filenames, CRC32, stored entries.
export type ZipEntry={name:string;blob:Blob};
const MAX_BYTES=150*1024*1024;
const table=Uint32Array.from({length:256},(_,i)=>{let c=i;for(let j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0});
export function crc32(bytes:Uint8Array){let c=0xffffffff;for(const b of bytes)c=table[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0;}
function header(size:number,signature:number){const bytes=new Uint8Array(size);const v=new DataView(bytes.buffer);v.setUint32(0,signature,true);return {bytes,v};}
export async function makeZip(entries:ZipEntry[]):Promise<Blob>{
 if(!entries.length||entries.length>1000)throw Error('ZIP 파일 수는 1~1000개여야 합니다.');
 const names=new Set<string>();const enc=new TextEncoder();let total=22;
 const prepared=entries.map(e=>{const parts=e.name.split('/');if(parts.some(p=>!p||p==='.'||p==='..'||/[\\:\x00-\x1f]/.test(p)))throw Error('ZIP 파일명 오류');const key=e.name.normalize('NFC').toLowerCase();if(names.has(key))throw Error('ZIP 중복 파일명: '+e.name);names.add(key);const name=enc.encode(e.name);if(name.length>65535)throw Error('ZIP 파일명 길이 초과');total+=e.blob.size+76+name.length*2;if(total>MAX_BYTES)throw Error('ZIP 총 용량 150MB 초과: 나누어 출력하세요.');return {...e,nameBytes:name};});
 const locals:BlobPart[]=[],central:BlobPart[]=[];let offset=0,centralSize=0;
 for(const e of prepared){const size=e.blob.size;const crc=crc32(new Uint8Array(await e.blob.arrayBuffer()));const n=e.nameBytes;const l=header(30,0x04034b50);l.v.setUint16(4,20,true);l.v.setUint16(6,0x800,true);l.v.setUint16(12,33,true);l.v.setUint32(14,crc,true);l.v.setUint32(18,size,true);l.v.setUint32(22,size,true);l.v.setUint16(26,n.length,true);locals.push(l.bytes,n,e.blob);
 const c=header(46,0x02014b50);c.v.setUint16(4,20,true);c.v.setUint16(6,20,true);c.v.setUint16(8,0x800,true);c.v.setUint16(14,33,true);c.v.setUint32(16,crc,true);c.v.setUint32(20,size,true);c.v.setUint32(24,size,true);c.v.setUint16(28,n.length,true);c.v.setUint32(42,offset,true);central.push(c.bytes,n);offset+=30+n.length+size;centralSize+=46+n.length;
 }
 const end=header(22,0x06054b50);end.v.setUint16(8,entries.length,true);end.v.setUint16(10,entries.length,true);end.v.setUint32(12,centralSize,true);end.v.setUint32(16,offset,true);return new Blob([...locals,...central,end.bytes],{type:'application/zip'});
}
