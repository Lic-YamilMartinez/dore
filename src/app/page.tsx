"use client";

import { useState } from "react";

const categories = [
  { name: "Aros", number: "01", kind: "earrings", description: "Pequeños detalles, grandes momentos." },
  { name: "Collares", number: "02", kind: "necklace", description: "Una expresión de tu esencia." },
  { name: "Pulseras", number: "03", kind: "bracelet", description: "Elegancia que te acompaña." },
  { name: "Anillos", number: "04", kind: "ring", description: "Tu estilo, en cada gesto." },
] as const;

type JewelKind = (typeof categories)[number]["kind"];

function Jewel({ kind }: { kind: JewelKind }) {
  return (
    <svg viewBox="0 0 180 160" className="jewel" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      {kind === "earrings" && <>
        <ellipse cx="63" cy="85" rx="23" ry="36" transform="rotate(-15 63 85)" />
        <ellipse cx="118" cy="85" rx="23" ry="36" transform="rotate(15 118 85)" />
        <circle cx="54" cy="48" r="3" /><circle cx="127" cy="48" r="3" />
      </>}
      {kind === "necklace" && <>
        <path d="M40 28 C38 80 62 105 90 113 C118 105 142 80 140 28" />
        <path d="M44 28 C44 76 65 101 90 109 C115 101 136 76 136 28" />
        <path d="M90 110 L103 126 L90 140 L77 126 Z" />
      </>}
      {kind === "bracelet" && <>
        <ellipse cx="90" cy="82" rx="62" ry="34" transform="rotate(-22 90 82)" />
        <ellipse cx="90" cy="82" rx="56" ry="28" transform="rotate(-22 90 82)" />
        <circle cx="114" cy="110" r="7" />
      </>}
      {kind === "ring" && <>
        <ellipse cx="90" cy="94" rx="38" ry="32" />
        <ellipse cx="90" cy="94" rx="33" ry="27" />
        <path d="M71 62 L80 48 H100 L109 62 L90 75 Z M71 62 H109 M80 48 L90 75 L100 48" />
      </>}
    </svg>
  );
}

const products = [
  { id: "demo-01", kind: "earrings", name: "Aros Aura", price: 59000 },
  { id: "demo-02", kind: "necklace", name: "Collar Éclat", price: 89000 },
  { id: "demo-03", kind: "bracelet", name: "Pulsera Lumière", price: 69000 },
  { id: "demo-04", kind: "ring", name: "Anillo Esencia", price: 49000 },
  { id: "demo-05", kind: "earrings", name: "Aros Celeste", price: 79000 },
  { id: "demo-06", kind: "necklace", name: "Collar Amélie", price: 99000 },
] as const;

const MIN_ORDER = 100000;
const money = (value: number) => "Gs. " + new Intl.NumberFormat("es-PY").format(value);

export default function Home() {
  const [filter, setFilter] = useState<JewelKind | "all">("all");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [message, setMessage] = useState("");
  const selected = products.filter((p) => (filter === "all" || p.kind === filter) && p.name.toLocaleLowerCase("es").includes(query.trim().toLocaleLowerCase("es")));
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const total = products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0);
  function changeQuantity(id: string, change: number) {
    setCart((previous) => {
      const next = { ...previous };
      const qty = Math.max(0, (next[id] || 0) + change);
      if (qty === 0) delete next[id];
      else next[id] = qty;
      return next;
    });
    setMessage(change > 0 ? "Producto agregado a tu bolsa de prueba." : "Bolsa de prueba actualizada.");
  }
  return (
    <>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <div className="announcement">DORÉ · Semijoyas en Paraguay · Próximamente</div>
      <header className="site-header" id="inicio">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="DORÉ, inicio">DORÉ<span>SEMIJOYAS</span></a>
          <nav aria-label="Navegación principal">
            <a href="#inicio">Inicio</a>
            <a href="#colecciones">Colecciones</a><a href="#catalogo">Tienda</a>
            <a href="#nosotros">Nosotros</a>
          </nav>
          <a className="header-note bag-link" href="#bolsa" aria-label={`Bolsa de prueba, ${count} productos`}>Bolsa <span>{count}</span></a>
        </div>
      </header>
      <main id="contenido">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Una nueva forma de brillar</p>
            <h1 id="hero-title">Elegancia en<br />cada <em>detalle.</em></h1>
            <p className="hero-description">Semijoyas para realzar tu esencia y acompañarte en los momentos que hacen especial cada día.</p>
            <a className="primary-button" href="#colecciones">Explorar colecciones <span aria-hidden="true">↗</span></a>
            <p className="preview-note">Vista previa de nuestra colección de lanzamiento.</p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-frame"><div className="art-mark">D</div><Jewel kind="necklace" /><span>01 / LA ESENCIA</span></div>
          </div>
        </section>
        <section className="collections section-wrap" id="colecciones" aria-labelledby="collections-title">
          <div className="section-heading">
            <p className="eyebrow">El arte de los detalles</p>
            <h2 id="collections-title">Encontrá tu esencia</h2>
            <p>Cuatro universos de estilo. Muy pronto, nuestra selección de semijoyas.</p>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <article className="category-card" key={category.kind}>
                <div className={`category-art category-${category.kind}`}>
                  <span className="category-number">{category.number}</span>
                  <Jewel kind={category.kind} />
                </div>
                <h3><a href="#catalogo" onClick={() => { setFilter(category.kind); setQuery(""); }}>{category.name} <span aria-hidden="true">↗</span></a></h3>
                <p>{category.description}</p>
              </article>
            ))}
          </div>
          <p className="preview-note collection-note">Ilustraciones conceptuales. Las fotografías y los productos reales se incorporarán en el catálogo.</p>
        </section>
        <section className="section-wrap shop" id="catalogo" aria-labelledby="shop-title">
          <div className="section-heading">
            <p className="eyebrow">Selección DORÉ</p>
            <h2 id="shop-title">Tus próximos favoritos</h2>
            <p>Catálogo demostrativo · nombres, precios e ilustraciones de prueba.</p>
          </div>
          <div className="shop-controls">
            <div className="filters" role="group" aria-label="Filtrar por categoría">
              <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>Todas</button>
              {categories.map((c) => <button type="button" key={c.kind} aria-pressed={filter === c.kind} onClick={() => setFilter(c.kind)}>{c.name}</button>)}
            </div>
            <label className="search-label">Buscar producto<input type="search" placeholder="Ej. Collar" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
          </div>
          <div className="product-grid">
            {selected.map((p) => <article className="product-card" key={p.id}>
              <div className={`category-art category-${p.kind}`}><span className="category-number">DEMO</span><Jewel kind={p.kind} /></div>
              <div className="product-info"><h3>{p.name}</h3><p>{money(p.price)}</p><button type="button" className="add-button" onClick={() => changeQuantity(p.id, 1)}>Agregar a la bolsa <span aria-hidden="true">+</span></button></div>
            </article>)}
          </div>
          {selected.length === 0 && <p className="empty-state">No encontramos productos. Probá con otra búsqueda.</p>}
          <p className="live-message" role="status">{message}</p>
        </section>
        <section className="bag-section" id="bolsa" aria-labelledby="bag-title">
          <div className="section-wrap bag-inner">
            <div><p className="eyebrow">Tu selección</p><h2 id="bag-title">Mi bolsa</h2><p>Simulación de compra. Pedido mínimo: {money(MIN_ORDER)}.</p><a className="text-link" href="#catalogo">Seguir explorando →</a></div>
            <div className="bag-summary">
              {count === 0 && <p>Tu bolsa está vacía.</p>}
              {products.filter((p) => cart[p.id]).map((p) => <div className="bag-row" key={p.id}>
                <div><strong>{p.name}</strong><div>{money(p.price * cart[p.id])}</div></div>
                <div className="quantity"><button type="button" aria-label={`Quitar una unidad de ${p.name}`} onClick={() => changeQuantity(p.id, -1)}>−</button><span>{cart[p.id]}</span><button type="button" aria-label={`Agregar una unidad de ${p.name}`} onClick={() => changeQuantity(p.id, 1)}>+</button></div>
              </div>)}
              <div className="bag-total"><strong>Subtotal</strong><strong>{money(total)}</strong></div>
              <progress value={Math.min(total, MIN_ORDER)} max={MIN_ORDER} aria-label="Progreso hacia el pedido mínimo" />
              <p role="status">{total < MIN_ORDER ? `Te faltan ${money(MIN_ORDER - total)} para alcanzar el mínimo.` : "¡Alcanzaste el mínimo de compra!"}</p>
              <button type="button" className="add-button" disabled>Checkout próximamente</button>
              <p className="preview-note">No se realizan pedidos ni cobros reales. La bolsa se reinicia al recargar.</p>
            </div>
          </div>
        </section>
        <section className="story" id="nosotros" aria-labelledby="story-title">
          <div className="section-wrap story-inner">
            <div><p className="eyebrow">Nuestra esencia</p><h2 id="story-title">La elegancia<br />es <em>tuya.</em></h2></div>
            <div><p>DORÉ nace con la intención de celebrar la individualidad, a través de semijoyas que complementan tu estilo sin perder la sencillez.</p><p>Una marca paraguaya que encuentra belleza en los pequeños detalles.</p><a className="text-link" href="#colecciones">Conocé nuestras colecciones <span aria-hidden="true">→</span></a></div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a className="brand" href="#inicio" aria-label="DORÉ, volver al inicio">DORÉ<span>SEMIJOYAS</span></a>
          <p>Diseñada para acompañar tu esencia.</p>
          <p>© 2026 DORÉ · Paraguay</p>
        </div>
      </footer>
    </>
  );
}
