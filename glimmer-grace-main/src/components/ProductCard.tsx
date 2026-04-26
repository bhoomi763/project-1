import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Product } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { cn } from "@/lib/utils";

const ProductCard = ({ product }: { product: Product }) => {
  const { toggleWishlist, isWished } = useShop();
  const wished = isWished(product.id);

  return (
    <div className="product-card group animate-fade-up">
      <div className="relative product-card-image aspect-[4/5] mb-4">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img src={product.images[0]} alt={product.name} loading="lazy" />
        </Link>
        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
          aria-label="Add to wishlist"
        >
          <Heart className={cn("w-4 h-4", wished && "fill-foreground")} />
        </button>
      </div>
      <Link to={`/product/${product.id}`} className="block">
        <h3 className="font-serif text-lg tracking-wide">{product.name}</h3>
        <p className="text-sm text-muted-foreground mt-1 font-light">${product.price}</p>
      </Link>
    </div>
  );
};

export default ProductCard;
