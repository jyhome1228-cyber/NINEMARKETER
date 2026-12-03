export const SCHEMA_VERSION = '1.0.0' as const;
export type Evidence = { sourceId: string; locator: string; excerpt: string };
export type Fact<T> = { value: T | null; status: 'verified' | 'unconfirmed' | 'conflict'; evidence: Evidence[] };
export type Product = { name: Fact<string>; brand: Fact<string>; category: Fact<string>; benefits: Fact<string>[]; options: { id: string; label: string; quantity: number; priceKRW: Fact<number> }[] };
export type Asset = { id: string; kind: 'product' | 'logo' | 'background' | 'reference' | 'gift'; storagePath: string; width: number; height: number; locked: boolean };
export type TextRun = {start:number;end:number;color?:string;weight?:400|500|600|700|800};
export type Bounds = { x:number; y:number; width:number; height:number };
export type DesignNode = {id:string; name:string; bounds:Bounds} & (
 {kind:'frame'; children:DesignNode[]; background?:string; layout?:'vertical'|'horizontal'|'absolute'; gap?:number} |
 {kind:'text'; text:string; fontFamily:string; fontSize:number; fontWeight:number; color:string; align?:'left'|'center'|'right'; lineHeight?:number; decoration?:'line-through'; runs?:TextRun[]} |
 {kind:'image'; assetId:string; fit:'contain'|'cover'; locked:boolean} |
 {kind:'rectangle'; fill:string} |
 {kind:'svg'; svg:string}
);
export type DesignDocument = {schemaVersion:typeof SCHEMA_VERSION; id:string; name:string; assets:Asset[]; root:DesignNode};
export type Project = {id:string; ownerId:string; name:string; product:Product; documents:DesignDocument[]};

export * from './campaign';

export * from './presets';

export * from './feed-engine';

export * from './detail-engine';

export * from './typography';

export * from './editor';
