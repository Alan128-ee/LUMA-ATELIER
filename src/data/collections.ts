export interface CollectionItem{productId:string;colorId:string}
export interface CuratedCollection{slug:string;name:string;description:string;cover:string;coverAlt:string;items:CollectionItem[]}
const image=(path:string)=>`${import.meta.env.BASE_URL}images/${path}`;
export const curatedCollections:CuratedCollection[]=[
 {slug:'light-beige',name:'Light Beige',description:'A warm, versatile palette for bright, serene spaces.',cover:image('hero-main.png'),coverAlt:'Light Beige Cove chair in a warm interior',items:[{productId:'cove',colorId:'light-beige'},{productId:'vale',colorId:'sand'},{productId:'horizon',colorId:'ivory'},{productId:'riven',colorId:'natural-oak'},{productId:'toma',colorId:'brass'},{productId:'vase',colorId:'clay'},{productId:'books',colorId:'linen'}]},
 {slug:'olive',name:'Olive',description:'A natural, grounding palette inspired by nature.',cover:image('refresh_v2/vale-olive.webp'),coverAlt:'Vale sofa in Olive',items:[{productId:'cove',colorId:'olive'},{productId:'vale',colorId:'olive'},{productId:'plant',colorId:'green'}]},
 {slug:'charcoal-grey',name:'Charcoal Grey',description:'A deep, sophisticated palette with modern appeal.',cover:image('refresh_v2/vale-charcoal-grey.webp'),coverAlt:'Vale sofa in Charcoal Grey',items:[{productId:'cove',colorId:'charcoal-grey'},{productId:'vale',colorId:'charcoal-grey'},{productId:'ora',colorId:'black'},{productId:'riven',colorId:'walnut'}]},
];
