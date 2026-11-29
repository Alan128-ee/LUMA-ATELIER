export type Category='Chairs'|'Tables'|'Sofas'|'Lighting'|'Decor';
export type Material='Wood'|'Metal'|'Fabric'|'Leather'|'Glass'|'Ceramic'|'Stone'|'Paper'|'Plant';
export interface ProductImage{src:string;alt:string;label?:string;kind?:'product'|'detail'|'illustrative'}
export interface ColorVariant{id:string;name:string;hex:string;image?:ProductImage;gallery?:ProductImage[];materialImages?:ProductImage[];note?:string}
export interface Product{id:string;slug:string;name:string;category:Category;price:number;searchKeywords:string[];description:string;materials:Material[];materialText:string;colors:ColorVariant[];images:ProductImage[];details:string;dimensions:string;featured?:boolean}
export interface CartItem{productId:string;colorId:string;quantity:number}
export type SortOrder='popular'|'price-asc'|'price-desc';
