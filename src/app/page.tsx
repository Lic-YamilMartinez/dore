import Link from "next/link";
import { EditorialPhoto } from "@/components/editorial-photo";

const collection = [
  {name:"Amour",category:"Collar",description:"Cadena delicada de tono dorado con un dije luminoso.",file:"collar-corazon-detalle",alt:"Collar dorado con dije transparente de corazón sobre la piel",more:[{file:"collar-corazon-puesto",alt:"Vista frontal del collar puesto",landscape:true}]},
  {name:"Émeraude",category:"Reloj",description:"Esfera verde y detalles dorados para un look sofisticado.",file:"reloj-esmeralda-puesto",alt:"Reloj dorado de esfera verde sobre la muñeca",more:[{file:"reloj-esmeralda-detalle",alt:"Detalle de la esfera del reloj verde",landscape:false}]},
  {name:"Trèfle Noir",category:"Conjunto",description:"Collar y aros con motivo de cuatro pétalos en negro y dorado.",file:"set-trebol-negro-puesto",alt:"Collar y aro negros con bordes dorados puestos",more:[{file:"set-trebol-negro-producto",alt:"Conjunto de collar y aros sobre piedra",landscape:false}]},
  {name:"Trèfle Blanc",category:"Pulsera",description:"Motivos blancos y acabado de tono plateado.",file:"pulsera-trebol-blanca",alt:"Pulsera de cinco motivos blancos sobre tela oscura",more:[]},
  {name:"Fleur",category:"Conjunto",description:"Flores blancas con contornos dorados: collar y aros a juego.",file:"set-flor-blanca-editorial",alt:"Collar y aros de flores blancas y doradas sobre piedra",more:[{file:"set-flor-blanca-producto",alt:"Conjunto floral completo sobre tela",landscape:false},{file:"aros-flor-blanca-vertical",alt:"Aros florales en primer plano",landscape:false},{file:"aros-flor-blanca-detalle",alt:"Detalle horizontal de los aros florales",landscape:true}]},
];

export default function Home() {
  return <div className="dy-store">
    <a className="skip-link" href="#contenido">Ir al contenido</a>
    <div className="dy-announcement">DOREYA · Joyas que cuentan historias</div>
    <header className="dy-header" id="inicio">
      <Link className="dy-logo" href="/" aria-label="DOREYA, inicio"><span className="dy-monogram" aria-hidden="true">DY</span>DOREYA<small>LA DISTINCIÓN ES PERSONAL</small></Link>
      <nav aria-label="Navegación principal"><Link href="/catalogo">Tienda</Link><a href="#coleccion">Colecciones</a><a href="#regalos">Regalos</a><a href="#historia">Nuestra historia</a></nav>
      <a className="dy-header-action" href="#regalos">Encontrá tu regalo <span aria-hidden="true">↗</span></a>
    </header>
    <main id="contenido">
      <section className="dy-hero" aria-labelledby="dy-title">
        <div className="dy-hero-copy"><p className="dy-eyebrow">ESSENCE · COLECCIÓN</p><h1 id="dy-title">Tu outfit favorito está a un detalle de ser <em>perfecto.</em></h1><p>Joyas que acompañan tu esencia. Detalles para vos y para quienes hacen especial tu vida.</p><div className="dy-actions"><Link className="dy-button" href="/catalogo">Explorar joyas <span aria-hidden="true">→</span></Link><a className="dy-outline" href="#regalos">Elegir un regalo</a></div></div>
        <div className="dy-hero-image"><EditorialPhoto file="collar-corazon-puesto" landscape eager alt="Collar dorado con dije luminoso, fotografía real de la colección" /><span className="dy-image-caption">ESSENCE / DOREYA</span></div>
      </section>
      <div className="dy-values"><span>Elegancia en cada detalle</span><span>Joyas para regalar y regalarte</span><span>Una marca paraguaya</span></div>
      <section className="dy-section" id="coleccion"><div className="dy-section-head"><p className="dy-eyebrow">DESCUBRÍ ESSENCE</p><h2>Detalles que enamoran.</h2><p>Una selección de nuestras fotografías reales. Nombres editoriales provisionales; precios y disponibilidad en el catálogo una vez confirmados.</p></div>
        <div className="dy-collection">{collection.map(item=><article className="dy-card" key={item.file}><EditorialPhoto file={item.file} alt={item.alt}/><div className="dy-card-info"><p className="dy-eyebrow">{item.category}</p><h3>{item.name}</h3><p>{item.description}</p>{item.more.length>0&&<details><summary>Ver más fotografías</summary><div className="dy-gallery">{item.more.map(image=><EditorialPhoto key={image.file} {...image}/>)}</div></details>}</div></article>)}</div>
        <div className="dy-center"><Link className="dy-button" href="/catalogo">Ir al catálogo <span aria-hidden="true">→</span></Link></div>
      </section>
      <section className="dy-gifts" id="regalos"><div className="dy-gift-image"><EditorialPhoto file="set-flor-blanca-producto" alt="Conjunto de collar y aros de flores blancas con detalles dorados"/></div><div className="dy-gift-copy"><p className="dy-eyebrow">REGALÁ DOREYA</p><h2>Hay detalles que dicen más que mil palabras.</h2><p>Para celebrar un momento, sorprender a alguien especial o simplemente decir «pensé en vos».</p><div className="dy-gift-links"><Link href="/catalogo">Elegir una joya →</Link><a href="#coleccion">Ver conjuntos y accesorios →</a></div></div></section>
      <section className="dy-section dy-story" id="historia"><p className="dy-eyebrow">NUESTRA HISTORIA</p><h2>La distinción es personal.</h2><p>DOREYA une a Dorca y Yamil con el significado de doré, dorado en francés. Nuestro verde esmeralda recuerda la primera joya que marcó el comienzo de esta historia.</p></section>
    </main>
    <footer className="dy-footer"><div><span className="dy-footer-brand">DOREYA</span><p>Joyas que cuentan historias.</p></div><div><Link href="/catalogo">Catálogo</Link><a href="#regalos">Regalos</a><a href="#historia">Nosotros</a></div><p>Paraguay · Vista de desarrollo</p></footer>
  </div>;
}
