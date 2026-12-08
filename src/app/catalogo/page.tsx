"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
type Product={slug:string;name:string;description:string;category:string;sku:string;price_pyg:string;stock:number};
export default function Catalog(){
 const [products,setProducts]=useState<Product[]>([]);
 const [status,setStatus]=useState("Cargando catálogo...");
 useEffect(()=>{let active=true;fetch("/api/catalog",{cache:"no-store"}).then(async r=>{if(!r.ok)throw new Error();return r.json();}).then(d=>{if(active){setProducts(d.products);setStatus(d.products.length?"":"Todavía no hay productos publicados.");}}).catch(()=>{if(active)setStatus("No pudimos cargar el catálogo.");});return()=>{active=false;};},[]);
 return <main className="section-wrap admin-shell"><header className="admin-header"><Link className="brand" href="/">DOREYA<span>SEMIJOYAS</span></Link><Link className="text-link" href="/">← Inicio</Link></header><div className="section-heading"><p className="eyebrow">La colección DOREYA</p><h1>Encontrá tu esencia.</h1><p>Catálogo conectado · vista de desarrollo. Las compras todavía no están habilitadas.</p></div><p role="status">{status}</p><div className="product-grid">{products.map(p=><article className="product-card" key={p.sku}><div className="category-art"><span className="eyebrow">DOREYA · {p.category}</span><span>Fotografía próximamente</span></div><div className="product-info"><h3>{p.name}</h3><p>{p.description}</p><p>Gs. {Number(p.price_pyg).toLocaleString("es-PY")}</p><p className="stock-label">{p.stock?"Disponible":"Agotado"}</p></div></article>)}</div></main>;
}
