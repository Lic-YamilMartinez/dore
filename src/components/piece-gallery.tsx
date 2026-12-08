"use client";
import {useState} from "react";
import Image from "next/image";
import type {View} from "@/lib/editorial";
export function PieceGallery({views,large=false}:{views:View[];large?:boolean}){
 const [active,setActive]=useState(0);
 const current=views[active];
 const available=views.map((v,i)=>v.file?i:-1).filter(i=>i>=0);
 function move(step:number){const at=available.indexOf(active);setActive(available[(at+step+available.length)%available.length]);}
 return <div className={large?"pg pg-large":"pg"}>
  <div className="pg-main">
   {current.file&&<Image src={"/doreya-media/"+current.file+".webp"} alt={current.alt||current.label} fill sizes={large?"(max-width: 760px) 100vw, 55vw":"(max-width: 760px) 50vw, 25vw"} unoptimized/>}
   <span className="pg-count">{available.indexOf(active)+1} / {available.length}</span>
   {available.length>1&&<><button type="button" className="pg-prev" onClick={()=>move(-1)} aria-label="Foto anterior">‹</button><button type="button" className="pg-next" onClick={()=>move(1)} aria-label="Foto siguiente">›</button></>}
   {large&&current.file&&<a className="pg-zoom" href={"/doreya-media/"+current.file+".webp"} target="_blank" rel="noreferrer">Ampliar ↗</a>}
  </div>
  <div className="pg-thumbs" aria-label="Vistas del producto">{views.map((v,i)=>!large&&!v.file?null:<button type="button" key={i} disabled={!v.file} aria-pressed={i===active} aria-label={v.label+(v.file?"":" (pendiente)")} title={v.label+(v.file?"":" · pendiente")} onClick={()=>setActive(i)}>{v.file?<Image src={"/doreya-media/"+v.file+".webp"} alt="" fill sizes="100px" unoptimized/>:<span>—</span>}</button>)}</div>
  {large&&<p className="pg-label" aria-live="polite">{current.label} · {available.length} de 4 vistas disponibles</p>}
 </div>;
}
