import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function GET(request: NextRequest) {
  const category=request.nextUrl.searchParams.get("categoria") || "";
  try {
    const result=await db().query("SELECT p.slug,p.name,p.description,c.name AS category,v.sku,v.price_pyg::text,v.stock FROM products p JOIN categories c ON c.id=p.category_id JOIN product_variants v ON v.product_id=p.id WHERE p.active AND c.active AND v.active AND ($1='' OR c.slug=$1) ORDER BY p.id DESC LIMIT 500",[category]);
    return NextResponse.json({products:result.rows},{headers:{"Cache-Control":"no-store"}});
  } catch {return NextResponse.json({error:"Catálogo no disponible."},{status:503,headers:{"Cache-Control":"no-store"}});}
}
