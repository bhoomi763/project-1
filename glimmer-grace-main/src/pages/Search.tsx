import { useState } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Search as SearchIcon } from "lucide-react";

const Search = () => {
  const [q, setQ] = useState("");
  const results = q.trim().length === 0
    ? []
    : products.filter((p) =>
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.category.toLowerCase().includes(q.toLowerCase()) ||
        p.description.toLowerCase().includes(q.toLowerCase())
      );

  return (
    <div className="container-narrow py-16 md:py-24">
      <div className="text-center mb-10">
        <p className="eyebrow mb-3">Find your piece</p>
        <h1 className="font-serif text-4xl md:text-5xl">Search</h1>
      </div>

      <div className="max-w-xl mx-auto flex items-center border-b border-foreground/40 pb-2 mb-12">
        <SearchIcon className="w-4 h-4 text-muted-foreground mr-3" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search necklaces, rings, pearls…"
          className="flex-1 bg-transparent outline-none text-base font-light placeholder:text-muted-foreground"
        />
      </div>

      {q && (
        <p className="text-xs text-muted-foreground mb-6 text-center">
          {results.length} result{results.length === 1 ? "" : "s"} for "{q}"
        </p>
      )}

      {results.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {results.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default Search;
