# inventory

Halcyon — a full-feature demo inventory management UI built with React, Vite, Tailwind, lucide-react, and Recharts.

## Features

- Dashboard with KPIs, stock-flow charts, low-stock alerts, recent activity
- Products: create / view / edit / delete + filter, sort, search, CSV export
- Stock movements: manual entry that mutates linked product stock (in / out / adjust / transfer)
- Purchase orders & sales orders: full CRUD
- Suppliers & warehouses: full CRUD
- Reports: top sellers, inventory health distribution, revenue vs COGS

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173/

## Stack

- React 18 + Vite 5
- Tailwind via CDN (in `index.html`)
- `lucide-react` icons
- `recharts` charts

State is held in memory — refresh resets the demo data.
