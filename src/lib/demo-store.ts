"use client";
import { useSyncExternalStore } from "react";
import { products, stockAvailable, type DemoState } from "./commerce";
const KEY = "dore-demo-v1";
const EVENT = "dore-demo-change";
const EMPTY: DemoState = {cart:{}, orders:[]};
let cached = EMPTY;
let rawCache: string | null = null;
let memoryOnly = false;
function snapshot(): DemoState {
  if (memoryOnly) return cached;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === rawCache) return cached;
    const data = raw ? JSON.parse(raw) : EMPTY;
    const orders = Array.isArray(data.orders) ? data.orders.filter((o: DemoState["orders"][number]) => o && typeof o.id === "string" && typeof o.createdAt === "string" && Array.isArray(o.lines) && o.lines.every(l=>l && products.some(p=>p.id===l.id) && Number.isSafeInteger(l.quantity) && l.quantity>0 && Number.isSafeInteger(l.price) && Number.isSafeInteger(l.cost)) && Number.isSafeInteger(o.total) && Number.isSafeInteger(o.cost) && o.status==="simulado") : [];
    const cart = Object.fromEntries(products.map(p => [p.id,Math.min(stockAvailable(p.id,orders),Math.max(0,Number.isSafeInteger(data.cart?.[p.id]) ? data.cart[p.id] : 0))]).filter(([,q])=>Number(q)>0));
    cached = { cart, orders };
    rawCache = raw;
  } catch { memoryOnly = true; }
  return cached;
}
function subscribe(callback: () => void) {
  window.addEventListener(EVENT,callback);
  window.addEventListener("storage",callback);
  return () => { window.removeEventListener(EVENT,callback); window.removeEventListener("storage",callback); };
}
export function useDemoStore() { return useSyncExternalStore(subscribe,snapshot,()=>EMPTY); }
export function updateDemoStore(updater: (state: DemoState) => DemoState) {
  const next = updater(snapshot());
  cached = next;
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(KEY,raw);
    rawCache = raw;
  } catch { memoryOnly = true; }
  window.dispatchEvent(new Event(EVENT));
}
