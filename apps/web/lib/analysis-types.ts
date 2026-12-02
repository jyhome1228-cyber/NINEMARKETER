export const categories=['product','brand','category','volume','feature','ingredient','target','price','option','design_request','required_copy','restriction','other'] as const;
export type Category=typeof categories[number];
export type Finding={category:Category;value:string;sourceId:string;locator:string;excerpt:string};
export type Analysis={findings:Finding[];missing:string[];conflicts:string[];warnings:string[];sources:{id:string;name:string;status:'included'|'skipped';note:string}[]};
