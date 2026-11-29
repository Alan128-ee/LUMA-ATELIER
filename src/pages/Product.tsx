import{useMemo,useState}from'react';
import{ArrowLeft,Heart,ShoppingBag}from'lucide-react';
import{Link,useNavigate,useParams,useSearchParams}from'react-router-dom';
import{getProductBySlug,productShipping}from'../data/catalog';
import{money}from'../utils/format';
import{Quantity}from'../components/Quantity';
import{useStore}from'../context/StoreContext';
import{NotFound}from'./NotFound';
import type{ProductImage}from'../types';
const tabs=['Details','Materials','Dimensions','Shipping']as const;type Tab=typeof tabs[number];

export function ProductPage(){
 const{slug}=useParams(),product=getProductBySlug(slug??''),nav=useNavigate(),[params,setParams]=useSearchParams(),{add,favorites,toggleFavorite,notify}=useStore();
 const requested=params.get('color'),requestedColor=product?.colors.find(c=>c.id===requested&&c.id!=='warm-grey');
 const[color,setColor]=useState(requestedColor?.id??product?.colors.find(c=>c.id!=='warm-grey')?.id??''),[image,setImage]=useState(0),[quantity,setQuantity]=useState(1),[tab,setTab]=useState<Tab>('Details');
 const chosen=product?.colors.find(c=>c.id===color)??product?.colors[0];
 const gallery=useMemo<ProductImage[]>(()=>chosen?[chosen.image??product!.images[0],...(chosen.gallery??[])]:[],[chosen,product]);
 if(!product||!chosen)return<NotFound/>;
 const changeColor=(id:string)=>{setColor(id);setImage(0);setParams({color:id},{replace:true})};
 return <main className="product-page section">
  <button className="back mobile" onClick={()=>history.length>1?nav(-1):nav('/shop')}><ArrowLeft/> Back</button>
  <nav className="breadcrumbs desktop" aria-label="Breadcrumb"><Link to="/shop">Shop</Link><span>/</span><Link to={`/shop?category=${product.category}`}>{product.category}</Link><span>/</span><span aria-current="page">{product.name}</span></nav>
  <div className="product-layout"><div className={`gallery ${gallery.length===1?'gallery-single':''}`}>{gallery.length>1&&<div className="thumbnails desktop">{gallery.map((item,i)=><button key={`${item.src}${i}`} aria-label={`Show ${item.label??`image ${i+1}`}`} aria-current={image===i?'true':undefined} onClick={()=>setImage(i)}><img src={item.src} alt="" draggable={false}/></button>)}</div>}<div className="main-media"><img key={gallery[image]?.src??gallery[0].src} className="main-image" src={gallery[image]?.src??gallery[0].src} alt={gallery[image]?.alt??gallery[0].alt} draggable={false}/>{gallery.length>1&&<div className="dots mobile">{gallery.map((_,i)=><button key={i} aria-label={`Show image ${i+1}`} aria-current={image===i?'true':undefined} onClick={()=>setImage(i)}/>)}</div>}</div></div>
  <section className="product-info"><div className="title-row"><h1>{product.name}</h1><button className="icon mobile" aria-label="Save for later" aria-pressed={favorites.includes(product.id)} onClick={()=>toggleFavorite(product.id)}><Heart fill={favorites.includes(product.id)?'currentColor':'none'}/></button></div><p className="price">{money.format(product.price)}</p><p>{product.description}</p>
  <div className="option"><strong>Color: </strong>{chosen.name}<div className="swatches">{product.colors.filter(c=>c.id!=='warm-grey').map(c=><button key={c.id} style={{background:c.hex}} aria-label={c.name} aria-pressed={color===c.id} onClick={()=>changeColor(c.id)}/>)}</div></div>
  <div className="option quantity-option"><strong>Quantity</strong><Quantity value={quantity} onChange={setQuantity}/></div>
  <button className="button wide add-button" onClick={()=>{const n=add({productId:product.id,colorId:chosen.id,quantity});notify(n?`${n} ${product.name}${n>1?'s':''} added to your cart.`:'This item is already at the maximum quantity.')}}>Add to cart <ShoppingBag/></button>
  <button className="save desktop" aria-pressed={favorites.includes(product.id)} onClick={()=>toggleFavorite(product.id)}><Heart fill={favorites.includes(product.id)?'currentColor':'none'}/> {favorites.includes(product.id)?'Saved for later':'Save for later'}</button></section></div>
  <section className="product-tabs"><div role="tablist" aria-label="Product information">{tabs.map(x=><button role="tab" aria-selected={tab===x} key={x} onClick={()=>setTab(x)}>{x}</button>)}</div>
   <div className="tab-content">{tab==='Details'&&<><p>{product.details}</p><img src={chosen.image?.src??product.images[0].src} alt={`${product.name} in ${chosen.name}`}/></>}{tab==='Materials'&&<div className="materials-tab"><p>{product.materialText}</p><div className="material-grid">{chosen.materialImages?.map(item=><figure key={item.src}><img src={item.src} alt={item.alt} loading="lazy"/><figcaption>{item.label}{item.kind==='illustrative'&&<small>Illustrative material sample</small>}</figcaption></figure>)}</div></div>}{tab==='Dimensions'&&<div><p>{product.dimensions}</p><p className="muted">Illustrative dimensions for this demo; not manufacturer specifications.</p></div>}{tab==='Shipping'&&<p>{productShipping}</p>}</div>
  </section>
 </main>
}
