import { Link, NavLink } from "react-router-dom";
import { Heart, Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { useShop } from "@/context/ShopContext";

const Navbar = () => {
  const { cartCount, wishlist } = useShop();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/shop", label: "Shop" },
    { to: "/shop?category=Necklaces", label: "Necklaces" },
    { to: "/shop?category=Earrings", label: "Earrings" },
    { to: "/shop?category=Rings", label: "Rings" },
    { to: "/shop?category=Bracelets", label: "Bracelets" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
      <div className="container-narrow flex items-center justify-between h-16 md:h-20">
        <button
          className="md:hidden p-2 -ml-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <nav className="hidden md:flex items-center gap-8 text-sm font-light flex-1">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              className="link-underline text-foreground/80 hover:text-foreground"
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/" className="font-serif text-2xl md:text-3xl tracking-[0.3em] absolute left-1/2 -translate-x-1/2">
          AURUM
        </Link>

        <div className="flex items-center gap-1 md:gap-3 flex-1 justify-end">
          <Link to="/search" className="p-2 hover:text-gold transition-colors" aria-label="Search">
            <Search className="w-[18px] h-[18px]" />
          </Link>
          <Link to="/wishlist" className="p-2 hover:text-gold transition-colors relative" aria-label="Wishlist">
            <Heart className="w-[18px] h-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-foreground text-background text-[10px] rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link to="/login" className="p-2 hover:text-gold transition-colors hidden sm:inline-flex" aria-label="Account">
            <User className="w-[18px] h-[18px]" />
          </Link>
          <Link to="/cart" className="p-2 hover:text-gold transition-colors relative" aria-label="Cart">
            <ShoppingBag className="w-[18px] h-[18px]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-foreground text-background text-[10px] rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border/60 bg-background animate-fade-in">
          <div className="container-narrow py-4 flex flex-col gap-3 text-sm">
            {links.map((l) => (
              <NavLink
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2 text-foreground/80"
              >
                {l.label}
              </NavLink>
            ))}
            <NavLink to="/login" onClick={() => setOpen(false)} className="py-2 text-foreground/80">Account</NavLink>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
