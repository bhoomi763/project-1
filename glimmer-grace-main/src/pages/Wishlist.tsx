import { Link } from "react-router-dom";
import { useShop } from "@/context/ShopContext";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const Wishlist = () => {
  const { wishlist } = useShop();
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="container-narrow py-16 md:py-24">
      <div className="text-center mb-12">
        <p className="eyebrow mb-3">Saved for later</p>
        <h1 className="font-serif text-4xl md:text-5xl">Wishlist</h1>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground font-light mb-6">Pieces you love will live here.</p>
          <Link to="/shop" className="inline-block px-8 py-3.5 bg-foreground text-background text-xs uppercase tracking-[0.25em] hover:bg-gold-deep transition-colors">
            Explore the collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
