import { Link } from "react-router-dom";
import { Minus, Plus, X } from "lucide-react";
import { useShop } from "@/context/ShopContext";

const Cart = () => {
  const { cart, updateQty, removeFromCart, cartTotal } = useShop();

  if (cart.length === 0) {
    return (
      <div className="container-narrow py-32 text-center">
        <p className="eyebrow mb-4">Your cart</p>
        <h1 className="font-serif text-4xl mb-6">Nothing here yet.</h1>
        <Link to="/shop" className="inline-block px-8 py-3.5 bg-foreground text-background text-xs uppercase tracking-[0.25em] hover:bg-gold-deep transition-colors">
          Discover the collection
        </Link>
      </div>
    );
  }

  return (
    <div className="container-narrow py-16 md:py-24">
      <div className="text-center mb-12">
        <p className="eyebrow mb-3">Your selection</p>
        <h1 className="font-serif text-4xl md:text-5xl">Cart</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 divide-y divide-border border-y border-border">
          {cart.map(({ product, qty }) => (
            <div key={product.id} className="flex gap-6 py-6">
              <Link to={`/product/${product.id}`} className="w-24 h-32 sm:w-28 sm:h-36 shrink-0 bg-muted overflow-hidden">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{product.category}</p>
                    <Link to={`/product/${product.id}`} className="font-serif text-xl mt-1 block hover:text-gold-deep">{product.name}</Link>
                  </div>
                  <button onClick={() => removeFromCart(product.id)} className="text-muted-foreground hover:text-foreground p-1">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-auto flex justify-between items-end">
                  <div className="flex items-center border border-border">
                    <button onClick={() => updateQty(product.id, qty - 1)} className="p-2 hover:bg-secondary"><Minus className="w-3 h-3" /></button>
                    <span className="px-4 text-sm">{qty}</span>
                    <button onClick={() => updateQty(product.id, qty + 1)} className="p-2 hover:bg-secondary"><Plus className="w-3 h-3" /></button>
                  </div>
                  <p className="font-serif text-lg">${product.price * qty}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="bg-secondary/50 p-8 h-fit">
          <h2 className="font-serif text-2xl mb-6">Summary</h2>
          <div className="space-y-3 text-sm font-light pb-6 border-b border-border">
            <div className="flex justify-between"><span>Subtotal</span><span>${cartTotal}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>Complimentary</span></div>
          </div>
          <div className="flex justify-between font-serif text-xl py-6">
            <span>Total</span><span>${cartTotal}</span>
          </div>
          <Link to="/checkout" className="block w-full py-4 bg-foreground text-background text-xs uppercase tracking-[0.25em] text-center hover:bg-gold-deep transition-colors">
            Proceed to Checkout
          </Link>
          <Link to="/shop" className="block text-center mt-4 text-sm link-underline mx-auto w-fit">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
