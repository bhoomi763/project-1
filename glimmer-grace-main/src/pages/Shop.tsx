import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { products, categories, Category } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const Shop = () => {
  const [params, setParams] = useSearchParams();
  const activeCat = (params.get("category") as Category | null) ?? null;
  const [maxPrice, setMaxPrice] = useState<number>(500);
  const [sort, setSort] = useState<"featured" | "low" | "high">("featured");

  const setCat = (c: Category | null) => {
    if (c) params.set("category", c); else params.delete("category");
    setParams(params, { replace: true });
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);
    if (activeCat) list = list.filter((p) => p.category === activeCat);
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCat, maxPrice, sort]);

  return (
    <div className="container-narrow py-16 md:py-24">
      <div className="text-center mb-16">
        <p className="eyebrow mb-4">Shop</p>
        <h1 className="font-serif text-4xl md:text-6xl">{activeCat ?? "The Collection"}</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        <aside className="lg:w-60 shrink-0 space-y-10">
          <div>
            <p className="eyebrow mb-4">Category</p>
            <ul className="space-y-2 text-sm font-light">
              <li>
                <button
                  onClick={() => setCat(null)}
                  className={`link-underline ${!activeCat ? "text-gold-deep" : ""}`}
                >
                  All
                </button>
              </li>
              {categories.map((c) => (
                <li key={c}>
                  <button
                    onClick={() => setCat(c)}
                    className={`link-underline ${activeCat === c ? "text-gold-deep" : ""}`}
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Max price</p>
            <input
              type="range"
              min={50}
              max={500}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-gold"
            />
            <p className="text-sm font-light mt-2 text-muted-foreground">Up to ${maxPrice}</p>
          </div>

          <div>
            <p className="eyebrow mb-4">Sort</p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="w-full bg-transparent border-b border-foreground/30 py-2 text-sm font-light outline-none"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </aside>

        <section className="flex-1">
          <p className="text-xs text-muted-foreground mb-6">{filtered.length} pieces</p>
          {filtered.length === 0 ? (
            <p className="text-muted-foreground font-light py-20 text-center">No pieces match these filters.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Shop;
