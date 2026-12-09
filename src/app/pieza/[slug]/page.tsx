import Link from "next/link";
import {notFound} from "next/navigation";
import {pieces} from "@/lib/editorial";
import {PieceGallery} from "@/components/piece-gallery";
import {LuxuryHeader,LuxuryFooter} from "@/components/luxury-shell";
export function generateStaticParams(){return pieces.map(p=>({slug:p.slug}));}
export default async function PiecePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const piece=pieces.find(p=>p.slug===slug);
 if(!piece)notFound();
 return <div className="lux"><LuxuryHeader/><main className="lux-content"><nav aria-label="Ruta" className="lux-breadcrumb"><Link href="/">Inicio</Link><span> / </span><Link href="/#coleccion">Colección</Link><span> / {piece.name}</span></nav><section className="lux-detail"><PieceGallery views={piece.views} large/><div className="lux-detail-copy"><p className="lux-kicker">ESSENCE · {piece.category}</p><h1>{piece.name}</h1><p>{piece.description}</p><p className="lux-detail-price">{piece.price ? "Gs. "+new Intl.NumberFormat("es-PY").format(piece.price) : "Precio por confirmar"}</p>{piece.includes&&<p className="lux-note">Incluye: {piece.includes}.</p>}<p className="lux-note">Disponibilidad por confirmar.</p><Link className="lux-btn" href="/catalogo">Ver catálogo comercial →</Link><p className="lux-note">Esta ficha es editorial. La compra aún no está habilitada.</p><details><summary>Materiales y medidas</summary><p>{piece.material ? "Material: "+piece.material+"." : "Material pendiente de confirmación."}{piece.stones ? " Piedras: "+piece.stones+"." : ""} Medidas pendientes de confirmación.</p></details><details><summary>Cuidados de tu joya</summary><p>Los cuidados específicos se informarán junto con el material confirmado.</p></details><details><summary>Envíos y regalos</summary><p>Las condiciones de entrega y presentación se confirmarán antes del lanzamiento.</p></details><Link className="lux-under" href="/#coleccion">← Seguir explorando</Link></div></section></main><LuxuryFooter/></div>;
}
