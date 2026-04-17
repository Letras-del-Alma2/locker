"use client";

import { useMemo, useState } from "react";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  createdAt: number;
};

function formatPrice(value: number) {
  try {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `$${value.toFixed(2)}`;
  }
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const isValid = useMemo(() => {
    const p = Number(price);
    return name.trim().length > 0 && description.trim().length > 0 && Number.isFinite(p) && p > 0;
  }, [name, description, price]);

  function addProduct() {
    if (!isValid) return;
    const p = Number(price);

    const next: Product = {
      id: crypto.randomUUID(),
      name: name.trim(),
      description: description.trim(),
      price: p,
      createdAt: Date.now(),
    };

    setProducts((prev) => [next, ...prev]);
    setName("");
    setDescription("");
    setPrice("");
  }

  return (
    <div className="min-h-full flex flex-col bg-[#FFFBDB] text-zinc-900">
      <header className="sticky top-0 z-10 border-b border-black/10 bg-gradient-to-r from-[#CEFFB4] via-[#B6F0FF] via-[#FF7F96] to-[#C9A7EB]">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="rounded-2xl bg-[#FFFBDB]/90 px-4 py-2 shadow-sm ring-1 ring-black/10 backdrop-blur">
              <span className="bg-gradient-to-r from-[#CEFFB4] via-[#B6F0FF] via-[#FF7F96] to-[#C9A7EB] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
                Locker
              </span>
            </div>
            <div className="hidden sm:block rounded-2xl bg-[#FFFBDB]/85 px-4 py-2 text-sm font-semibold ring-1 ring-black/10">
              Alta y listado de productos
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-3xl bg-white/70 p-6 shadow-sm ring-1 ring-black/10 backdrop-blur">
            <div className="mb-5">
              <h2 className="text-xl font-bold tracking-tight">Alta de producto</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Completá los campos y presioná “Agregar producto”.
              </p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <div className="mb-1 text-sm font-semibold">Nombre del producto</div>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej: Auriculares"
                  className="w-full rounded-2xl border border-black/10 bg-[#FFFBDB]/70 px-4 py-3 outline-none ring-0 transition focus:border-black/20 focus:bg-[#FFFBDB]"
                />
              </label>

              <label className="block">
                <div className="mb-1 text-sm font-semibold">Detalle o descripción</div>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ej: Inalámbricos, cancelación de ruido…"
                  rows={4}
                  className="w-full resize-none rounded-2xl border border-black/10 bg-[#FFFBDB]/70 px-4 py-3 outline-none transition focus:border-black/20 focus:bg-[#FFFBDB]"
                />
              </label>

              <label className="block">
                <div className="mb-1 text-sm font-semibold">Valor o precio</div>
                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  inputMode="decimal"
                  placeholder="Ej: 24999.99"
                  className="w-full rounded-2xl border border-black/10 bg-[#FFFBDB]/70 px-4 py-3 outline-none transition focus:border-black/20 focus:bg-[#FFFBDB]"
                />
              </label>

              <button
                type="button"
                onClick={addProduct}
                disabled={!isValid}
                className="group relative w-full overflow-hidden rounded-2xl px-5 py-3 font-bold text-zinc-900 shadow-sm ring-1 ring-black/10 transition disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#CEFFB4] via-[#B6F0FF] via-[#C9A7EB] to-[#FF7F96] opacity-100 transition group-hover:opacity-90" />
                <span className="absolute inset-0 bg-gradient-to-r from-[#B6F0FF] via-[#CEFFB4] via-[#FFFBDB] to-[#EF5B5B] opacity-0 transition group-hover:opacity-100" />
                <span className="relative">Agregar producto</span>
              </button>
            </div>
          </section>

          <section className="rounded-3xl bg-white/70 p-6 shadow-sm ring-1 ring-black/10 backdrop-blur">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Productos</h2>
                <p className="mt-1 text-sm text-zinc-600">
                  {products.length === 0
                    ? "Todavía no hay productos cargados."
                    : `Mostrando ${products.length} producto(s).`}
                </p>
              </div>
              <div className="hidden sm:block rounded-2xl bg-[#FFFBDB]/80 px-3 py-2 text-xs font-semibold ring-1 ring-black/10">
                Fondo: #FFFBDB
              </div>
            </div>

            <div className="space-y-3">
              {products.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-black/15 bg-[#FFFBDB]/60 p-6 text-sm text-zinc-700">
                  Cargá tu primer producto desde el formulario de la izquierda.
                </div>
              ) : (
                products.map((p) => (
                  <article
                    key={p.id}
                    className="rounded-2xl bg-gradient-to-r from-[#CEFFB4]/70 via-[#B6F0FF]/70 to-[#C9A7EB]/70 p-[1px]"
                  >
                    <div className="rounded-2xl bg-white/80 p-4 ring-1 ring-black/10">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="truncate text-base font-extrabold">{p.name}</h3>
                          <p className="mt-1 line-clamp-2 text-sm text-zinc-700">{p.description}</p>
                        </div>
                        <div className="shrink-0 rounded-2xl bg-gradient-to-r from-[#CEFFB4] via-[#B6F0FF] via-[#FFFBDB] to-[#C9A7EB] px-3 py-2 text-sm font-extrabold text-zinc-900 ring-1 ring-black/10">
                          {formatPrice(p.price)}
                        </div>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="mt-auto border-t border-black/10 bg-gradient-to-r from-[#CEFFB4] via-[#B6F0FF] via-[#FF7F96] to-[#C9A7EB]">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <div className="rounded-2xl bg-[#FFFBDB]/90 px-4 py-3 text-center text-base font-extrabold tracking-tight text-zinc-900 ring-1 ring-black/10">
            Valeria Guadalupe Fernandez Ortega 6CPGM
          </div>
        </div>
      </footer>
    </div>
  );
}
