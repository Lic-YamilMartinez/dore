"use client";
import { useEffect,useState, type FormEvent } from "react";
import Link from "next/link";
type Row={id:string;variant_id:string;name:string;slug:string;sku:string;description:string;category_id:string;cost_pyg:string;price_pyg:string;stock:number;active:boolean};
type Data={categories:{id:string;name:string}[];products:Row[];settings:{target_margin:string;min_order_pyg:string}};
const blank={id:"",variant_id:"",name:"",slug:"",sku:"",description:"",category_id:"",cost:"",price:"",stock:"0",active:false};
const gs=(value:number)=>"Gs. "+value.toLocaleString("es-PY");
export default function ProductsAdmin(){
  const [data,setData]=useState<Data|null>(null);
  const [password,setPassword]=useState("");
  const [form,setForm]=useState(blank);
  const [message,setMessage]=useState("");
  const [loading,setLoading]=useState(true);
  const [busy,setBusy]=useState(false);
  async function load(){
    try {const res=await fetch("/api/admin/products",{cache:"no-store"});if(res.ok)setData(await res.json());else{setData(null);if(res.status!==401)setMessage("No se pudo conectar con PostgreSQL.");}}
    catch{setMessage("Error de conexión.");}finally{setLoading(false);}
  }
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/admin/products", { cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const result: Data | null = res.ok ? await res.json() : null;
        if (controller.signal.aborted) return;
        setData(result);
        if (!res.ok && res.status !== 401) {
          setMessage("No se pudo conectar con PostgreSQL.");
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setMessage("Error de conexión.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);
  async function send(body:object){
    const res=await fetch("/api/admin/products",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    const result=await res.json();
    if(!res.ok)throw new Error(result.error||"Error de operación.");
  }
  async function login(e:FormEvent){e.preventDefault();setBusy(true);setMessage("");try{await send({action:"login",password});setPassword("");await load();}catch(e){setMessage((e as Error).message);}finally{setBusy(false);}}
  async function save(e:FormEvent){e.preventDefault();setBusy(true);setMessage("");try{await send({...form,action:"save",cost:Number(form.cost),price:Number(form.price),stock:Number(form.stock)});setForm(blank);await load();setMessage("Producto guardado correctamente.");}catch(e){setMessage((e as Error).message);}finally{setBusy(false);}}
  async function logout(){setBusy(true);try{await send({action:"logout"});setData(null);setForm(blank);setMessage("");}catch(e){setMessage((e as Error).message);}finally{setBusy(false);}}
  const margin=Number(form.price)>0?(Number(form.price)-Number(form.cost))/Number(form.price):null;
  return <main className="section-wrap admin-shell"><header className="admin-header"><Link className="brand" href="/">DOREYA<span>BUSINESS CENTER</span></Link><Link className="text-link" href="/catalogo">Ver catálogo conectado →</Link></header><p className="eyebrow">Administración local</p><h1>Productos e inventario.</h1><p className="admin-warning">Entorno de desarrollo. No publicar ni utilizar datos de clientes reales.</p><p role="status">{message}</p>
  {loading?<p>Cargando...</p>:!data?<form className="manage-form" onSubmit={login}><h2>Ingresar</h2><label>Contraseña de administración<input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="add-button" disabled={busy}>Ingresar</button></form>:<>
  <div className="manage-toolbar"><p>{data.products.length} variantes · Margen objetivo: {(Number(data.settings.target_margin)*100).toFixed(0)}%</p><button className="reset-demo" disabled={busy} onClick={logout}>Cerrar sesión</button></div>
  <form className="manage-form" onSubmit={save}><h2>{form.id?"Editar producto":"Nuevo producto"}</h2><div className="manage-grid">
  {([["name","Nombre"],["slug","Identificador web (ej. aros-aura)"],["sku","SKU"]] as const).map(([key,label])=><label key={key}>{label}<input required value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/></label>)}
  <label>Categoría<select required value={form.category_id} onChange={e=>setForm({...form,category_id:e.target.value})}><option value="">Seleccionar</option>{data.categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
  {([["cost","Costo en Gs."],["price","Precio en Gs."],["stock","Stock"]] as const).map(([key,label])=><label key={key}>{label}<input type="number" min={key==="price"?1:0} step="1" required value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/></label>)}
  <label>Descripción<textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
  </div><p>Margen bruto: {margin===null?"—":(margin*100).toFixed(1)+"%"} · Precio sugerido: {gs(Math.ceil(Number(form.cost)/(1-Number(data.settings.target_margin))))}</p>
  <label className="manage-check"><input type="checkbox" checked={form.active} onChange={e=>setForm({...form,active:e.target.checked})}/> Publicar en catálogo conectado</label>
  <button className="add-button" disabled={busy}>Guardar producto</button><button type="button" className="reset-demo" onClick={()=>setForm(blank)}>Limpiar formulario</button></form>
  <section className="admin-section"><h2>Productos registrados</h2><div className="table-scroll"><table><thead><tr><th>SKU</th><th>Producto</th><th>Costo</th><th>Precio</th><th>Stock</th><th>Estado</th><th>Acción</th></tr></thead><tbody>{data.products.map(p=><tr key={p.variant_id}><td>{p.sku}</td><td>{p.name}</td><td>{gs(Number(p.cost_pyg))}</td><td>{gs(Number(p.price_pyg))}</td><td>{p.stock}</td><td>{p.active?"Publicado":"Borrador"}</td><td><button type="button" onClick={()=>{setForm({...p,cost:p.cost_pyg,price:p.price_pyg,stock:String(p.stock)});window.scrollTo({top:0,behavior:"smooth"});}}>Editar</button></td></tr>)}</tbody></table></div>{!data.products.length&&<p>No hay productos registrados.</p>}</section></>}
  </main>;
}
