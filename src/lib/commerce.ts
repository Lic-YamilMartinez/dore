export const MIN_ORDER = 100000;
export const TARGET_MARGIN = 0.55;
export const products = [
  { id: "demo-01", kind: "earrings", name: "Aros Aura", price: 59000, cost: 25000, stock: 8 },
  { id: "demo-02", kind: "necklace", name: "Collar Éclat", price: 89000, cost: 39000, stock: 5 },
  { id: "demo-03", kind: "bracelet", name: "Pulsera Lumière", price: 69000, cost: 30000, stock: 7 },
  { id: "demo-04", kind: "ring", name: "Anillo Esencia", price: 49000, cost: 22000, stock: 4 },
  { id: "demo-05", kind: "earrings", name: "Aros Celeste", price: 79000, cost: 36000, stock: 6 },
  { id: "demo-06", kind: "necklace", name: "Collar Amélie", price: 99000, cost: 42000, stock: 3 },
] as const;
export const money = (value: number) => "Gs. " + new Intl.NumberFormat("es-PY").format(value);
export type Cart = Record<string, number>;
export type DemoOrder = { id: string; createdAt: string; lines: { id: string; quantity: number; name: string; price: number; cost: number }[]; total: number; cost: number; status: "simulado" };
export type DemoState = { cart: Cart; orders: DemoOrder[] };
export function stockAvailable(id: string, orders: DemoOrder[]) {
  const stock = products.find(p => p.id === id)?.stock ?? 0;
  return Math.max(0, stock - orders.reduce((sum, order) => sum + order.lines.filter(l => l.id === id).reduce((n,l) => n + l.quantity, 0), 0));
}
export function cartTotal(cart: Cart) {
  return products.reduce((sum,p) => sum + p.price * (cart[p.id] || 0),0);
}
export function createDemoOrder(state: DemoState): DemoOrder {
  const lines = products.filter(p => state.cart[p.id] > 0).map(p => ({id:p.id, name:p.name, price:p.price, cost:p.cost, quantity:state.cart[p.id]}));
  if (!lines.length || lines.some(l => !Number.isSafeInteger(l.quantity) || l.quantity > stockAvailable(l.id,state.orders))) throw new Error("Revisá la disponibilidad de productos.");
  const total = lines.reduce((sum,l) => sum+l.price*l.quantity,0);
  if (total < MIN_ORDER) throw new Error("El pedido no alcanza el mínimo.");
  return {id: "DEMO-" + crypto.randomUUID(), createdAt: new Date().toISOString(), lines, total, cost:lines.reduce((sum,l)=>sum+l.cost*l.quantity,0), status:"simulado"};
}
