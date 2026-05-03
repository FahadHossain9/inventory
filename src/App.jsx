import React, { useState, useMemo, useEffect } from "react";
import {
  LayoutDashboard, Package, ArrowLeftRight, ShoppingCart, Truck,
  Warehouse, BarChart3, Settings, Search, Bell, ChevronDown,
  TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, XCircle,
  Plus, Filter, Download, MoreHorizontal, Edit3, Trash2, Eye,
  ArrowUpRight, ArrowDownRight, Box, DollarSign, Layers, Activity,
  MapPin, Phone, Mail, Star, Clock, Calendar, ChevronRight, X,
  ArrowUp, ArrowDown, Tag, Boxes, Save,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

// ============================================================================
// DEMO DATA
// ============================================================================

const PRODUCTS = [
  { id: "SKU-1001", name: "Aurelia Wireless Headphones", category: "Electronics", supplier: "NorthWave Audio", warehouse: "WH-01 Brooklyn", stock: 142, reorder: 50, price: 249.00, cost: 142.50, status: "active", updated: "2026-04-29", sold30d: 87 },
  { id: "SKU-1002", name: "Meridian Mechanical Keyboard", category: "Electronics", supplier: "KeyForge Co.", warehouse: "WH-01 Brooklyn", stock: 28, reorder: 30, price: 189.00, cost: 96.20, status: "active", updated: "2026-04-30", sold30d: 54 },
  { id: "SKU-1003", name: "Halcyon Linen Shirt — Ivory", category: "Apparel", supplier: "Lyon Textile House", warehouse: "WH-02 Newark", stock: 0, reorder: 25, price: 128.00, cost: 47.00, status: "active", updated: "2026-05-01", sold30d: 41 },
  { id: "SKU-1004", name: "Kobu Cast Iron Skillet 12\"", category: "Home Goods", supplier: "Ironforge & Co.", warehouse: "WH-03 Chicago", stock: 87, reorder: 40, price: 89.00, cost: 38.40, status: "active", updated: "2026-04-27", sold30d: 33 },
  { id: "SKU-1005", name: "Solène Cold Brew Concentrate", category: "Food & Beverage", supplier: "Arbor Roasters", warehouse: "WH-04 Atlanta", stock: 312, reorder: 100, price: 18.50, cost: 7.20, status: "active", updated: "2026-05-02", sold30d: 198 },
  { id: "SKU-1006", name: "Pell & Drake Leather Notebook", category: "Office Supplies", supplier: "Argentum Paper Mill", warehouse: "WH-01 Brooklyn", stock: 64, reorder: 35, price: 42.00, cost: 14.10, status: "active", updated: "2026-04-28", sold30d: 71 },
  { id: "SKU-1007", name: "Ferrum Pour-Over Kettle", category: "Home Goods", supplier: "Ironforge & Co.", warehouse: "WH-03 Chicago", stock: 19, reorder: 25, price: 78.00, cost: 31.40, status: "active", updated: "2026-04-30", sold30d: 22 },
  { id: "SKU-1008", name: "Sable Merino Crew — Charcoal", category: "Apparel", supplier: "Lyon Textile House", warehouse: "WH-02 Newark", stock: 156, reorder: 60, price: 145.00, cost: 58.00, status: "active", updated: "2026-04-26", sold30d: 38 },
  { id: "SKU-1009", name: "Verra Smart Desk Lamp", category: "Electronics", supplier: "NorthWave Audio", warehouse: "WH-01 Brooklyn", stock: 73, reorder: 40, price: 119.00, cost: 49.80, status: "active", updated: "2026-04-29", sold30d: 29 },
  { id: "SKU-1010", name: "Boreal Hand Cream — Cedar", category: "Home Goods", supplier: "Hemlock Apothecary", warehouse: "WH-04 Atlanta", stock: 4, reorder: 50, price: 32.00, cost: 9.50, status: "active", updated: "2026-05-02", sold30d: 112 },
  { id: "SKU-1011", name: "Atlas Field Tote — Olive", category: "Apparel", supplier: "Carrack Goods", warehouse: "WH-02 Newark", stock: 92, reorder: 35, price: 168.00, cost: 64.20, status: "active", updated: "2026-04-25", sold30d: 27 },
  { id: "SKU-1012", name: "Nimbus Espresso Beans 1kg", category: "Food & Beverage", supplier: "Arbor Roasters", warehouse: "WH-04 Atlanta", stock: 218, reorder: 80, price: 28.00, cost: 11.20, status: "active", updated: "2026-05-01", sold30d: 156 },
  { id: "SKU-1013", name: "Heron Ceramic Mug Set", category: "Home Goods", supplier: "Kiln & Clay Studio", warehouse: "WH-03 Chicago", stock: 45, reorder: 30, price: 56.00, cost: 21.00, status: "active", updated: "2026-04-28", sold30d: 19 },
  { id: "SKU-1014", name: "Marlow Fountain Pen", category: "Office Supplies", supplier: "Argentum Paper Mill", warehouse: "WH-01 Brooklyn", stock: 31, reorder: 20, price: 95.00, cost: 36.50, status: "active", updated: "2026-04-30", sold30d: 14 },
  { id: "SKU-1015", name: "Cresta Wool Blanket", category: "Home Goods", supplier: "Lyon Textile House", warehouse: "WH-02 Newark", stock: 12, reorder: 15, price: 215.00, cost: 88.00, status: "active", updated: "2026-04-29", sold30d: 9 },
  { id: "SKU-1016", name: "Praxis USB-C Hub 8-in-1", category: "Electronics", supplier: "KeyForge Co.", warehouse: "WH-01 Brooklyn", stock: 184, reorder: 60, price: 79.00, cost: 28.40, status: "active", updated: "2026-04-27", sold30d: 96 },
  { id: "SKU-1017", name: "Olema Olive Oil 500ml", category: "Food & Beverage", supplier: "Verde Provisions", warehouse: "WH-04 Atlanta", stock: 0, reorder: 60, price: 36.00, cost: 14.50, status: "active", updated: "2026-05-02", sold30d: 67 },
  { id: "SKU-1018", name: "Kestrel Travel Backpack", category: "Apparel", supplier: "Carrack Goods", warehouse: "WH-02 Newark", stock: 58, reorder: 25, price: 220.00, cost: 87.00, status: "active", updated: "2026-04-26", sold30d: 21 },
  { id: "SKU-1019", name: "Onyx Desk Mat — Walnut", category: "Office Supplies", supplier: "Argentum Paper Mill", warehouse: "WH-01 Brooklyn", stock: 117, reorder: 40, price: 64.00, cost: 22.80, status: "active", updated: "2026-04-28", sold30d: 34 },
  { id: "SKU-1020", name: "Cobalt Glass Carafe 1L", category: "Home Goods", supplier: "Kiln & Clay Studio", warehouse: "WH-03 Chicago", stock: 67, reorder: 30, price: 48.00, cost: 17.60, status: "active", updated: "2026-04-29", sold30d: 25 },
  { id: "SKU-1021", name: "Lumen Wireless Charger Pad", category: "Electronics", supplier: "NorthWave Audio", warehouse: "WH-01 Brooklyn", stock: 26, reorder: 30, price: 49.00, cost: 17.20, status: "active", updated: "2026-04-30", sold30d: 48 },
  { id: "SKU-1022", name: "Bramble Honey Jar 250g", category: "Food & Beverage", supplier: "Verde Provisions", warehouse: "WH-04 Atlanta", stock: 89, reorder: 50, price: 22.00, cost: 8.40, status: "active", updated: "2026-05-01", sold30d: 53 },
  { id: "SKU-1023", name: "Alder Bath Towel Set", category: "Home Goods", supplier: "Lyon Textile House", warehouse: "WH-02 Newark", stock: 38, reorder: 30, price: 110.00, cost: 42.00, status: "active", updated: "2026-04-25", sold30d: 17 },
  { id: "SKU-1024", name: "Nordica Beanie — Slate", category: "Apparel", supplier: "Lyon Textile House", warehouse: "WH-02 Newark", stock: 7, reorder: 25, price: 58.00, cost: 19.50, status: "active", updated: "2026-04-29", sold30d: 31 },
  { id: "SKU-1025", name: "Quill Letterpress Card Set", category: "Office Supplies", supplier: "Argentum Paper Mill", warehouse: "WH-01 Brooklyn", stock: 142, reorder: 50, price: 24.00, cost: 7.80, status: "active", updated: "2026-04-28", sold30d: 42 },
  { id: "SKU-1026", name: "Vega Bluetooth Speaker", category: "Electronics", supplier: "NorthWave Audio", warehouse: "WH-01 Brooklyn", stock: 51, reorder: 25, price: 159.00, cost: 64.30, status: "active", updated: "2026-04-27", sold30d: 26 },
  { id: "SKU-1027", name: "Tessera Soap Bar — Lavender", category: "Home Goods", supplier: "Hemlock Apothecary", warehouse: "WH-04 Atlanta", stock: 234, reorder: 80, price: 14.00, cost: 4.20, status: "active", updated: "2026-05-02", sold30d: 121 },
  { id: "SKU-1028", name: "Riggs Canvas Apron", category: "Apparel", supplier: "Carrack Goods", warehouse: "WH-02 Newark", stock: 22, reorder: 20, price: 72.00, cost: 26.40, status: "active", updated: "2026-04-26", sold30d: 13 },
];

const SUPPLIERS = [
  { id: "SUP-01", name: "NorthWave Audio", contact: "Iliana Werner", email: "iliana@northwave.io", phone: "+1 718 555 0142", country: "United States", products: 4, totalSpend: 184320, rating: 4.8, leadTime: "5-7 days", lastOrder: "2026-04-22" },
  { id: "SUP-02", name: "Lyon Textile House", contact: "Émile Carrère", email: "e.carrere@lyontextile.fr", phone: "+33 4 72 55 18 90", country: "France", products: 4, totalSpend: 296140, rating: 4.9, leadTime: "10-14 days", lastOrder: "2026-04-18" },
  { id: "SUP-03", name: "Ironforge & Co.", contact: "Brendan Holcombe", email: "b.holcombe@ironforge.co", phone: "+1 312 555 0207", country: "United States", products: 2, totalSpend: 91450, rating: 4.6, leadTime: "7-10 days", lastOrder: "2026-04-25" },
  { id: "SUP-04", name: "Arbor Roasters", contact: "Sasha Lindqvist", email: "sasha@arborroasters.com", phone: "+1 404 555 0188", country: "United States", products: 2, totalSpend: 67200, rating: 4.7, leadTime: "3-5 days", lastOrder: "2026-04-30" },
  { id: "SUP-05", name: "Argentum Paper Mill", contact: "Margot Halverson", email: "m.halverson@argentum.co", phone: "+1 718 555 0394", country: "United States", products: 4, totalSpend: 78900, rating: 4.5, leadTime: "5-8 days", lastOrder: "2026-04-21" },
  { id: "SUP-06", name: "Carrack Goods", contact: "Theo Marchetti", email: "theo@carrack.goods", phone: "+39 02 555 0461", country: "Italy", products: 3, totalSpend: 142800, rating: 4.8, leadTime: "12-16 days", lastOrder: "2026-04-15" },
  { id: "SUP-07", name: "Kiln & Clay Studio", contact: "Aoife Brennan", email: "aoife@kilnandclay.com", phone: "+1 312 555 0517", country: "United States", products: 2, totalSpend: 38600, rating: 4.4, leadTime: "8-12 days", lastOrder: "2026-04-19" },
  { id: "SUP-08", name: "Hemlock Apothecary", contact: "Dr. Yuki Tanaka", email: "yuki@hemlockapoth.co", phone: "+1 404 555 0623", country: "United States", products: 2, totalSpend: 52400, rating: 4.9, leadTime: "4-6 days", lastOrder: "2026-04-28" },
  { id: "SUP-09", name: "KeyForge Co.", contact: "Lucas Penrose", email: "lucas@keyforge.co", phone: "+1 718 555 0758", country: "United States", products: 2, totalSpend: 96700, rating: 4.7, leadTime: "6-9 days", lastOrder: "2026-04-23" },
  { id: "SUP-10", name: "Verde Provisions", contact: "Olivia Costas", email: "olivia@verdeprov.com", phone: "+34 91 555 0892", country: "Spain", products: 2, totalSpend: 41200, rating: 4.6, leadTime: "9-13 days", lastOrder: "2026-04-26" },
];

const WAREHOUSES = [
  { id: "WH-01", name: "Brooklyn Distribution Center", city: "Brooklyn, NY", capacity: 12000, used: 8420, products: 11, value: 487300, manager: "Renata Vasquez" },
  { id: "WH-02", name: "Newark Apparel Hub", city: "Newark, NJ", capacity: 8000, used: 4180, products: 7, value: 312800, manager: "Marcus Holloway" },
  { id: "WH-03", name: "Chicago Hardware Depot", city: "Chicago, IL", capacity: 6500, used: 2340, products: 4, value: 96400, manager: "Priya Ramaswamy" },
  { id: "WH-04", name: "Atlanta Provisions Annex", city: "Atlanta, GA", capacity: 5500, used: 3970, products: 6, value: 124700, manager: "Desmond Whitlock" },
];

const MOVEMENTS = [
  { id: "MV-9821", type: "in", sku: "SKU-1005", product: "Solène Cold Brew Concentrate", qty: 240, ref: "PO-2204", warehouse: "WH-04", user: "Desmond W.", time: "2026-05-02 14:23" },
  { id: "MV-9820", type: "out", sku: "SKU-1010", product: "Boreal Hand Cream — Cedar", qty: 18, ref: "SO-7711", warehouse: "WH-04", user: "system", time: "2026-05-02 13:51" },
  { id: "MV-9819", type: "out", sku: "SKU-1027", product: "Tessera Soap Bar — Lavender", qty: 32, ref: "SO-7710", warehouse: "WH-04", user: "system", time: "2026-05-02 12:08" },
  { id: "MV-9818", type: "adjust", sku: "SKU-1015", product: "Cresta Wool Blanket", qty: -2, ref: "ADJ-441", warehouse: "WH-02", user: "Marcus H.", time: "2026-05-02 11:14" },
  { id: "MV-9817", type: "in", sku: "SKU-1012", product: "Nimbus Espresso Beans 1kg", qty: 150, ref: "PO-2203", warehouse: "WH-04", user: "Desmond W.", time: "2026-05-02 09:42" },
  { id: "MV-9816", type: "out", sku: "SKU-1002", product: "Meridian Mechanical Keyboard", qty: 8, ref: "SO-7709", warehouse: "WH-01", user: "system", time: "2026-05-01 17:30" },
  { id: "MV-9815", type: "out", sku: "SKU-1016", product: "Praxis USB-C Hub 8-in-1", qty: 14, ref: "SO-7708", warehouse: "WH-01", user: "system", time: "2026-05-01 16:18" },
  { id: "MV-9814", type: "in", sku: "SKU-1006", product: "Pell & Drake Leather Notebook", qty: 60, ref: "PO-2202", warehouse: "WH-01", user: "Renata V.", time: "2026-05-01 13:55" },
  { id: "MV-9813", type: "out", sku: "SKU-1003", product: "Halcyon Linen Shirt — Ivory", qty: 12, ref: "SO-7707", warehouse: "WH-02", user: "system", time: "2026-05-01 11:24" },
  { id: "MV-9812", type: "transfer", sku: "SKU-1019", product: "Onyx Desk Mat — Walnut", qty: 25, ref: "TR-118", warehouse: "WH-01 → WH-02", user: "Renata V.", time: "2026-05-01 10:02" },
];

const PURCHASE_ORDERS = [
  { id: "PO-2204", supplier: "Arbor Roasters", items: 2, total: 8640, status: "received", created: "2026-04-25", expected: "2026-05-02" },
  { id: "PO-2203", supplier: "Arbor Roasters", items: 1, total: 1680, status: "received", created: "2026-04-24", expected: "2026-05-02" },
  { id: "PO-2202", supplier: "Argentum Paper Mill", items: 3, total: 4380, status: "received", created: "2026-04-23", expected: "2026-05-01" },
  { id: "PO-2201", supplier: "Lyon Textile House", items: 4, total: 18920, status: "in-transit", created: "2026-04-18", expected: "2026-05-08" },
  { id: "PO-2200", supplier: "NorthWave Audio", items: 3, total: 12640, status: "in-transit", created: "2026-04-22", expected: "2026-05-05" },
  { id: "PO-2199", supplier: "Carrack Goods", items: 2, total: 7320, status: "pending", created: "2026-04-30", expected: "2026-05-15" },
  { id: "PO-2198", supplier: "Hemlock Apothecary", items: 2, total: 3140, status: "pending", created: "2026-05-01", expected: "2026-05-09" },
  { id: "PO-2197", supplier: "Ironforge & Co.", items: 2, total: 5840, status: "draft", created: "2026-05-02", expected: "—" },
];

const SALES_ORDERS = [
  { id: "SO-7711", customer: "Hammond & Sage Boutique", items: 4, total: 1284, status: "shipped", channel: "Wholesale", date: "2026-05-02" },
  { id: "SO-7710", customer: "The Garden Shop, Austin", items: 6, total: 892, status: "shipped", channel: "Wholesale", date: "2026-05-02" },
  { id: "SO-7709", customer: "Direct — direct.web", items: 2, total: 378, status: "processing", channel: "DTC", date: "2026-05-01" },
  { id: "SO-7708", customer: "Maker's Row LLC", items: 3, total: 1106, status: "shipped", channel: "Wholesale", date: "2026-05-01" },
  { id: "SO-7707", customer: "Direct — direct.web", items: 1, total: 1536, status: "shipped", channel: "DTC", date: "2026-05-01" },
  { id: "SO-7706", customer: "Folio Concept Store", items: 5, total: 2240, status: "delivered", channel: "Wholesale", date: "2026-04-30" },
  { id: "SO-7705", customer: "Direct — direct.web", items: 1, total: 249, status: "delivered", channel: "DTC", date: "2026-04-30" },
  { id: "SO-7704", customer: "Ember & Oak Café", items: 8, total: 1680, status: "delivered", channel: "Wholesale", date: "2026-04-29" },
];

const STOCK_TREND = [
  { day: "Apr 26", inbound: 320, outbound: 248, net: 72 },
  { day: "Apr 27", inbound: 180, outbound: 312, net: -132 },
  { day: "Apr 28", inbound: 410, outbound: 287, net: 123 },
  { day: "Apr 29", inbound: 220, outbound: 341, net: -121 },
  { day: "Apr 30", inbound: 380, outbound: 298, net: 82 },
  { day: "May 1", inbound: 290, outbound: 376, net: -86 },
  { day: "May 2", inbound: 450, outbound: 412, net: 38 },
];

const REVENUE_TREND = [
  { month: "Nov", revenue: 184200, cost: 78600 },
  { month: "Dec", revenue: 247800, cost: 102400 },
  { month: "Jan", revenue: 198400, cost: 84200 },
  { month: "Feb", revenue: 221600, cost: 91800 },
  { month: "Mar", revenue: 268900, cost: 108300 },
  { month: "Apr", revenue: 294700, cost: 118900 },
];

const CATEGORY_BREAKDOWN = [
  { name: "Electronics", value: 6, fill: "#1a1a1a" },
  { name: "Apparel", value: 6, fill: "#b8862f" },
  { name: "Home Goods", value: 8, fill: "#6b5d4f" },
  { name: "Food & Beverage", value: 4, fill: "#a89178" },
  { name: "Office Supplies", value: 4, fill: "#3a3530" },
];

// ============================================================================
// HELPERS
// ============================================================================

const fmtMoney = (n) => "$" + Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtMoneyShort = (n) => n >= 1000 ? "$" + (n / 1000).toFixed(1) + "k" : "$" + Number(n || 0).toFixed(0);

const getStockStatus = (p) => {
  if (p.stock === 0) return { label: "out", tone: "critical" };
  if (p.stock < p.reorder) return { label: "low", tone: "warning" };
  return { label: "healthy", tone: "ok" };
};

const todayStr = () => new Date().toISOString().slice(0, 10);
const nowStamp = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const nextId = (list, prefix, padLen = 4) => {
  const re = new RegExp("^" + prefix + "-?(\\d+)$");
  const nums = list
    .map((x) => {
      const m = re.exec(String(x.id || ""));
      return m ? parseInt(m[1], 10) : 0;
    })
    .filter(Boolean);
  const max = nums.length ? Math.max(...nums) : 0;
  return `${prefix}-${String(max + 1).padStart(padLen, "0")}`;
};

const csvEscape = (v) => {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const downloadCsv = (filename, headers, rows) => {
  const csv = [headers.join(","), ...rows.map((r) => r.map(csvEscape).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

// ============================================================================
// SHARED UI ATOMS
// ============================================================================

const StatusPill = ({ tone, children }) => {
  const tones = {
    ok: "bg-emerald-50 text-emerald-800 border-emerald-200",
    warning: "bg-amber-50 text-amber-900 border-amber-300",
    critical: "bg-rose-50 text-rose-800 border-rose-200",
    info: "bg-stone-100 text-stone-800 border-stone-300",
    accent: "bg-[#fbf3df] text-[#7a5a1a] border-[#e6d2a4]",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] font-mono border ${tones[tone] || tones.info}`}>
      {children}
    </span>
  );
};

const SectionLabel = ({ children, accessory }) => (
  <div className="flex items-end justify-between mb-4 pb-2 border-b border-stone-300">
    <h3 className="text-[10px] uppercase tracking-[0.2em] font-mono text-stone-500">{children}</h3>
    {accessory}
  </div>
);

// ============================================================================
// FORM / MODAL ATOMS
// ============================================================================

const Modal = ({ open, onClose, title, eyebrow, size = "md", children, footer }) => {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => e.key === "Escape" && onClose && onClose();
    document.addEventListener("keydown", onEsc);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onEsc);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  if (!open) return null;
  const widths = { sm: "max-w-md", md: "max-w-2xl", lg: "max-w-4xl", xl: "max-w-5xl" };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm" onMouseDown={onClose}>
      <div
        className={`bg-white border border-stone-300 w-full ${widths[size] || widths.md} max-h-[92vh] flex flex-col shadow-2xl`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-4 border-b border-stone-300 flex items-start justify-between gap-4">
          <div>
            {eyebrow && <div className="text-[10px] uppercase tracking-[0.2em] font-mono text-stone-500">{eyebrow}</div>}
            <h2 className="font-serif text-[22px] text-stone-900 tracking-tight mt-0.5" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>{title}</h2>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-stone-100 -mr-1.5 -mt-1.5" aria-label="Close">
            <X className="w-4 h-4 text-stone-600" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
        {footer && <footer className="px-6 py-3 border-t border-stone-300 bg-stone-50 flex justify-end gap-2">{footer}</footer>}
      </div>
    </div>
  );
};

const Field = ({ label, children, hint, required, className = "" }) => (
  <label className={`block ${className}`}>
    <span className="text-[10px] uppercase tracking-[0.18em] font-mono text-stone-600 font-medium block mb-1.5">
      {label}
      {required && <span className="text-rose-600 ml-1">*</span>}
    </span>
    {children}
    {hint && <span className="text-[11px] text-stone-500 mt-1 block">{hint}</span>}
  </label>
);

const inputCls = "w-full px-3 py-2 text-[13px] border border-stone-300 bg-white focus:outline-none focus:border-stone-700 focus:ring-1 focus:ring-stone-700 font-sans disabled:bg-stone-50 disabled:text-stone-600";

const Input = ({ className = "", ...rest }) => (
  <input {...rest} className={`${inputCls} ${className}`} />
);
const NumberInput = ({ className = "", ...rest }) => (
  <input type="number" {...rest} className={`${inputCls} font-mono ${className}`} />
);
const Textarea = ({ className = "", rows = 3, ...rest }) => (
  <textarea rows={rows} {...rest} className={`${inputCls} ${className}`} />
);
const Select = ({ className = "", children, ...rest }) => (
  <select {...rest} className={`${inputCls} ${className}`}>{children}</select>
);

const Btn = ({ variant = "primary", className = "", children, ...rest }) => {
  const styles = {
    primary: "bg-stone-900 text-stone-50 hover:bg-stone-700 border border-stone-900",
    secondary: "border border-stone-300 bg-white text-stone-700 hover:bg-stone-50",
    danger: "border border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100",
    accent: "bg-[#d4a437] text-stone-900 hover:bg-[#b8862f] border border-[#d4a437]",
  };
  return (
    <button {...rest} className={`px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
};

const IconBtn = ({ tone = "neutral", title, onClick, children }) => {
  const tones = {
    neutral: "hover:bg-stone-200 text-stone-600",
    danger: "hover:bg-rose-100 hover:text-rose-700 text-stone-600",
    accent: "hover:bg-[#fbf3df] hover:text-[#7a5a1a] text-stone-600",
  };
  return (
    <button onClick={onClick} title={title} className={`p-1 ${tones[tone]} transition-colors`} type="button">
      {children}
    </button>
  );
};

const Confirm = ({ open, onClose, onConfirm, title = "Confirm", message, confirmLabel = "Confirm", danger = false }) => (
  <Modal
    open={open}
    onClose={onClose}
    title={title}
    eyebrow={danger ? "Destructive action" : "Confirm"}
    size="sm"
    footer={
      <>
        <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
        <Btn variant={danger ? "danger" : "primary"} onClick={onConfirm}>{confirmLabel}</Btn>
      </>
    }
  >
    <p className="text-[13px] text-stone-700 leading-relaxed">{message}</p>
  </Modal>
);

const Toast = ({ toast }) => {
  if (!toast) return null;
  const tones = {
    ok: "bg-emerald-600 text-white",
    warning: "bg-amber-500 text-stone-900",
    info: "bg-stone-900 text-stone-50",
    danger: "bg-rose-600 text-white",
  };
  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <div className={`px-4 py-2.5 text-[13px] font-medium shadow-lg border border-black/10 ${tones[toast.tone] || tones.info}`}>
        {toast.msg}
      </div>
    </div>
  );
};

// Display row for read-only views (k/v pair)
const KV = ({ label, children, mono }) => (
  <div>
    <div className="text-[10px] uppercase tracking-[0.18em] font-mono text-stone-500">{label}</div>
    <div className={`text-[13px] text-stone-900 mt-1 ${mono ? "font-mono" : ""}`}>{children ?? "—"}</div>
  </div>
);

// ============================================================================
// SIDEBAR
// ============================================================================

const Sidebar = ({ active, setActive }) => {
  const items = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "movements", label: "Movements", icon: ArrowLeftRight },
    { id: "purchases", label: "Purchase Orders", icon: ShoppingCart },
    { id: "sales", label: "Sales Orders", icon: Truck },
    { id: "suppliers", label: "Suppliers", icon: Boxes },
    { id: "warehouses", label: "Warehouses", icon: Warehouse },
    { id: "reports", label: "Reports", icon: BarChart3 },
  ];

  return (
    <aside className="w-60 bg-[#1a1a1a] text-stone-300 flex flex-col h-screen sticky top-0">
      <div className="px-6 py-7 border-b border-stone-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-[#d4a437] flex items-center justify-center">
            <Box className="w-4 h-4 text-[#1a1a1a]" strokeWidth={2.5} />
          </div>
          <div>
            <div className="font-serif text-[17px] text-stone-100 leading-none tracking-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }}>Halcyon</div>
            <div className="text-[9px] uppercase tracking-[0.2em] text-stone-500 mt-1 font-mono">Inventory · v4.2</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
        <div className="px-3 mb-2 text-[9px] uppercase tracking-[0.2em] text-stone-600 font-mono">Workspace</div>
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 text-[13px] transition-all relative group ${
                isActive
                  ? "bg-stone-800 text-stone-50"
                  : "text-stone-400 hover:bg-stone-900 hover:text-stone-200"
              }`}
            >
              {isActive && <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#d4a437]" />}
              <Icon className="w-[15px] h-[15px]" strokeWidth={1.75} />
              <span className="font-medium tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-stone-800">
        <div className="bg-stone-900 border border-stone-800 p-3">
          <div className="text-[9px] uppercase tracking-[0.18em] text-[#d4a437] font-mono mb-1">System Health</div>
          <div className="flex items-center gap-2 mt-1.5">
            <div className="relative">
              <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              <div className="absolute inset-0 w-2 h-2 bg-emerald-400 rounded-full animate-ping opacity-60" />
            </div>
            <span className="text-[11px] text-stone-300">All services nominal</span>
          </div>
          <div className="text-[10px] text-stone-500 mt-2 font-mono">Synced 2 min ago</div>
        </div>

        <button onClick={() => setActive("settings")} className="w-full flex items-center gap-3 px-3 py-2 mt-3 text-[13px] text-stone-400 hover:text-stone-200">
          <Settings className="w-[15px] h-[15px]" strokeWidth={1.75} />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
};

// ============================================================================
// TOPBAR
// ============================================================================

const Topbar = ({ title, eyebrow }) => (
  <header className="bg-[#faf8f3] border-b border-stone-300 px-8 py-5 flex items-center justify-between sticky top-0 z-10">
    <div>
      <div className="text-[10px] uppercase tracking-[0.22em] font-mono text-stone-500">{eyebrow}</div>
      <h1 className="font-serif text-[28px] text-stone-900 leading-tight mt-0.5 tracking-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>{title}</h1>
    </div>

    <div className="flex items-center gap-3">
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" strokeWidth={1.75} />
        <input
          type="text"
          placeholder="Search SKU, product, supplier…"
          className="bg-white border border-stone-300 pl-9 pr-4 py-2 w-72 text-[13px] focus:outline-none focus:border-[#d4a437] focus:ring-1 focus:ring-[#d4a437] font-sans placeholder:text-stone-400"
        />
        <kbd className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-mono text-stone-400 border border-stone-300 px-1.5 py-0.5 bg-stone-50">⌘K</kbd>
      </div>

      <button className="relative w-9 h-9 border border-stone-300 bg-white hover:bg-stone-50 flex items-center justify-center">
        <Bell className="w-4 h-4 text-stone-700" strokeWidth={1.75} />
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#d4a437] rounded-full" />
      </button>

      <div className="flex items-center gap-2.5 pl-3 border-l border-stone-300">
        <div className="w-8 h-8 bg-gradient-to-br from-[#d4a437] to-[#8c6a1a] flex items-center justify-center text-[11px] font-mono font-semibold text-white">RV</div>
        <div className="leading-tight">
          <div className="text-[12px] font-medium text-stone-900">Renata Vasquez</div>
          <div className="text-[10px] text-stone-500 font-mono uppercase tracking-wider">Operations Lead</div>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-stone-500" />
      </div>
    </div>
  </header>
);

// ============================================================================
// DASHBOARD
// ============================================================================

const KpiCard = ({ label, value, delta, deltaType, sub, icon: Icon, accent }) => (
  <div className="bg-white border border-stone-300 p-5 relative overflow-hidden group hover:border-stone-400 transition-colors">
    <div className="absolute top-0 right-0 w-24 h-24 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
      <Icon className="w-full h-full" strokeWidth={1} />
    </div>
    <div className="flex items-start justify-between mb-3">
      <div className="text-[10px] uppercase tracking-[0.18em] font-mono text-stone-500">{label}</div>
      {accent && <div className="w-1.5 h-1.5 bg-[#d4a437] rounded-full" />}
    </div>
    <div className="font-serif text-[34px] text-stone-900 leading-none tracking-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>
      {value}
    </div>
    <div className="flex items-center gap-2 mt-3">
      <span className={`inline-flex items-center gap-0.5 text-[11px] font-mono font-semibold ${
        deltaType === "up" ? "text-emerald-700" : deltaType === "down" ? "text-rose-700" : "text-stone-600"
      }`}>
        {deltaType === "up" && <ArrowUpRight className="w-3 h-3" strokeWidth={2.5} />}
        {deltaType === "down" && <ArrowDownRight className="w-3 h-3" strokeWidth={2.5} />}
        {delta}
      </span>
      <span className="text-[11px] text-stone-500">{sub}</span>
    </div>
  </div>
);

const Dashboard = ({ products, movements, onJump }) => {
  const lowStock = products.filter((p) => p.stock < p.reorder).sort((a, b) => a.stock - b.stock).slice(0, 6);
  const totalValue = products.reduce((s, p) => s + p.stock * p.cost, 0);
  const totalUnits = products.reduce((s, p) => s + p.stock, 0);

  return (
    <div className="p-8 space-y-8 bg-[#faf8f3] min-h-full">
      {/* KPI Grid */}
      <div className="grid grid-cols-4 gap-4">
        <KpiCard label="Total Inventory Value" value={fmtMoneyShort(totalValue)} delta="+8.4%" deltaType="up" sub="vs last month" icon={DollarSign} accent />
        <KpiCard label="Active SKUs" value={products.length} delta="+3" deltaType="up" sub="this week" icon={Package} />
        <KpiCard label="Units in Stock" value={totalUnits.toLocaleString()} delta="−2.1%" deltaType="down" sub="vs last week" icon={Layers} />
        <KpiCard label="Low Stock Alerts" value={lowStock.length} delta="+2" deltaType="down" sub="needs review" icon={AlertTriangle} />
      </div>

      {/* Main charts row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white border border-stone-300 p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] font-mono text-stone-500">Stock Flow · Last 7 Days</div>
              <h3 className="font-serif text-[20px] text-stone-900 mt-1 tracking-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>Inbound vs Outbound</h3>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-mono">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#1a1a1a]" />Inbound</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#d4a437]" />Outbound</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={STOCK_TREND} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="grad-in" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1a1a1a" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#1a1a1a" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="grad-out" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d4a437" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#d4a437" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="2 4" stroke="#e7e2d6" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fontFamily: "monospace", fill: "#78716c" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fontFamily: "monospace", fill: "#78716c" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "none", color: "#fff", fontSize: 12, fontFamily: "monospace" }} cursor={{ stroke: "#d4a437", strokeWidth: 1, strokeDasharray: "4 4" }} />
              <Area type="monotone" dataKey="inbound" stroke="#1a1a1a" strokeWidth={2} fill="url(#grad-in)" />
              <Area type="monotone" dataKey="outbound" stroke="#d4a437" strokeWidth={2} fill="url(#grad-out)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-stone-300 p-6">
          <div className="mb-4">
            <div className="text-[10px] uppercase tracking-[0.18em] font-mono text-stone-500">Distribution</div>
            <h3 className="font-serif text-[20px] text-stone-900 mt-1 tracking-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>By Category</h3>
          </div>
          <ResponsiveContainer width="100%" height={170}>
            <PieChart>
              <Pie data={CATEGORY_BREAKDOWN} dataKey="value" cx="50%" cy="50%" innerRadius={48} outerRadius={70} paddingAngle={2} stroke="#faf8f3" strokeWidth={2}>
                {CATEGORY_BREAKDOWN.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "none", color: "#fff", fontSize: 11, fontFamily: "monospace" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-1.5">
            {CATEGORY_BREAKDOWN.map((c) => (
              <div key={c.name} className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2" style={{ background: c.fill }} />
                  <span className="text-stone-700">{c.name}</span>
                </span>
                <span className="font-mono text-stone-500">{c.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom: low stock + activity */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white border border-stone-300 p-6">
          <SectionLabel accessory={<button onClick={() => onJump && onJump("products")} className="text-[11px] font-mono text-stone-600 hover:text-[#b8862f] flex items-center gap-1">View all <ChevronRight className="w-3 h-3" /></button>}>
            Low Stock — Reorder Required
          </SectionLabel>
          <div className="space-y-0">
            {lowStock.map((p, i) => {
              const status = getStockStatus(p);
              return (
                <div key={p.id} className={`flex items-center justify-between py-3 ${i !== lowStock.length - 1 ? "border-b border-stone-200" : ""}`}>
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`w-1 h-10 ${status.tone === "critical" ? "bg-rose-500" : "bg-amber-500"}`} />
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] text-stone-900 truncate font-medium">{p.name}</div>
                      <div className="text-[11px] text-stone-500 font-mono">{p.id} · {p.warehouse}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className={`text-[15px] font-mono font-semibold ${p.stock === 0 ? "text-rose-700" : "text-amber-800"}`}>{p.stock}</div>
                      <div className="text-[10px] text-stone-500 font-mono uppercase tracking-wider">of {p.reorder} min</div>
                    </div>
                    <button className="text-[11px] font-mono uppercase tracking-wider text-stone-700 hover:text-stone-900 border border-stone-300 hover:border-stone-700 px-3 py-1.5 transition-colors">Reorder</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-stone-300 p-6">
          <SectionLabel>Recent Activity</SectionLabel>
          <div className="space-y-0">
            {movements.slice(0, 7).map((m, i) => {
              const iconMap = {
                in: { Icon: ArrowDown, color: "text-emerald-700 bg-emerald-50" },
                out: { Icon: ArrowUp, color: "text-rose-700 bg-rose-50" },
                adjust: { Icon: Edit3, color: "text-stone-700 bg-stone-100" },
                transfer: { Icon: ArrowLeftRight, color: "text-[#b8862f] bg-[#fbf3df]" },
              };
              const { Icon, color } = iconMap[m.type];
              return (
                <div key={m.id} className={`flex items-start gap-3 py-2.5 ${i !== 6 ? "border-b border-stone-100" : ""}`}>
                  <div className={`w-7 h-7 ${color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] text-stone-900 truncate">{m.product}</div>
                    <div className="text-[10px] text-stone-500 font-mono mt-0.5">
                      {m.type === "in" ? "+" : m.type === "out" ? "−" : ""}{Math.abs(m.qty)} units · {m.ref}
                    </div>
                  </div>
                  <div className="text-[10px] text-stone-400 font-mono">{m.time.split(" ")[1]}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// PRODUCTS
// ============================================================================

const Products = ({ products, onView, onEdit, onCreate, onDelete }) => {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const filtered = useMemo(() => {
    let list = products;
    if (filter !== "all") {
      list = list.filter((p) => {
        const s = getStockStatus(p);
        return s.label === filter;
      });
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    list = [...list].sort((a, b) => {
      if (sortBy === "stock") return b.stock - a.stock;
      if (sortBy === "value") return (b.stock * b.cost) - (a.stock * a.cost);
      return a.name.localeCompare(b.name);
    });
    return list;
  }, [filter, search, sortBy, products]);

  const exportCsv = () => {
    downloadCsv(
      `products-${todayStr()}.csv`,
      ["SKU", "Name", "Category", "Supplier", "Warehouse", "Stock", "Reorder", "Cost", "Price", "Value", "Status", "Sold 30d", "Updated"],
      filtered.map((p) => [
        p.id, p.name, p.category, p.supplier, p.warehouse, p.stock, p.reorder, p.cost, p.price,
        (p.stock * p.cost).toFixed(2), getStockStatus(p).label, p.sold30d, p.updated,
      ])
    );
  };

  return (
    <div className="p-8 bg-[#faf8f3] min-h-full">
      {/* Action bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          {[
            { id: "all", label: "All Products", count: products.length },
            { id: "healthy", label: "Healthy", count: products.filter(p => getStockStatus(p).label === "healthy").length },
            { id: "low", label: "Low Stock", count: products.filter(p => getStockStatus(p).label === "low").length },
            { id: "out", label: "Out of Stock", count: products.filter(p => getStockStatus(p).label === "out").length },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`px-3 py-1.5 text-[12px] font-medium border transition-colors ${
                filter === t.id
                  ? "bg-stone-900 text-stone-50 border-stone-900"
                  : "bg-white text-stone-700 border-stone-300 hover:border-stone-500"
              }`}
            >
              {t.label} <span className="font-mono opacity-70 ml-1">{t.count}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter…"
              className="pl-8 pr-3 py-1.5 text-[12px] border border-stone-300 bg-white focus:outline-none focus:border-stone-700 w-48"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 text-[12px] border border-stone-300 bg-white focus:outline-none focus:border-stone-700 font-mono"
          >
            <option value="name">Sort: Name</option>
            <option value="stock">Sort: Stock</option>
            <option value="value">Sort: Value</option>
          </select>
          <button onClick={exportCsv} className="px-3 py-1.5 text-[12px] border border-stone-300 bg-white hover:bg-stone-50 flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5" /> Export
          </button>
          <button onClick={onCreate} className="px-3 py-1.5 text-[12px] bg-stone-900 text-stone-50 hover:bg-stone-700 flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" /> New Product
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-stone-300 overflow-hidden">
        <table className="w-full">
          <thead className="bg-stone-50 border-b border-stone-300">
            <tr>
              {["SKU", "Product", "Category", "Warehouse", "Stock", "Reorder", "Cost", "Price", "Value", "Status", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] font-mono text-stone-600 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const status = getStockStatus(p);
              return (
                <tr key={p.id} className="border-b border-stone-100 hover:bg-stone-50/60 group">
                  <td className="px-4 py-3 text-[11px] font-mono text-stone-600">{p.id}</td>
                  <td className="px-4 py-3">
                    <div className="text-[13px] text-stone-900 font-medium">{p.name}</div>
                    <div className="text-[10px] text-stone-500 font-mono mt-0.5">Updated {p.updated}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-[11px] text-stone-700 px-2 py-0.5 bg-stone-100 border border-stone-200">{p.category}</span>
                  </td>
                  <td className="px-4 py-3 text-[12px] text-stone-700 font-mono">{p.warehouse.split(" ")[0]}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className={`text-[14px] font-mono font-semibold ${status.tone === "critical" ? "text-rose-700" : status.tone === "warning" ? "text-amber-800" : "text-stone-900"}`}>
                        {p.stock}
                      </span>
                      <div className="w-12 h-1 bg-stone-200 relative overflow-hidden">
                        <div
                          className={`h-full ${status.tone === "critical" ? "bg-rose-500" : status.tone === "warning" ? "bg-amber-500" : "bg-emerald-500"}`}
                          style={{ width: `${Math.min(100, (p.stock / Math.max(p.reorder * 2, 1)) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[12px] text-stone-500 font-mono">{p.reorder}</td>
                  <td className="px-4 py-3 text-[12px] text-stone-700 font-mono">{fmtMoney(p.cost)}</td>
                  <td className="px-4 py-3 text-[12px] text-stone-900 font-mono font-medium">{fmtMoney(p.price)}</td>
                  <td className="px-4 py-3 text-[12px] text-stone-900 font-mono">{fmtMoneyShort(p.stock * p.cost)}</td>
                  <td className="px-4 py-3"><StatusPill tone={status.tone}>{status.label}</StatusPill></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                      <IconBtn title="View" onClick={() => onView(p)}><Eye className="w-3.5 h-3.5" /></IconBtn>
                      <IconBtn title="Edit" tone="accent" onClick={() => onEdit(p)}><Edit3 className="w-3.5 h-3.5" /></IconBtn>
                      <IconBtn title="Delete" tone="danger" onClick={() => onDelete(p)}><Trash2 className="w-3.5 h-3.5" /></IconBtn>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-[11px] text-stone-500 font-mono">
        <span>Showing {filtered.length} of {products.length} products</span>
        <div className="flex items-center gap-2">
          <button className="px-2 py-1 border border-stone-300 hover:border-stone-500">‹</button>
          <span>Page 1 of 1</span>
          <button className="px-2 py-1 border border-stone-300 hover:border-stone-500">›</button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MOVEMENTS
// ============================================================================

const Movements = ({ movements, onCreate }) => {
  const [typeFilter, setTypeFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list = movements;
    if (typeFilter !== "all") list = list.filter((m) => m.type === typeFilter);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((m) =>
        (m.product || "").toLowerCase().includes(q) ||
        (m.sku || "").toLowerCase().includes(q) ||
        (m.ref || "").toLowerCase().includes(q)
      );
    }
    return list;
  }, [movements, typeFilter, search]);

  return (
    <div className="p-8 bg-[#faf8f3] min-h-full">
      <div className="grid grid-cols-4 gap-4 mb-6">
        <KpiCard label="Today's Inbound" value="450" delta="+18%" deltaType="up" sub="240 units pending" icon={ArrowDown} accent />
        <KpiCard label="Today's Outbound" value="412" delta="+9.2%" deltaType="up" sub="across 14 orders" icon={ArrowUp} />
        <KpiCard label="Net Movement" value="+38" delta="positive" deltaType="up" sub="last 24 hrs" icon={Activity} />
        <KpiCard label="Pending Transfers" value="3" delta="2 inter-warehouse" deltaType="flat" sub="awaiting confirm" icon={ArrowLeftRight} />
      </div>

      <div className="bg-white border border-stone-300">
        <div className="px-6 py-4 border-b border-stone-300 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] font-mono text-stone-500">Audit Trail</div>
            <h3 className="font-serif text-[20px] text-stone-900 tracking-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>Stock Movements Log</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search SKU, ref…"
                className="pl-8 pr-3 py-1.5 text-[12px] border border-stone-300 bg-white focus:outline-none focus:border-stone-700 w-44"
              />
            </div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-1.5 text-[12px] border border-stone-300 bg-white focus:outline-none focus:border-stone-700 font-mono"
            >
              <option value="all">All types</option>
              <option value="in">Inbound</option>
              <option value="out">Outbound</option>
              <option value="adjust">Adjustment</option>
              <option value="transfer">Transfer</option>
            </select>
            <button onClick={onCreate} className="px-3 py-1.5 text-[12px] bg-stone-900 text-stone-50 hover:bg-stone-700 flex items-center gap-1.5"><Plus className="w-3.5 h-3.5" /> Manual Entry</button>
          </div>
        </div>

        <table className="w-full">
          <thead className="bg-stone-50 border-b border-stone-300">
            <tr>
              {["Type", "Movement ID", "Product", "SKU", "Quantity", "Reference", "Warehouse", "User", "Timestamp"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] font-mono text-stone-600 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={9} className="px-4 py-8 text-center text-[12px] text-stone-500 font-mono">No movements match your filter.</td></tr>
            )}
            {filtered.map((m, i) => {
              const typeMap = {
                in: { label: "Inbound", tone: "ok", Icon: ArrowDown },
                out: { label: "Outbound", tone: "warning", Icon: ArrowUp },
                adjust: { label: "Adjustment", tone: "info", Icon: Edit3 },
                transfer: { label: "Transfer", tone: "accent", Icon: ArrowLeftRight },
              };
              const t = typeMap[m.type];
              return (
                <tr key={m.id} className={`border-b border-stone-100 hover:bg-stone-50/60`}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <t.Icon className="w-3.5 h-3.5 text-stone-500" strokeWidth={2} />
                      <StatusPill tone={t.tone}>{t.label}</StatusPill>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[11px] font-mono text-stone-600">{m.id}</td>
                  <td className="px-4 py-3 text-[12px] text-stone-900">{m.product}</td>
                  <td className="px-4 py-3 text-[11px] font-mono text-stone-500">{m.sku}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[13px] font-mono font-semibold ${m.type === "in" ? "text-emerald-700" : m.type === "out" ? "text-rose-700" : m.type === "adjust" ? "text-stone-700" : "text-[#b8862f]"}`}>
                      {m.type === "in" ? "+" : m.type === "out" ? "−" : m.type === "adjust" ? (m.qty < 0 ? "" : "+") : "↔"}{Math.abs(m.qty)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[11px] font-mono text-stone-700">{m.ref}</td>
                  <td className="px-4 py-3 text-[11px] font-mono text-stone-700">{m.warehouse}</td>
                  <td className="px-4 py-3 text-[11px] text-stone-700">{m.user}</td>
                  <td className="px-4 py-3 text-[11px] font-mono text-stone-500">{m.time}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================================================
// PURCHASE ORDERS
// ============================================================================

const PurchaseOrders = ({ purchaseOrders, onView, onEdit, onCreate, onDelete }) => {
  const statusTone = { received: "ok", "in-transit": "accent", pending: "warning", draft: "info" };
  const totalSpend = purchaseOrders.reduce((s, p) => s + p.total, 0);
  const inTransit = purchaseOrders.filter((p) => p.status === "in-transit").reduce((s, p) => s + p.total, 0);

  return (
    <div className="p-8 bg-[#faf8f3] min-h-full">
      <div className="grid grid-cols-4 gap-4 mb-6">
        <KpiCard label="Total POs (Open)" value={purchaseOrders.filter(p => p.status !== "received").length} delta="+2" deltaType="up" sub="this week" icon={ShoppingCart} accent />
        <KpiCard label="Open Spend" value={fmtMoneyShort(inTransit)} delta="+12.4%" deltaType="up" sub="vs last cycle" icon={DollarSign} />
        <KpiCard label="In Transit" value={purchaseOrders.filter(p => p.status === "in-transit").length} delta="2 arriving" deltaType="flat" sub="this week" icon={Truck} />
        <KpiCard label="Avg Lead Time" value="7.2d" delta="−0.8d" deltaType="up" sub="last 90 days" icon={Clock} />
      </div>

      <div className="bg-white border border-stone-300">
        <div className="px-6 py-4 border-b border-stone-300 flex items-center justify-between">
          <h3 className="font-serif text-[20px] text-stone-900 tracking-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>All Purchase Orders</h3>
          <button onClick={onCreate} className="px-3 py-1.5 text-[12px] bg-stone-900 text-stone-50 hover:bg-stone-700 flex items-center gap-1.5"><Plus className="w-3.5 h-3.5" /> New Purchase Order</button>
        </div>

        <table className="w-full">
          <thead className="bg-stone-50 border-b border-stone-300">
            <tr>
              {["PO Number", "Supplier", "Items", "Total", "Created", "Expected Arrival", "Status", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] font-mono text-stone-600 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {purchaseOrders.length === 0 && (
              <tr><td colSpan={8} className="px-4 py-8 text-center text-[12px] text-stone-500 font-mono">No purchase orders yet. Click "New Purchase Order" to add one.</td></tr>
            )}
            {purchaseOrders.map((po) => (
              <tr key={po.id} className="border-b border-stone-100 hover:bg-stone-50/60 group">
                <td className="px-4 py-3 text-[12px] font-mono text-stone-900 font-medium">{po.id}</td>
                <td className="px-4 py-3 text-[13px] text-stone-800">{po.supplier}</td>
                <td className="px-4 py-3 text-[11px] font-mono text-stone-600">{po.items} SKUs</td>
                <td className="px-4 py-3 text-[13px] font-mono font-semibold text-stone-900">{fmtMoney(po.total)}</td>
                <td className="px-4 py-3 text-[11px] font-mono text-stone-600">{po.created}</td>
                <td className="px-4 py-3 text-[11px] font-mono text-stone-600">{po.expected}</td>
                <td className="px-4 py-3"><StatusPill tone={statusTone[po.status]}>{po.status}</StatusPill></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                    <IconBtn title="View" onClick={() => onView(po)}><Eye className="w-3.5 h-3.5" /></IconBtn>
                    <IconBtn title="Edit" tone="accent" onClick={() => onEdit(po)}><Edit3 className="w-3.5 h-3.5" /></IconBtn>
                    <IconBtn title="Delete" tone="danger" onClick={() => onDelete(po)}><Trash2 className="w-3.5 h-3.5" /></IconBtn>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-stone-50 border-t border-stone-300">
            <tr>
              <td colSpan={3} className="px-4 py-3 text-[11px] uppercase tracking-wider font-mono text-stone-600">Total Open & Closed</td>
              <td className="px-4 py-3 text-[14px] font-mono font-semibold text-stone-900">{fmtMoney(totalSpend)}</td>
              <td colSpan={4} />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

// ============================================================================
// SALES ORDERS
// ============================================================================

const SalesOrders = ({ salesOrders, onView, onEdit, onCreate, onDelete }) => {
  const [channel, setChannel] = useState("all");
  const filtered = useMemo(() => channel === "all" ? salesOrders : salesOrders.filter((o) => o.channel === channel), [salesOrders, channel]);
  const statusTone = { delivered: "ok", shipped: "accent", processing: "warning", cancelled: "critical" };
  const totalRev = filtered.reduce((s, o) => s + o.total, 0);

  return (
    <div className="p-8 bg-[#faf8f3] min-h-full">
      <div className="grid grid-cols-4 gap-4 mb-6">
        <KpiCard label="Open Orders" value={salesOrders.filter(o => o.status !== "delivered" && o.status !== "cancelled").length} delta="+5" deltaType="up" sub="last 24 hrs" icon={ShoppingCart} accent />
        <KpiCard label="Revenue (Period)" value={fmtMoneyShort(totalRev)} delta="+22.1%" deltaType="up" sub="vs prior week" icon={DollarSign} />
        <KpiCard label="Avg Order Value" value={fmtMoneyShort(filtered.length ? totalRev / filtered.length : 0)} delta="+$48" deltaType="up" sub="trending up" icon={TrendingUp} />
        <KpiCard label="Fulfillment Rate" value="97.2%" delta="+1.4pp" deltaType="up" sub="on-time ship" icon={CheckCircle2} />
      </div>

      <div className="bg-white border border-stone-300">
        <div className="px-6 py-4 border-b border-stone-300 flex items-center justify-between">
          <h3 className="font-serif text-[20px] text-stone-900 tracking-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>Sales Orders</h3>
          <div className="flex items-center gap-2">
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              className="px-3 py-1.5 text-[12px] border border-stone-300 bg-white focus:outline-none focus:border-stone-700 font-mono"
            >
              <option value="all">All channels</option>
              <option value="DTC">DTC</option>
              <option value="Wholesale">Wholesale</option>
            </select>
            <button onClick={onCreate} className="px-3 py-1.5 text-[12px] bg-stone-900 text-stone-50 hover:bg-stone-700 flex items-center gap-1.5"><Plus className="w-3.5 h-3.5" /> New Order</button>
          </div>
        </div>

        <table className="w-full">
          <thead className="bg-stone-50 border-b border-stone-300">
            <tr>
              {["Order #", "Customer", "Channel", "Items", "Total", "Date", "Status", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] font-mono text-stone-600 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={8} className="px-4 py-8 text-center text-[12px] text-stone-500 font-mono">No sales orders match this filter.</td></tr>
            )}
            {filtered.map((so) => (
              <tr key={so.id} className="border-b border-stone-100 hover:bg-stone-50/60 group">
                <td className="px-4 py-3 text-[12px] font-mono text-stone-900 font-medium">{so.id}</td>
                <td className="px-4 py-3 text-[13px] text-stone-800">{so.customer}</td>
                <td className="px-4 py-3">
                  <span className={`text-[10px] uppercase tracking-wider font-mono px-2 py-0.5 border ${so.channel === "DTC" ? "border-[#d4a437] text-[#7a5a1a] bg-[#fbf3df]" : "border-stone-300 text-stone-700 bg-stone-50"}`}>
                    {so.channel}
                  </span>
                </td>
                <td className="px-4 py-3 text-[11px] font-mono text-stone-600">{so.items}</td>
                <td className="px-4 py-3 text-[13px] font-mono font-semibold text-stone-900">{fmtMoney(so.total)}</td>
                <td className="px-4 py-3 text-[11px] font-mono text-stone-600">{so.date}</td>
                <td className="px-4 py-3"><StatusPill tone={statusTone[so.status]}>{so.status}</StatusPill></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                    <IconBtn title="View" onClick={() => onView(so)}><Eye className="w-3.5 h-3.5" /></IconBtn>
                    <IconBtn title="Edit" tone="accent" onClick={() => onEdit(so)}><Edit3 className="w-3.5 h-3.5" /></IconBtn>
                    <IconBtn title="Delete" tone="danger" onClick={() => onDelete(so)}><Trash2 className="w-3.5 h-3.5" /></IconBtn>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================================================
// SUPPLIERS
// ============================================================================

const Suppliers = ({ suppliers, onView, onEdit, onCreate, onDelete }) => (
  <div className="p-8 bg-[#faf8f3] min-h-full">
    <div className="flex items-center justify-between mb-6">
      <div className="text-[12px] text-stone-600 font-mono">{suppliers.length} suppliers · {suppliers.reduce((s, x) => s + x.products, 0)} products sourced</div>
      <button onClick={onCreate} className="px-3 py-1.5 text-[12px] bg-stone-900 text-stone-50 hover:bg-stone-700 flex items-center gap-1.5"><Plus className="w-3.5 h-3.5" /> Add Supplier</button>
    </div>

    {suppliers.length === 0 && (
      <div className="bg-white border border-stone-300 p-12 text-center">
        <Boxes className="w-10 h-10 text-stone-400 mx-auto mb-3" strokeWidth={1.25} />
        <div className="text-[14px] text-stone-700">No suppliers yet</div>
        <div className="text-[12px] text-stone-500 mt-1">Click "Add Supplier" to get started.</div>
      </div>
    )}

    <div className="grid grid-cols-2 gap-4">
      {suppliers.map((s) => (
        <div key={s.id} className="bg-white border border-stone-300 p-5 hover:border-stone-400 transition-colors group relative">
          <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
            <IconBtn title="View" onClick={() => onView(s)}><Eye className="w-3.5 h-3.5" /></IconBtn>
            <IconBtn title="Edit" tone="accent" onClick={() => onEdit(s)}><Edit3 className="w-3.5 h-3.5" /></IconBtn>
            <IconBtn title="Delete" tone="danger" onClick={() => onDelete(s)}><Trash2 className="w-3.5 h-3.5" /></IconBtn>
          </div>
          <div className="flex items-start justify-between mb-4 pr-24">
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] font-mono text-stone-500 mb-1">{s.id} · {s.country}</div>
              <h3 className="font-serif text-[20px] text-stone-900 tracking-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>{s.name}</h3>
              <div className="text-[12px] text-stone-600 mt-1">{s.contact}</div>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 bg-[#fbf3df] border border-[#e6d2a4]">
              <Star className="w-3 h-3 fill-[#d4a437] text-[#d4a437]" strokeWidth={1} />
              <span className="text-[12px] font-mono font-semibold text-[#7a5a1a]">{s.rating}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-[11px] mb-4 pb-4 border-b border-stone-200">
            <div className="flex items-center gap-2 text-stone-600">
              <Mail className="w-3 h-3" /> <span className="font-mono truncate">{s.email}</span>
            </div>
            <div className="flex items-center gap-2 text-stone-600">
              <Phone className="w-3 h-3" /> <span className="font-mono">{s.phone}</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <div>
              <div className="text-[9px] uppercase tracking-[0.15em] font-mono text-stone-500">Products</div>
              <div className="text-[16px] font-mono font-semibold text-stone-900 mt-0.5">{s.products}</div>
            </div>
            <div>
              <div className="text-[9px] uppercase tracking-[0.15em] font-mono text-stone-500">Total Spend</div>
              <div className="text-[16px] font-mono font-semibold text-stone-900 mt-0.5">{fmtMoneyShort(s.totalSpend)}</div>
            </div>
            <div>
              <div className="text-[9px] uppercase tracking-[0.15em] font-mono text-stone-500">Lead Time</div>
              <div className="text-[12px] font-mono text-stone-700 mt-1">{s.leadTime}</div>
            </div>
            <div>
              <div className="text-[9px] uppercase tracking-[0.15em] font-mono text-stone-500">Last Order</div>
              <div className="text-[12px] font-mono text-stone-700 mt-1">{s.lastOrder}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ============================================================================
// WAREHOUSES
// ============================================================================

const Warehouses = ({ warehouses, onView, onEdit, onCreate, onDelete }) => (
  <div className="p-8 bg-[#faf8f3] min-h-full">
    <div className="flex items-center justify-between mb-6">
      <div className="text-[12px] text-stone-600 font-mono">{warehouses.length} locations · {warehouses.reduce((s, w) => s + w.used, 0).toLocaleString()} units across network</div>
      <button onClick={onCreate} className="px-3 py-1.5 text-[12px] bg-stone-900 text-stone-50 hover:bg-stone-700 flex items-center gap-1.5"><Plus className="w-3.5 h-3.5" /> Add Warehouse</button>
    </div>

    {warehouses.length === 0 && (
      <div className="bg-white border border-stone-300 p-12 text-center">
        <Warehouse className="w-10 h-10 text-stone-400 mx-auto mb-3" strokeWidth={1.25} />
        <div className="text-[14px] text-stone-700">No warehouses yet</div>
      </div>
    )}

    <div className="grid grid-cols-2 gap-4">
      {warehouses.map((w) => {
        const pct = (w.used / Math.max(w.capacity, 1)) * 100;
        return (
          <div key={w.id} className="bg-white border border-stone-300 p-6 group relative">
            <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity z-10">
              <IconBtn title="View" onClick={() => onView(w)}><Eye className="w-3.5 h-3.5" /></IconBtn>
              <IconBtn title="Edit" tone="accent" onClick={() => onEdit(w)}><Edit3 className="w-3.5 h-3.5" /></IconBtn>
              <IconBtn title="Delete" tone="danger" onClick={() => onDelete(w)}><Trash2 className="w-3.5 h-3.5" /></IconBtn>
            </div>
            <div className="flex items-start justify-between mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] uppercase tracking-[0.18em] font-mono text-stone-500">{w.id}</span>
                  <span className="w-1 h-1 rounded-full bg-stone-400" />
                  <span className="text-[10px] uppercase tracking-[0.15em] font-mono text-emerald-700 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Operational
                  </span>
                </div>
                <h3 className="font-serif text-[22px] text-stone-900 tracking-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>{w.name}</h3>
                <div className="flex items-center gap-1.5 text-[12px] text-stone-600 mt-1">
                  <MapPin className="w-3 h-3" /> {w.city}
                </div>
              </div>
              <div className="w-12 h-12 bg-stone-900 flex items-center justify-center">
                <Warehouse className="w-5 h-5 text-[#d4a437]" strokeWidth={1.5} />
              </div>
            </div>

            <div className="mb-5">
              <div className="flex items-end justify-between mb-2">
                <span className="text-[10px] uppercase tracking-[0.15em] font-mono text-stone-500">Capacity Utilization</span>
                <span className="text-[14px] font-mono font-semibold text-stone-900">{pct.toFixed(1)}%</span>
              </div>
              <div className="h-2 bg-stone-100 relative overflow-hidden">
                <div
                  className={`h-full transition-all ${pct > 80 ? "bg-rose-500" : pct > 60 ? "bg-[#d4a437]" : "bg-emerald-500"}`}
                  style={{ width: `${pct}%` }}
                />
                <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(0,0,0,0.04)_4px,rgba(0,0,0,0.04)_8px)] pointer-events-none" />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-stone-500 mt-1">
                <span>{w.used.toLocaleString()} units used</span>
                <span>{w.capacity.toLocaleString()} cap</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-stone-200">
              <div>
                <div className="text-[9px] uppercase tracking-[0.15em] font-mono text-stone-500">Products</div>
                <div className="text-[18px] font-mono font-semibold text-stone-900 mt-1">{w.products}</div>
              </div>
              <div>
                <div className="text-[9px] uppercase tracking-[0.15em] font-mono text-stone-500">Inventory Value</div>
                <div className="text-[18px] font-mono font-semibold text-stone-900 mt-1">{fmtMoneyShort(w.value)}</div>
              </div>
              <div>
                <div className="text-[9px] uppercase tracking-[0.15em] font-mono text-stone-500">Manager</div>
                <div className="text-[12px] text-stone-800 mt-1.5">{w.manager}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

// ============================================================================
// REPORTS
// ============================================================================

const Reports = ({ products }) => {
  const topProducts = [...products].sort((a, b) => b.sold30d - a.sold30d).slice(0, 8);
  const maxSold = Math.max(1, ...topProducts.map((p) => p.sold30d));

  return (
    <div className="p-8 bg-[#faf8f3] min-h-full space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white border border-stone-300 p-6">
          <SectionLabel
            accessory={
              <div className="flex gap-1">
                {["3M", "6M", "1Y"].map((p) => (
                  <button key={p} className={`px-2 py-1 text-[10px] font-mono ${p === "6M" ? "bg-stone-900 text-stone-50" : "text-stone-600 hover:bg-stone-100"}`}>{p}</button>
                ))}
              </div>
            }
          >
            Revenue vs COGS — Trailing 6 Months
          </SectionLabel>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={REVENUE_TREND} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="2 4" stroke="#e7e2d6" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fontFamily: "monospace", fill: "#78716c" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => "$" + (v/1000) + "k"} tick={{ fontSize: 11, fontFamily: "monospace", fill: "#78716c" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "none", color: "#fff", fontSize: 12, fontFamily: "monospace" }} cursor={{ fill: "rgba(212, 164, 55, 0.06)" }} />
              <Legend wrapperStyle={{ fontSize: 11, fontFamily: "monospace" }} iconType="square" />
              <Bar dataKey="revenue" fill="#1a1a1a" name="Revenue" />
              <Bar dataKey="cost" fill="#d4a437" name="COGS" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-stone-300 p-6">
          <SectionLabel>Profit Margin</SectionLabel>
          <div className="text-center py-3">
            <div className="font-serif text-[56px] text-stone-900 leading-none tracking-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>59.7%</div>
            <div className="text-[11px] uppercase tracking-[0.18em] font-mono text-stone-500 mt-2">Gross Margin · Apr</div>
            <div className="inline-flex items-center gap-1 mt-3 px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-mono">
              <ArrowUpRight className="w-3 h-3" strokeWidth={2.5} /> +2.3pp vs March
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-stone-200 space-y-2.5">
            <div className="flex justify-between text-[12px]">
              <span className="text-stone-600">Revenue</span>
              <span className="font-mono font-semibold text-stone-900">$294.7k</span>
            </div>
            <div className="flex justify-between text-[12px]">
              <span className="text-stone-600">COGS</span>
              <span className="font-mono text-stone-900">$118.9k</span>
            </div>
            <div className="flex justify-between text-[12px] pt-2 border-t border-stone-200">
              <span className="text-stone-800 font-semibold">Gross Profit</span>
              <span className="font-mono font-semibold text-emerald-700">$175.8k</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border border-stone-300 p-6">
          <SectionLabel>Top-Selling Products · Last 30 Days</SectionLabel>
          <div className="space-y-2.5">
            {topProducts.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="text-[11px] font-mono text-stone-400 w-5">{(i + 1).toString().padStart(2, "0")}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] text-stone-900 truncate">{p.name}</div>
                  <div className="h-1 bg-stone-100 mt-1 relative overflow-hidden">
                    <div className="h-full bg-stone-900 transition-all" style={{ width: `${(p.sold30d / maxSold) * 100}%` }} />
                  </div>
                </div>
                <span className="text-[13px] font-mono font-semibold text-stone-900 w-12 text-right">{p.sold30d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-stone-300 p-6">
          <SectionLabel>Inventory Health Distribution</SectionLabel>
          <div className="space-y-3 mt-2">
            {[
              { label: "Healthy Stock", count: products.filter(p => getStockStatus(p).label === "healthy").length, total: products.length, color: "bg-emerald-500", textColor: "text-emerald-800" },
              { label: "Low Stock", count: products.filter(p => getStockStatus(p).label === "low").length, total: products.length, color: "bg-amber-500", textColor: "text-amber-800" },
              { label: "Out of Stock", count: products.filter(p => getStockStatus(p).label === "out").length, total: products.length, color: "bg-rose-500", textColor: "text-rose-800" },
            ].map((row) => {
              const pct = (row.count / row.total) * 100;
              return (
                <div key={row.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[12px] text-stone-700">{row.label}</span>
                    <span className={`text-[13px] font-mono font-semibold ${row.textColor}`}>{row.count} <span className="text-stone-400 font-normal">/ {row.total}</span></span>
                  </div>
                  <div className="h-2 bg-stone-100 relative overflow-hidden">
                    <div className={`h-full ${row.color}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-stone-200 grid grid-cols-2 gap-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] font-mono text-stone-500">Inventory Turnover</div>
              <div className="text-[24px] font-mono font-semibold text-stone-900 mt-1">4.2x</div>
              <div className="text-[10px] text-stone-500 mt-0.5">Annualized</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] font-mono text-stone-500">Days on Hand</div>
              <div className="text-[24px] font-mono font-semibold text-stone-900 mt-1">87d</div>
              <div className="text-[10px] text-stone-500 mt-0.5">Weighted avg</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SETTINGS (placeholder)
// ============================================================================

const SettingsPlaceholder = () => (
  <div className="p-8 bg-[#faf8f3] min-h-full">
    <div className="bg-white border border-stone-300 p-12 text-center max-w-2xl mx-auto">
      <Settings className="w-10 h-10 text-stone-400 mx-auto mb-4" strokeWidth={1.25} />
      <h3 className="font-serif text-[24px] text-stone-900 tracking-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>Workspace Settings</h3>
      <p className="text-[13px] text-stone-600 mt-2 max-w-md mx-auto">Configure roles, integrations, fulfillment rules, and accounting sync. This is a demo placeholder.</p>
    </div>
  </div>
);

// ============================================================================
// ENTITY MODALS
// ============================================================================

const PRODUCT_CATEGORIES = ["Electronics", "Apparel", "Home Goods", "Food & Beverage", "Office Supplies"];

const ProductModal = ({ open, mode, initial, suppliers, warehouses, products, onClose, onSave }) => {
  const isView = mode === "view";
  const isCreate = mode === "create";
  const blank = {
    id: "", name: "", category: "Electronics", supplier: "", warehouse: "",
    stock: 0, reorder: 10, price: 0, cost: 0, status: "active", updated: todayStr(), sold30d: 0,
  };
  const [form, setForm] = useState(blank);
  useEffect(() => {
    if (!open) return;
    if (isCreate) {
      setForm({
        ...blank,
        id: nextId(products || [], "SKU"),
        supplier: suppliers?.[0]?.name || "",
        warehouse: warehouses?.[0] ? `${warehouses[0].id} ${warehouses[0].city.split(",")[0]}` : "",
      });
    } else if (initial) {
      setForm({ ...blank, ...initial });
    }
  }, [open, mode, initial]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const submit = (e) => {
    e?.preventDefault?.();
    if (!form.name.trim()) return alert("Product name is required.");
    if (!form.id.trim()) return alert("SKU is required.");
    onSave({ ...form, stock: +form.stock || 0, reorder: +form.reorder || 0, price: +form.price || 0, cost: +form.cost || 0, sold30d: +form.sold30d || 0, updated: todayStr() }, isCreate);
  };

  const status = getStockStatus(form);

  if (isView) {
    return (
      <Modal open={open} onClose={onClose} title={form.name || "Product"} eyebrow={`${form.id} · ${form.category}`} size="lg" footer={
        <Btn variant="primary" onClick={onClose}>Close</Btn>
      }>
        <div className="grid grid-cols-3 gap-5">
          <KV label="SKU" mono>{form.id}</KV>
          <KV label="Category">{form.category}</KV>
          <KV label="Status"><StatusPill tone={status.tone}>{status.label}</StatusPill></KV>
          <KV label="Supplier">{form.supplier}</KV>
          <KV label="Warehouse" mono>{form.warehouse}</KV>
          <KV label="Updated" mono>{form.updated}</KV>
          <KV label="In stock" mono>{form.stock}</KV>
          <KV label="Reorder threshold" mono>{form.reorder}</KV>
          <KV label="Sold (30d)" mono>{form.sold30d}</KV>
          <KV label="Cost" mono>{fmtMoney(form.cost)}</KV>
          <KV label="Price" mono>{fmtMoney(form.price)}</KV>
          <KV label="Inventory value" mono>{fmtMoney(form.stock * form.cost)}</KV>
        </div>
      </Modal>
    );
  }

  return (
    <Modal open={open} onClose={onClose} title={isCreate ? "New product" : `Edit ${form.name || "product"}`} eyebrow={isCreate ? "Create" : form.id} size="lg" footer={
      <>
        <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
        <Btn variant="primary" onClick={submit}><Save className="w-3.5 h-3.5" />{isCreate ? "Create product" : "Save changes"}</Btn>
      </>
    }>
      <form onSubmit={submit} className="grid grid-cols-2 gap-4">
        <Field label="SKU" required className="col-span-1">
          <Input value={form.id} onChange={(e) => set("id", e.target.value)} disabled={!isCreate} />
        </Field>
        <Field label="Category" required>
          <Select value={form.category} onChange={(e) => set("category", e.target.value)}>
            {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
        </Field>
        <Field label="Product name" required className="col-span-2">
          <Input value={form.name} onChange={(e) => set("name", e.target.value)} />
        </Field>
        <Field label="Supplier">
          <Select value={form.supplier} onChange={(e) => set("supplier", e.target.value)}>
            <option value="">— Select supplier —</option>
            {(suppliers || []).map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
          </Select>
        </Field>
        <Field label="Warehouse">
          <Select value={form.warehouse} onChange={(e) => set("warehouse", e.target.value)}>
            <option value="">— Select warehouse —</option>
            {(warehouses || []).map((w) => {
              const v = `${w.id} ${w.city.split(",")[0]}`;
              return <option key={w.id} value={v}>{v}</option>;
            })}
          </Select>
        </Field>
        <Field label="Stock on hand">
          <NumberInput value={form.stock} min={0} onChange={(e) => set("stock", e.target.value)} />
        </Field>
        <Field label="Reorder threshold">
          <NumberInput value={form.reorder} min={0} onChange={(e) => set("reorder", e.target.value)} />
        </Field>
        <Field label="Cost ($)">
          <NumberInput value={form.cost} min={0} step="0.01" onChange={(e) => set("cost", e.target.value)} />
        </Field>
        <Field label="Price ($)">
          <NumberInput value={form.price} min={0} step="0.01" onChange={(e) => set("price", e.target.value)} />
        </Field>
        <Field label="Sold last 30d">
          <NumberInput value={form.sold30d} min={0} onChange={(e) => set("sold30d", e.target.value)} />
        </Field>
        <Field label="Status">
          <Select value={form.status} onChange={(e) => set("status", e.target.value)}>
            <option value="active">Active</option>
            <option value="discontinued">Discontinued</option>
          </Select>
        </Field>
      </form>
    </Modal>
  );
};

const SupplierModal = ({ open, mode, initial, suppliers, onClose, onSave }) => {
  const isView = mode === "view";
  const isCreate = mode === "create";
  const blank = { id: "", name: "", contact: "", email: "", phone: "", country: "", products: 0, totalSpend: 0, rating: 4.5, leadTime: "", lastOrder: todayStr() };
  const [form, setForm] = useState(blank);
  useEffect(() => {
    if (!open) return;
    if (isCreate) setForm({ ...blank, id: nextId(suppliers || [], "SUP", 2) });
    else if (initial) setForm({ ...blank, ...initial });
  }, [open, mode, initial]);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const submit = (e) => {
    e?.preventDefault?.();
    if (!form.name.trim()) return alert("Supplier name is required.");
    onSave({ ...form, products: +form.products || 0, totalSpend: +form.totalSpend || 0, rating: +form.rating || 0 }, isCreate);
  };

  if (isView) {
    return (
      <Modal open={open} onClose={onClose} title={form.name || "Supplier"} eyebrow={`${form.id} · ${form.country}`} size="lg" footer={<Btn variant="primary" onClick={onClose}>Close</Btn>}>
        <div className="grid grid-cols-3 gap-5">
          <KV label="ID" mono>{form.id}</KV>
          <KV label="Country">{form.country}</KV>
          <KV label="Rating" mono>{form.rating}</KV>
          <KV label="Contact">{form.contact}</KV>
          <KV label="Email" mono>{form.email}</KV>
          <KV label="Phone" mono>{form.phone}</KV>
          <KV label="Products" mono>{form.products}</KV>
          <KV label="Total spend" mono>{fmtMoney(form.totalSpend)}</KV>
          <KV label="Lead time">{form.leadTime}</KV>
          <KV label="Last order" mono>{form.lastOrder}</KV>
        </div>
      </Modal>
    );
  }
  return (
    <Modal open={open} onClose={onClose} title={isCreate ? "Add supplier" : `Edit ${form.name}`} eyebrow={isCreate ? "Create" : form.id} size="lg" footer={
      <>
        <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
        <Btn variant="primary" onClick={submit}><Save className="w-3.5 h-3.5" />{isCreate ? "Create supplier" : "Save changes"}</Btn>
      </>
    }>
      <form onSubmit={submit} className="grid grid-cols-2 gap-4">
        <Field label="ID" required><Input value={form.id} onChange={(e) => set("id", e.target.value)} disabled={!isCreate} /></Field>
        <Field label="Country"><Input value={form.country} onChange={(e) => set("country", e.target.value)} /></Field>
        <Field label="Supplier name" required className="col-span-2"><Input value={form.name} onChange={(e) => set("name", e.target.value)} /></Field>
        <Field label="Contact person"><Input value={form.contact} onChange={(e) => set("contact", e.target.value)} /></Field>
        <Field label="Lead time"><Input value={form.leadTime} onChange={(e) => set("leadTime", e.target.value)} placeholder="e.g. 5–7 days" /></Field>
        <Field label="Email" className="col-span-1"><Input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} /></Field>
        <Field label="Phone"><Input value={form.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
        <Field label="Rating (0–5)"><NumberInput min={0} max={5} step="0.1" value={form.rating} onChange={(e) => set("rating", e.target.value)} /></Field>
        <Field label="Products supplied"><NumberInput min={0} value={form.products} onChange={(e) => set("products", e.target.value)} /></Field>
        <Field label="Total spend ($)" className="col-span-2"><NumberInput min={0} value={form.totalSpend} onChange={(e) => set("totalSpend", e.target.value)} /></Field>
      </form>
    </Modal>
  );
};

const WarehouseModal = ({ open, mode, initial, warehouses, onClose, onSave }) => {
  const isView = mode === "view";
  const isCreate = mode === "create";
  const blank = { id: "", name: "", city: "", capacity: 5000, used: 0, products: 0, value: 0, manager: "" };
  const [form, setForm] = useState(blank);
  useEffect(() => {
    if (!open) return;
    if (isCreate) setForm({ ...blank, id: nextId(warehouses || [], "WH", 2) });
    else if (initial) setForm({ ...blank, ...initial });
  }, [open, mode, initial]);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const submit = (e) => {
    e?.preventDefault?.();
    if (!form.name.trim()) return alert("Warehouse name is required.");
    onSave({ ...form, capacity: +form.capacity || 0, used: +form.used || 0, products: +form.products || 0, value: +form.value || 0 }, isCreate);
  };

  if (isView) {
    const pct = (form.used / Math.max(form.capacity, 1)) * 100;
    return (
      <Modal open={open} onClose={onClose} title={form.name || "Warehouse"} eyebrow={`${form.id} · ${form.city}`} size="lg" footer={<Btn variant="primary" onClick={onClose}>Close</Btn>}>
        <div className="grid grid-cols-3 gap-5">
          <KV label="ID" mono>{form.id}</KV>
          <KV label="City">{form.city}</KV>
          <KV label="Manager">{form.manager}</KV>
          <KV label="Capacity" mono>{form.capacity.toLocaleString()}</KV>
          <KV label="Used" mono>{form.used.toLocaleString()}</KV>
          <KV label="Utilization" mono>{pct.toFixed(1)}%</KV>
          <KV label="Products" mono>{form.products}</KV>
          <KV label="Inventory value" mono>{fmtMoney(form.value)}</KV>
        </div>
      </Modal>
    );
  }
  return (
    <Modal open={open} onClose={onClose} title={isCreate ? "Add warehouse" : `Edit ${form.name}`} eyebrow={isCreate ? "Create" : form.id} size="lg" footer={
      <>
        <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
        <Btn variant="primary" onClick={submit}><Save className="w-3.5 h-3.5" />{isCreate ? "Create warehouse" : "Save changes"}</Btn>
      </>
    }>
      <form onSubmit={submit} className="grid grid-cols-2 gap-4">
        <Field label="ID" required><Input value={form.id} onChange={(e) => set("id", e.target.value)} disabled={!isCreate} /></Field>
        <Field label="Manager"><Input value={form.manager} onChange={(e) => set("manager", e.target.value)} /></Field>
        <Field label="Warehouse name" required className="col-span-2"><Input value={form.name} onChange={(e) => set("name", e.target.value)} /></Field>
        <Field label="City" className="col-span-2"><Input value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="e.g. Brooklyn, NY" /></Field>
        <Field label="Capacity (units)"><NumberInput min={0} value={form.capacity} onChange={(e) => set("capacity", e.target.value)} /></Field>
        <Field label="Used (units)"><NumberInput min={0} value={form.used} onChange={(e) => set("used", e.target.value)} /></Field>
        <Field label="Products"><NumberInput min={0} value={form.products} onChange={(e) => set("products", e.target.value)} /></Field>
        <Field label="Inventory value ($)"><NumberInput min={0} value={form.value} onChange={(e) => set("value", e.target.value)} /></Field>
      </form>
    </Modal>
  );
};

const PurchaseOrderModal = ({ open, mode, initial, suppliers, purchaseOrders, onClose, onSave }) => {
  const isView = mode === "view";
  const isCreate = mode === "create";
  const blank = { id: "", supplier: "", items: 1, total: 0, status: "draft", created: todayStr(), expected: "" };
  const [form, setForm] = useState(blank);
  useEffect(() => {
    if (!open) return;
    if (isCreate) setForm({ ...blank, id: nextId(purchaseOrders || [], "PO"), supplier: suppliers?.[0]?.name || "" });
    else if (initial) setForm({ ...blank, ...initial });
  }, [open, mode, initial]);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const submit = (e) => {
    e?.preventDefault?.();
    if (!form.supplier.trim()) return alert("Supplier is required.");
    onSave({ ...form, items: +form.items || 0, total: +form.total || 0 }, isCreate);
  };

  if (isView) {
    return (
      <Modal open={open} onClose={onClose} title={form.id} eyebrow={form.supplier} size="md" footer={<Btn variant="primary" onClick={onClose}>Close</Btn>}>
        <div className="grid grid-cols-2 gap-5">
          <KV label="PO Number" mono>{form.id}</KV>
          <KV label="Status">{form.status}</KV>
          <KV label="Supplier">{form.supplier}</KV>
          <KV label="Items" mono>{form.items} SKUs</KV>
          <KV label="Created" mono>{form.created}</KV>
          <KV label="Expected" mono>{form.expected}</KV>
          <KV label="Total" mono>{fmtMoney(form.total)}</KV>
        </div>
      </Modal>
    );
  }
  return (
    <Modal open={open} onClose={onClose} title={isCreate ? "New purchase order" : `Edit ${form.id}`} eyebrow={isCreate ? "Create" : "Edit"} size="md" footer={
      <>
        <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
        <Btn variant="primary" onClick={submit}><Save className="w-3.5 h-3.5" />{isCreate ? "Create PO" : "Save changes"}</Btn>
      </>
    }>
      <form onSubmit={submit} className="grid grid-cols-2 gap-4">
        <Field label="PO Number" required><Input value={form.id} onChange={(e) => set("id", e.target.value)} disabled={!isCreate} /></Field>
        <Field label="Status">
          <Select value={form.status} onChange={(e) => set("status", e.target.value)}>
            <option value="draft">Draft</option>
            <option value="pending">Pending</option>
            <option value="in-transit">In transit</option>
            <option value="received">Received</option>
          </Select>
        </Field>
        <Field label="Supplier" required className="col-span-2">
          <Select value={form.supplier} onChange={(e) => set("supplier", e.target.value)}>
            <option value="">— Select supplier —</option>
            {(suppliers || []).map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
          </Select>
        </Field>
        <Field label="Items (SKUs)"><NumberInput min={1} value={form.items} onChange={(e) => set("items", e.target.value)} /></Field>
        <Field label="Total ($)"><NumberInput min={0} step="0.01" value={form.total} onChange={(e) => set("total", e.target.value)} /></Field>
        <Field label="Created" hint="ISO date"><Input type="date" value={form.created} onChange={(e) => set("created", e.target.value)} /></Field>
        <Field label="Expected arrival"><Input type="date" value={form.expected === "—" ? "" : form.expected} onChange={(e) => set("expected", e.target.value)} /></Field>
      </form>
    </Modal>
  );
};

const SalesOrderModal = ({ open, mode, initial, salesOrders, onClose, onSave }) => {
  const isView = mode === "view";
  const isCreate = mode === "create";
  const blank = { id: "", customer: "", items: 1, total: 0, status: "processing", channel: "DTC", date: todayStr() };
  const [form, setForm] = useState(blank);
  useEffect(() => {
    if (!open) return;
    if (isCreate) setForm({ ...blank, id: nextId(salesOrders || [], "SO") });
    else if (initial) setForm({ ...blank, ...initial });
  }, [open, mode, initial]);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const submit = (e) => {
    e?.preventDefault?.();
    if (!form.customer.trim()) return alert("Customer is required.");
    onSave({ ...form, items: +form.items || 0, total: +form.total || 0 }, isCreate);
  };

  if (isView) {
    return (
      <Modal open={open} onClose={onClose} title={form.id} eyebrow={form.customer} size="md" footer={<Btn variant="primary" onClick={onClose}>Close</Btn>}>
        <div className="grid grid-cols-2 gap-5">
          <KV label="Order #" mono>{form.id}</KV>
          <KV label="Status">{form.status}</KV>
          <KV label="Customer">{form.customer}</KV>
          <KV label="Channel">{form.channel}</KV>
          <KV label="Items" mono>{form.items}</KV>
          <KV label="Total" mono>{fmtMoney(form.total)}</KV>
          <KV label="Date" mono>{form.date}</KV>
        </div>
      </Modal>
    );
  }
  return (
    <Modal open={open} onClose={onClose} title={isCreate ? "New sales order" : `Edit ${form.id}`} eyebrow={isCreate ? "Create" : "Edit"} size="md" footer={
      <>
        <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
        <Btn variant="primary" onClick={submit}><Save className="w-3.5 h-3.5" />{isCreate ? "Create order" : "Save changes"}</Btn>
      </>
    }>
      <form onSubmit={submit} className="grid grid-cols-2 gap-4">
        <Field label="Order #" required><Input value={form.id} onChange={(e) => set("id", e.target.value)} disabled={!isCreate} /></Field>
        <Field label="Status">
          <Select value={form.status} onChange={(e) => set("status", e.target.value)}>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </Select>
        </Field>
        <Field label="Customer" required className="col-span-2"><Input value={form.customer} onChange={(e) => set("customer", e.target.value)} /></Field>
        <Field label="Channel">
          <Select value={form.channel} onChange={(e) => set("channel", e.target.value)}>
            <option value="DTC">DTC</option>
            <option value="Wholesale">Wholesale</option>
          </Select>
        </Field>
        <Field label="Date"><Input type="date" value={form.date} onChange={(e) => set("date", e.target.value)} /></Field>
        <Field label="Items"><NumberInput min={1} value={form.items} onChange={(e) => set("items", e.target.value)} /></Field>
        <Field label="Total ($)"><NumberInput min={0} step="0.01" value={form.total} onChange={(e) => set("total", e.target.value)} /></Field>
      </form>
    </Modal>
  );
};

const MovementModal = ({ open, products, warehouses, movements, onClose, onSave }) => {
  const blank = { id: "", type: "in", sku: "", product: "", qty: 1, ref: "", warehouse: "", user: "Renata V.", time: nowStamp() };
  const [form, setForm] = useState(blank);
  useEffect(() => {
    if (!open) return;
    setForm({
      ...blank,
      id: nextId(movements || [], "MV"),
      sku: products?.[0]?.id || "",
      product: products?.[0]?.name || "",
      warehouse: warehouses?.[0]?.id || "",
      time: nowStamp(),
    });
  }, [open]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const onSku = (sku) => {
    const p = (products || []).find((x) => x.id === sku);
    setForm((f) => ({ ...f, sku, product: p?.name || "" }));
  };
  const submit = (e) => {
    e?.preventDefault?.();
    const qty = +form.qty;
    if (!form.sku) return alert("Pick a product.");
    if (!qty) return alert("Quantity must be non-zero.");
    onSave({ ...form, qty, time: nowStamp() });
  };

  return (
    <Modal open={open} onClose={onClose} title="Manual stock entry" eyebrow="Adjust inventory" size="md" footer={
      <>
        <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
        <Btn variant="primary" onClick={submit}><Save className="w-3.5 h-3.5" />Record movement</Btn>
      </>
    }>
      <form onSubmit={submit} className="grid grid-cols-2 gap-4">
        <Field label="Movement ID" className="col-span-1"><Input value={form.id} disabled /></Field>
        <Field label="Type" required>
          <Select value={form.type} onChange={(e) => set("type", e.target.value)}>
            <option value="in">Inbound (+)</option>
            <option value="out">Outbound (−)</option>
            <option value="adjust">Adjustment (±)</option>
            <option value="transfer">Transfer (no-op on stock)</option>
          </Select>
        </Field>
        <Field label="Product" required className="col-span-2">
          <Select value={form.sku} onChange={(e) => onSku(e.target.value)}>
            {(products || []).map((p) => <option key={p.id} value={p.id}>{p.id} — {p.name} (stock: {p.stock})</option>)}
          </Select>
        </Field>
        <Field label="Quantity" required hint={form.type === "adjust" ? "Use a negative number to subtract." : ""}>
          <NumberInput value={form.qty} onChange={(e) => set("qty", e.target.value)} step="1" />
        </Field>
        <Field label="Warehouse">
          <Select value={form.warehouse} onChange={(e) => set("warehouse", e.target.value)}>
            {(warehouses || []).map((w) => <option key={w.id} value={w.id}>{w.id} — {w.city}</option>)}
          </Select>
        </Field>
        <Field label="Reference" hint="e.g. PO-2204, ADJ-441"><Input value={form.ref} onChange={(e) => set("ref", e.target.value)} /></Field>
        <Field label="User"><Input value={form.user} onChange={(e) => set("user", e.target.value)} /></Field>
      </form>
    </Modal>
  );
};

// ============================================================================
// ROOT
// ============================================================================

const PAGE_META = {
  dashboard: { title: "Operations Overview", eyebrow: "Dashboard · Today" },
  products: { title: "Product Catalog", eyebrow: "Inventory · Master List" },
  movements: { title: "Stock Movements", eyebrow: "Inventory · Activity Log" },
  purchases: { title: "Purchase Orders", eyebrow: "Procurement · POs" },
  sales: { title: "Sales Orders", eyebrow: "Fulfillment · SOs" },
  suppliers: { title: "Supplier Directory", eyebrow: "Procurement · Vendors" },
  warehouses: { title: "Warehouse Network", eyebrow: "Operations · Locations" },
  reports: { title: "Reports & Analytics", eyebrow: "Insights · Performance" },
  settings: { title: "Workspace Settings", eyebrow: "Configuration" },
};

export default function App() {
  const [active, setActive] = useState("dashboard");
  const meta = PAGE_META[active] || PAGE_META.dashboard;

  // Entity state
  const [products, setProducts] = useState(PRODUCTS);
  const [suppliers, setSuppliers] = useState(SUPPLIERS);
  const [warehouses, setWarehouses] = useState(WAREHOUSES);
  const [movements, setMovements] = useState(MOVEMENTS);
  const [purchaseOrders, setPurchaseOrders] = useState(PURCHASE_ORDERS);
  const [salesOrders, setSalesOrders] = useState(SALES_ORDERS);

  // dialog: { kind: 'product'|'supplier'|'warehouse'|'po'|'so'|'movement'|'confirm', mode: 'view'|'edit'|'create', data, onConfirm, message, title }
  const [dialog, setDialog] = useState(null);
  const close = () => setDialog(null);

  // Toast
  const [toast, setToast] = useState(null);
  const showToast = (msg, tone = "ok") => {
    setToast({ msg, tone });
    setTimeout(() => setToast(null), 2400);
  };

  // ── Save handlers ──
  const saveProduct = (p, isCreate) => {
    setProducts((prev) => isCreate ? [...prev, p] : prev.map((x) => (x.id === p.id ? p : x)));
    close();
    showToast(isCreate ? `Product ${p.id} created` : `${p.name} updated`);
  };
  const saveSupplier = (s, isCreate) => {
    setSuppliers((prev) => isCreate ? [...prev, s] : prev.map((x) => (x.id === s.id ? s : x)));
    close();
    showToast(isCreate ? `Supplier ${s.id} created` : `${s.name} updated`);
  };
  const saveWarehouse = (w, isCreate) => {
    setWarehouses((prev) => isCreate ? [...prev, w] : prev.map((x) => (x.id === w.id ? w : x)));
    close();
    showToast(isCreate ? `Warehouse ${w.id} created` : `${w.name} updated`);
  };
  const savePO = (po, isCreate) => {
    setPurchaseOrders((prev) => isCreate ? [po, ...prev] : prev.map((x) => (x.id === po.id ? po : x)));
    close();
    showToast(isCreate ? `Purchase order ${po.id} created` : `${po.id} updated`);
  };
  const saveSO = (so, isCreate) => {
    setSalesOrders((prev) => isCreate ? [so, ...prev] : prev.map((x) => (x.id === so.id ? so : x)));
    close();
    showToast(isCreate ? `Sales order ${so.id} created` : `${so.id} updated`);
  };
  const saveMovement = (m) => {
    setMovements((prev) => [m, ...prev]);
    setProducts((prev) => prev.map((p) => {
      if (p.id !== m.sku) return p;
      let delta = 0;
      if (m.type === "in") delta = Math.abs(m.qty);
      else if (m.type === "out") delta = -Math.abs(m.qty);
      else if (m.type === "adjust") delta = m.qty; // signed
      // transfer: net zero in this single-warehouse model
      const next = Math.max(0, p.stock + delta);
      return { ...p, stock: next, updated: todayStr() };
    }));
    close();
    showToast(`Movement ${m.id} recorded`);
  };

  // ── Delete confirmations ──
  const askDelete = (kind, item, onYes) => setDialog({
    kind: "confirm",
    title: `Delete ${kind}?`,
    message: `${item.name || item.id} will be removed. This action cannot be undone.`,
    onConfirm: () => { onYes(); close(); showToast(`${item.name || item.id} deleted`, "warning"); },
  });

  return (
    <div className="min-h-screen bg-[#faf8f3] flex">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..600&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
        body { font-family: 'DM Sans', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
        .font-serif { font-family: 'Fraunces', Georgia, serif; }
        .font-mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #f5f3ec; }
        ::-webkit-scrollbar-thumb { background: #d6cfba; }
        ::-webkit-scrollbar-thumb:hover { background: #b8af96; }
      `}</style>

      <Sidebar active={active} setActive={setActive} />

      <main className="flex-1 min-w-0 flex flex-col">
        <Topbar title={meta.title} eyebrow={meta.eyebrow} />
        <div className="flex-1">
          {active === "dashboard" && (
            <Dashboard products={products} movements={movements} onJump={setActive} />
          )}
          {active === "products" && (
            <Products
              products={products}
              onView={(p) => setDialog({ kind: "product", mode: "view", data: p })}
              onEdit={(p) => setDialog({ kind: "product", mode: "edit", data: p })}
              onCreate={() => setDialog({ kind: "product", mode: "create", data: null })}
              onDelete={(p) => askDelete("product", p, () => setProducts((prev) => prev.filter((x) => x.id !== p.id)))}
            />
          )}
          {active === "movements" && (
            <Movements
              movements={movements}
              onCreate={() => setDialog({ kind: "movement" })}
            />
          )}
          {active === "purchases" && (
            <PurchaseOrders
              purchaseOrders={purchaseOrders}
              onView={(po) => setDialog({ kind: "po", mode: "view", data: po })}
              onEdit={(po) => setDialog({ kind: "po", mode: "edit", data: po })}
              onCreate={() => setDialog({ kind: "po", mode: "create", data: null })}
              onDelete={(po) => askDelete("purchase order", po, () => setPurchaseOrders((prev) => prev.filter((x) => x.id !== po.id)))}
            />
          )}
          {active === "sales" && (
            <SalesOrders
              salesOrders={salesOrders}
              onView={(so) => setDialog({ kind: "so", mode: "view", data: so })}
              onEdit={(so) => setDialog({ kind: "so", mode: "edit", data: so })}
              onCreate={() => setDialog({ kind: "so", mode: "create", data: null })}
              onDelete={(so) => askDelete("sales order", so, () => setSalesOrders((prev) => prev.filter((x) => x.id !== so.id)))}
            />
          )}
          {active === "suppliers" && (
            <Suppliers
              suppliers={suppliers}
              onView={(s) => setDialog({ kind: "supplier", mode: "view", data: s })}
              onEdit={(s) => setDialog({ kind: "supplier", mode: "edit", data: s })}
              onCreate={() => setDialog({ kind: "supplier", mode: "create", data: null })}
              onDelete={(s) => askDelete("supplier", s, () => setSuppliers((prev) => prev.filter((x) => x.id !== s.id)))}
            />
          )}
          {active === "warehouses" && (
            <Warehouses
              warehouses={warehouses}
              onView={(w) => setDialog({ kind: "warehouse", mode: "view", data: w })}
              onEdit={(w) => setDialog({ kind: "warehouse", mode: "edit", data: w })}
              onCreate={() => setDialog({ kind: "warehouse", mode: "create", data: null })}
              onDelete={(w) => askDelete("warehouse", w, () => setWarehouses((prev) => prev.filter((x) => x.id !== w.id)))}
            />
          )}
          {active === "reports" && <Reports products={products} />}
          {active === "settings" && <SettingsPlaceholder />}
        </div>
      </main>

      {/* Modals */}
      <ProductModal
        open={dialog?.kind === "product"}
        mode={dialog?.mode}
        initial={dialog?.data}
        suppliers={suppliers}
        warehouses={warehouses}
        products={products}
        onClose={close}
        onSave={saveProduct}
      />
      <SupplierModal
        open={dialog?.kind === "supplier"}
        mode={dialog?.mode}
        initial={dialog?.data}
        suppliers={suppliers}
        onClose={close}
        onSave={saveSupplier}
      />
      <WarehouseModal
        open={dialog?.kind === "warehouse"}
        mode={dialog?.mode}
        initial={dialog?.data}
        warehouses={warehouses}
        onClose={close}
        onSave={saveWarehouse}
      />
      <PurchaseOrderModal
        open={dialog?.kind === "po"}
        mode={dialog?.mode}
        initial={dialog?.data}
        suppliers={suppliers}
        purchaseOrders={purchaseOrders}
        onClose={close}
        onSave={savePO}
      />
      <SalesOrderModal
        open={dialog?.kind === "so"}
        mode={dialog?.mode}
        initial={dialog?.data}
        salesOrders={salesOrders}
        onClose={close}
        onSave={saveSO}
      />
      <MovementModal
        open={dialog?.kind === "movement"}
        products={products}
        warehouses={warehouses}
        movements={movements}
        onClose={close}
        onSave={saveMovement}
      />
      <Confirm
        open={dialog?.kind === "confirm"}
        title={dialog?.title}
        message={dialog?.message}
        confirmLabel="Delete"
        danger
        onClose={close}
        onConfirm={dialog?.onConfirm || close}
      />

      <Toast toast={toast} />
    </div>
  );
}
