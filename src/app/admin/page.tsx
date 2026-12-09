"use client";
import Link from "next/link";
import { useDemoStore, updateDemoStore } from "@/lib/demo-store";
import { products, money, stockAvailable, TARGET_MARGIN } from "@/lib/commerce";

export default function Admin() {
  const {orders} = useDemoStore();
  const revenue = orders.reduce((s,o)=>s+o.total,0);
  const cost = orders.reduce((s,o)=>s+o.cost,0);
  const margin = revenue ? (revenue-cost)/revenue : 0;
  const percent = (n:number) => (n*100).toFixed(1)+"%";
  return <main className="section-wrap admin-shell">
    <header className="admin-header"><Link className="brand" href="/">DOREYA<span>BUSINESS CENTER</span></Link><Link className="text-link" href="/">← Volver a la tienda</Link></header>
    <p className="eyebrow">Administración · entorno demostrativo</p>
    <h1>Tu negocio, en detalle.</h1>
    <Link className="primary-button" href="/admin/productos">Administrar productos en PostgreSQL →</Link><p className="admin-warning">Panel de prueba sin autenticación. Solo muestra datos ficticios de este navegador. No utilizar para información real.</p>
    <div className="admin-kpis">
      {[["Ventas simuladas",money(revenue)],["Pedidos",String(orders.length)],["Margen bruto",revenue ? percent(margin) : "—"],["Ticket promedio",orders.length ? money(Math.round(revenue/orders.length)) : "—"]].map(([label,value])=><article key={label}><p>{label}</p><strong>{value}</strong></article>)}
    </div>
    <section className="admin-section"><h2>Inventario y rentabilidad</h2><p>Margen objetivo: {percent(TARGET_MARGIN)}. Costos y stock de ejemplo; no incluye gastos de publicidad, envío ni impuestos.</p>
      <div className="table-scroll"><table><thead><tr><th>Producto</th><th>Costo</th><th>Precio</th><th>Margen</th><th>Stock demo</th></tr></thead><tbody>
      {products.map(p=>{const m=(p.price-p.cost)/p.price;return <tr key={p.id}><td>{p.name}</td><td>{money(p.cost)}</td><td>{money(p.price)}</td><td className={m<TARGET_MARGIN?"margin-alert":"margin-ok"}>{percent(m)}</td><td>{stockAvailable(p.id,orders)}</td></tr>})}
      </tbody></table></div>
    </section>
    <section className="admin-section"><h2>Pedidos simulados</h2><p>Los pedidos confirmados desde la tienda aparecen aquí en el mismo navegador.</p>
      {orders.length===0 ? <p className="empty-state">Aún no hay pedidos de prueba.</p> : <div className="table-scroll"><table><thead><tr><th>Referencia</th><th>Fecha</th><th>Unidades</th><th>Subtotal</th><th>Estado</th></tr></thead><tbody>{orders.map(o=><tr key={o.id}><td title={o.id}>{o.id.slice(0,13)}</td><td>{new Date(o.createdAt).toLocaleString("es-PY")}</td><td>{o.lines.reduce((s,l)=>s+l.quantity,0)}</td><td>{money(o.total)}</td><td>Simulado</td></tr>)}</tbody></table></div>}
      <button type="button" className="reset-demo" onClick={()=>{if(window.confirm("¿Eliminar todos los pedidos y la bolsa de prueba de este navegador?")) updateDemoStore(()=>({cart:{},orders:[]}));}}>Restablecer datos de prueba</button>
    </section>
  </main>;
}
