"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {slug:"collar-corazon", file:"collar-corazon-puesto", alt:"Fotografía real del collar Sweet Heart puesto", title:"Un detalle que enamora.", name:"Sweet Heart", eyebrow:"01 / EL ARTE DE REGALAR", copy:"Un brillo delicado para todos tus momentos.", price:"Gs. 130.000", position:"52% 58%"},
  {slug:"set-trebol-negro", file:"set-trebol-negro-puesto", alt:"Collar y aro de trébol negro puestos", title:"Elegancia que deja huella.", name:"Trèfle Noir", eyebrow:"02 / LA COLECCIÓN ESSENCE", copy:"Negro y dorado en una combinación que realza tu estilo.", price:"", position:"65% 55%"},
  {slug:"reloj-esmeralda", file:"reloj-esmeralda-puesto", alt:"Reloj de esfera verde y correa dorada en la muñeca", title:"El tiempo también brilla.", name:"Émeraude", eyebrow:"03 / DETALLES INOLVIDABLES", copy:"Una esfera verde que aporta personalidad a tu look.", price:"", position:"50% 52%"},
];

export function CampaignCarousel(){
  const [active,setActive]=useState(0);
  const [paused,setPaused]=useState(false);
  const [hover,setHover]=useState(false);
  const [focus,setFocus]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer:number|undefined;
    function stop(){if(timer!==undefined){window.clearInterval(timer);timer=undefined;}}
    function sync(){stop();if(!paused&&!hover&&!focus&&!media.matches&&!document.hidden){timer=window.setInterval(()=>setActive(i=>(i+1)%slides.length),7000);}}
    sync();
    media.addEventListener("change",sync);
    document.addEventListener("visibilitychange",sync);
    return ()=>{stop();media.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync);};
  },[paused,hover,focus]);
  function select(i:number){setActive((i+slides.length)%slides.length);setPaused(true);}
  const slide=slides[active];
  return <section className="campaign" aria-label="Joyas destacadas" aria-roledescription="carrusel"
      onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
      onFocusCapture={()=>setFocus(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false);}}>
    <div className="campaign-stage">
      <div className="campaign-photo" key={slide.file}><Image src={"/doreya-media/"+slide.file+".webp"} alt={slide.alt} fill sizes="(max-width: 700px) 100vw, 60vw" unoptimized loading={active===0?"eager":"lazy"} style={{objectPosition:slide.position}}/></div>
      <div className="campaign-copy" key={slide.slug}>
        <p className="campaign-kicker">{slide.eyebrow}</p>
        <h1>{slide.title}</h1>
        <p className="campaign-name">{slide.name}{slide.price&&<span> · {slide.price}</span>}</p>
        <p className="campaign-description">{slide.copy}</p>
        <Link className="campaign-button" href={"/pieza/"+slide.slug}>Descubrí la joya <span aria-hidden="true">→</span></Link>
        <a className="campaign-link" href="#coleccion">Ver toda la colección</a>
      </div>
    </div>
    <div className="campaign-controls">
      <div className="campaign-index" aria-live={paused?"polite":"off"}>0{active+1} <span>/ 0{slides.length}</span></div>
      <div className="campaign-dots" aria-label="Elegir campaña">{slides.map((s,i)=><button type="button" key={s.slug} aria-label={"Mostrar "+s.name} aria-pressed={active===i} onClick={()=>select(i)}><span/></button>)}</div>
      <div className="campaign-arrows"><button type="button" aria-label="Campaña anterior" onClick={()=>select(active-1)}>←</button><button type="button" className="campaign-pause" onClick={()=>setPaused(v=>!v)}>{paused?"Reproducir":"Pausar"}</button><button type="button" aria-label="Campaña siguiente" onClick={()=>select(active+1)}>→</button></div>
    </div>
  </section>;
}
