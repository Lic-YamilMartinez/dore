import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

const COOKIE = "dore_admin";
const TTL = 60 * 60 * 8;
function key() {
  const value = process.env.DORE_SESSION_SECRET;
  return value && value.length >= 32 ? value : null;
}
function equal(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x,y);
}
export function configured() {
  return Boolean(key() && (process.env.DORE_ADMIN_PASSWORD?.length ?? 0) >= 16);
}
export function passwordMatches(password: string) {
  const expected = process.env.DORE_ADMIN_PASSWORD;
  return configured() && Boolean(expected && equal(password,expected));
}
function sign(payload: string) {
  const secret = key();
  return secret ? createHmac("sha256",secret).update(payload).digest("hex") : "";
}
export function authorized(request: NextRequest) {
  if (!configured()) return false;
  const token = request.cookies.get(COOKIE)?.value || "";
  const [expiry,signature,...extra] = token.split(".");
  return extra.length === 0 && Boolean(signature) && /^\d+$/.test(expiry) && Number(expiry) > Date.now() && equal(signature,sign(expiry));
}
export function sameOrigin(request: NextRequest) {
  return request.headers.get("origin") === request.nextUrl.origin;
}
export function session(response: NextResponse, logout = false) {
  const expiry = String(Date.now()+TTL*1000);
  response.cookies.set(COOKIE,logout ? "" : expiry+"."+sign(expiry),{
    httpOnly:true, sameSite:"strict", secure:process.env.DORE_COOKIE_SECURE==="true", path:"/", maxAge:logout ? 0 : TTL,
  });
  return response;
}
