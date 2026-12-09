"use client";
import {useState} from "react";
import Link from "next/link";
import {pieces,categories} from "@/lib/editorial";
import {PieceGallery} from "./piece-gallery";
export function CollectionGrid(){
 const [category,setCategory]=useState("Todas");
 const [query,setQuery]=useState("");
 const matching=pieces.filter(p=>(category==="Todas"||p.category===category)&&(p.name+" "+p.category).toLocaleLowerCase("es").includes(query.trim().toLocaleLowerCase("es")));
 return <><div className="lux-controls"><div className="lux-tabs" role="group" aria-label="Categorías">{categories.map(c=><button type="button" key={c} aria-pressed={c===category} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="lux-search"><span>Buscar</span><input type="search" id="buscar-joyas" placeholder="Encontrá tu joya" value={query} onChange={e=>setQuery(e.target.value)}/></label></div><div className="lux-result">{matching.length} piezas en la colección</div><div className="lux-grid">{matching.map(p=><article className="lux-card" key={p.slug}><PieceGallery views={p.views}/><div className="lux-card-copy"><small>{p.category}</small><h3><Link href={"/pieza/"+p.slug}>{p.name}</Link></h3><p className="lux-price">{p.price ? "Gs. "+new Intl.NumberFormat("es-PY").format(p.price) : "Precio por confirmar"}</p><Link className="lux-card-link" href={"/pieza/"+p.slug}>Ver joya <span aria-hidden="true">→</span></Link></div></article>)}</div>{!matching.length&&<p className="empty-state">No hay piezas en esta selección. Probá otra categoría.</p>}</>;
}
