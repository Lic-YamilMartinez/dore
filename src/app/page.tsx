import Link from "next/link";
import {EditorialPhoto} from "@/components/editorial-photo";
import {CampaignCarousel} from "@/components/campaign-carousel";
import {CollectionGrid} from "@/components/collection-grid";
import {LuxuryHeader,LuxuryFooter} from "@/components/luxury-shell";
export default function Home(){return <div className="lux"><a className="skip-link" href="#coleccion">Ir a las joyas</a><LuxuryHeader/><main>
<CampaignCarousel/>
<section className="lux-content" id="coleccion"><div className="lux-section-title"><div><p className="lux-kicker">THE ESSENCE EDIT</p><h2>Elegí tu próxima joya.</h2></div><p>Descubrí cada pieza y sus detalles.</p></div><CollectionGrid/><p className="lux-note">Colección en preparación. Consultá cada ficha para conocer sus características. La compra online aún no está habilitada.</p></section>
<section className="lux-gift" id="regalos"><div className="lux-gift-photo"><EditorialPhoto file="set-flor-blanca-editorial" alt="Conjunto de flores blancas y doradas"/></div><div><p className="lux-kicker">EL ARTE DE REGALAR</p><h2>Hay detalles que dicen más.</h2><p>Encontrá una pieza para celebrar, sorprender o simplemente decir «pensé en vos».</p><a className="lux-btn lux-btn-light" href="#coleccion">Elegir un regalo →</a></div></section>
<section className="lux-story" id="historia"><p className="lux-kicker">NUESTRA ESENCIA</p><h2>La distinción es personal.</h2><p>DOREYA nace del amor por los detalles y de una historia que comenzó con una esmeralda.</p><Link className="lux-under" href="/catalogo">Explorar catálogo conectado →</Link></section></main><LuxuryFooter/></div>}
