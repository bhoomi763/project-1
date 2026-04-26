import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShop } from "@/context/ShopContext";
import { toast } from "sonner";

const Field = ({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className="block">
    <span className="eyebrow block mb-2">{label}</span>
    <input
      {...props}
      className="w-full bg-transparent border-b border-foreground/30 py-2 text-sm font-light outline-none focus:border-foreground transition"
    />
  </label>
);

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useShop();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      clearCart();
      toast.success("Order placed. Thank you.");
      navigate("/");
    }, 800);
  };

  return (
    <div className="container-narrow py-16 md:py-24">
      <div className="text-center mb-12">
        <p className="eyebrow mb-3">Final step</p>
        <h1 className="font-serif text-4xl md:text-5xl">Checkout</h1>
      </div>

      <form onSubmit={onSubmit} className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="font-serif text-2xl mb-6">Contact</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="Email" type="email" required />
              <Field label="Phone" type="tel" />
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl mb-6">Shipping address</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="First name" required />
              <Field label="Last name" required />
              <div className="sm:col-span-2"><Field label="Address" required /></div>
              <Field label="City" required />
              <Field label="Postal code" required />
              <Field label="Country" defaultValue="United States" required />
              <Field label="State / Region" required />
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl mb-6">Payment</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2"><Field label="Card number" placeholder="•••• •••• •••• ••••" required /></div>
              <Field label="Expiry" placeholder="MM / YY" required />
              <Field label="CVC" placeholder="•••" required />
              <div className="sm:col-span-2"><Field label="Name on card" required /></div>
            </div>
            <p className="text-xs text-muted-foreground mt-4 font-light">
              This is a demo checkout — no real payment is processed.
            </p>
          </section>
        </div>

        <aside className="bg-secondary/50 p-8 h-fit lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl mb-6">Order</h2>
          <div className="space-y-4 pb-6 border-b border-border">
            {cart.map(({ product, qty }) => (
              <div key={product.id} className="flex gap-3 text-sm font-light">
                <div className="w-14 h-16 bg-muted shrink-0 overflow-hidden">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex justify-between">
                  <div>
                    <p className="font-serif text-base">{product.name}</p>
                    <p className="text-xs text-muted-foreground">Qty {qty}</p>
                  </div>
                  <p>${product.price * qty}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-sm font-light py-6 border-b border-border">
            <div className="flex justify-between"><span>Subtotal</span><span>${cartTotal}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>Free</span></div>
          </div>
          <div className="flex justify-between font-serif text-xl py-6">
            <span>Total</span><span>${cartTotal}</span>
          </div>
          <button
            type="submit"
            disabled={submitting || cart.length === 0}
            className="w-full py-4 bg-foreground text-background text-xs uppercase tracking-[0.25em] hover:bg-gold-deep transition-colors disabled:opacity-50"
          >
            {submitting ? "Placing order…" : "Place order"}
          </button>
        </aside>
      </form>
    </div>
  );
};

export default Checkout;
