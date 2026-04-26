import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Heart, Minus, Plus } from "lucide-react";
import { getProduct, products } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import ProductCard from "@/components/ProductCard";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const ProductDetail = () => {
  const { id } = useParams();
  const product = getProduct(id || "");
  const { addToCart, toggleWishlist, isWished } = useShop();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return (
      <div className="container-narrow py-32 text-center">
        <h1 className="font-serif text-3xl mb-4">Piece not found</h1>
        <Link to="/shop" className="link-underline text-sm">Return to shop</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const wished = isWished(product.id);

  return (
    <div className="container-narrow py-12 md:py-20">
      <nav className="text-xs text-muted-foreground mb-8 font-light">
        <Link to="/" className="hover:text-foreground">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-foreground">Shop</Link>
        <span className="mx-2">/</span>
        <span>{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
        <div className="space-y-4">
          <div className="aspect-[4/5] overflow-hidden bg-muted">
            <img src={product.images[activeImg]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={cn(
                    "aspect-square overflow-hidden bg-muted border transition-all",
                    activeImg === i ? "border-foreground" : "border-transparent opacity-70"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="md:pt-8">
          <p className="eyebrow mb-3">{product.category}</p>
          <h1 className="font-serif text-4xl md:text-5xl mb-4">{product.name}</h1>
          <p className="text-2xl font-serif mb-8">${product.price}</p>

          <p className="text-foreground/70 font-light leading-relaxed mb-8">{product.description}</p>

          <ul className="space-y-2 mb-10 text-sm font-light text-muted-foreground border-y border-border py-6">
            {product.details.map((d) => <li key={d}>— {d}</li>)}
          </ul>

          <div className="flex items-center gap-6 mb-6">
            <span className="eyebrow">Qty</span>
            <div className="flex items-center border border-border">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 hover:bg-secondary"><Minus className="w-3 h-3" /></button>
              <span className="px-5 text-sm">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="p-3 hover:bg-secondary"><Plus className="w-3 h-3" /></button>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => { addToCart(product, qty); toast.success(`${product.name} added to cart`); }}
              className="flex-1 py-4 bg-foreground text-background text-xs uppercase tracking-[0.25em] hover:bg-gold-deep transition-colors duration-500"
            >
              Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className="px-5 border border-foreground/40 hover:bg-foreground hover:text-background transition-all"
              aria-label="Wishlist"
            >
              <Heart className={cn("w-4 h-4", wished && "fill-current")} />
            </button>
          </div>

          <p className="text-xs text-muted-foreground mt-8 font-light">
            Complimentary shipping & returns. Made to order in 5–7 days.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-32">
          <h2 className="font-serif text-3xl text-center mb-12">You may also love</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
