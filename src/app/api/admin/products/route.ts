import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { authorized, configured, passwordMatches, sameOrigin, session } from "@/lib/admin-auth";

const reply = (body: unknown, status=200) => NextResponse.json(body,{status,headers:{"Cache-Control":"no-store"}});
const attempts = {count:0,until:0};
function text(value: unknown, max: number) { return typeof value==="string" && value.trim().length<=max ? value.trim() : ""; }
function integer(value: unknown, min: number, max: number) { return typeof value==="number" && Number.isSafeInteger(value) && value>=min && value<=max; }
export async function GET(request: NextRequest) {
  if (!authorized(request)) return reply({error:"Iniciá sesión."},401);
  try {
    const [categories,items,settings] = await Promise.all([
      db().query("SELECT id::text,name FROM categories WHERE active ORDER BY name"),
      db().query("SELECT p.id::text,p.name,p.slug,p.description,p.category_id::text,p.active,v.id::text AS variant_id,v.sku,v.cost_pyg::text,v.price_pyg::text,v.stock FROM products p JOIN product_variants v ON v.product_id=p.id ORDER BY p.id DESC LIMIT 500"),
      db().query("SELECT min_order_pyg::text,target_margin::text FROM store_settings WHERE id=1")
    ]);
    return reply({categories:categories.rows,products:items.rows,settings:settings.rows[0]});
  } catch { return reply({error:"No se pudo consultar PostgreSQL."},503); }
}
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return reply({error:"Origen no permitido."},403);
  let body;
  try { body=await request.json(); } catch { return reply({error:"Solicitud inválida."},400); }
  if (!body || typeof body!=="object") return reply({error:"Solicitud inválida."},400);
  if (body.action==="login") {
    if (!configured()) return reply({error:"Configurá las credenciales locales."},503);
    if(Date.now()>attempts.until){attempts.count=0;attempts.until=Date.now()+60000;}
    if(attempts.count>=8) return reply({error:"Demasiados intentos. Probá en un minuto."},429);
    if(!passwordMatches(text(body.password,512))){attempts.count++;return reply({error:"Contraseña incorrecta."},401);}
    attempts.count=0;
    return session(reply({ok:true}));
  }
  if (body.action==="logout") return session(reply({ok:true}),true);
  if (!authorized(request)) return reply({error:"Iniciá sesión."},401);
  if (body.action!=="save") return reply({error:"Acción inválida."},400);
  const name=text(body.name,120), slug=text(body.slug,120), sku=text(body.sku,60), description=text(body.description,2000);
  const category=text(body.category_id,20), id=text(body.id,20), variant=text(body.variant_id,20);
  if(!name||!sku||! /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)||! /^\d+$/.test(category)||!integer(body.price,1,1000000000)||!integer(body.cost,0,1000000000)||!integer(body.stock,0,1000000)||typeof body.active!=="boolean"||(id&&(!/^\d+$/.test(id)||!/^\d+$/.test(variant)))) return reply({error:"Revisá los campos obligatorios y los importes."},400);
  try {
    const client=await db().connect();
    try {
      await client.query("BEGIN");
      if(id){
        const locked=await client.query("SELECT stock FROM product_variants WHERE id=$1 AND product_id=$2 FOR UPDATE",[variant,id]);
        if(!locked.rowCount){await client.query("ROLLBACK");return reply({error:"Producto no encontrado."},404);}
        await client.query("UPDATE products SET name=$1,slug=$2,description=$3,category_id=$4,active=$5,updated_at=now() WHERE id=$6",[name,slug,description,category,body.active,id]);
        await client.query("UPDATE product_variants SET sku=$1,cost_pyg=$2,price_pyg=$3,stock=$4 WHERE id=$5",[sku,body.cost,body.price,body.stock,variant]);
        const delta=body.stock-locked.rows[0].stock;
        if(delta) await client.query("INSERT INTO inventory_movements(variant_id,quantity_delta,reason) VALUES($1,$2,'adjustment')",[variant,delta]);
      } else {
        const p=await client.query("INSERT INTO products(category_id,slug,name,description,active) VALUES($1,$2,$3,$4,$5) RETURNING id",[category,slug,name,description,body.active]);
        const v=await client.query("INSERT INTO product_variants(product_id,sku,cost_pyg,price_pyg,stock) VALUES($1,$2,$3,$4,$5) RETURNING id",[p.rows[0].id,sku,body.cost,body.price,body.stock]);
        if(body.stock) await client.query("INSERT INTO inventory_movements(variant_id,quantity_delta,reason) VALUES($1,$2,'purchase')",[v.rows[0].id,body.stock]);
      }
      await client.query("COMMIT");
      return reply({ok:true});
    } catch(error) {
      await client.query("ROLLBACK");
      if((error as {code?:string}).code==="23505") return reply({error:"El SKU o el identificador web ya existe."},409);
      throw error;
    } finally {client.release();}
  } catch {return reply({error:"No se pudo guardar el producto."},503);}
}
