import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/60 mt-24 bg-secondary/40">
    <div className="container-narrow py-16 grid gap-12 md:grid-cols-4">
      <div className="md:col-span-1">
        <h3 className="font-serif text-2xl tracking-[0.3em] mb-4">AURUM</h3>
        <p className="text-sm text-muted-foreground leading-relaxed font-light">
          Fine, minimalist jewellery designed in studio and crafted to last a lifetime.
        </p>
      </div>

      <div>
        <p className="eyebrow mb-4">Shop</p>
        <ul className="space-y-2 text-sm font-light">
          <li><Link to="/shop?category=Necklaces" className="link-underline">Necklaces</Link></li>
          <li><Link to="/shop?category=Earrings" className="link-underline">Earrings</Link></li>
          <li><Link to="/shop?category=Rings" className="link-underline">Rings</Link></li>
          <li><Link to="/shop?category=Bracelets" className="link-underline">Bracelets</Link></li>
        </ul>
      </div>

      <div>
        <p className="eyebrow mb-4">Studio</p>
        <ul className="space-y-2 text-sm font-light">
          <li><a href="#" className="link-underline">Our story</a></li>
          <li><a href="#" className="link-underline">Materials</a></li>
          <li><a href="#" className="link-underline">Care guide</a></li>
          <li><a href="#" className="link-underline">Contact</a></li>
        </ul>
      </div>

      <div>
        <p className="eyebrow mb-4">Stay close</p>
        <p className="text-sm text-muted-foreground mb-4 font-light">New arrivals, quietly delivered.</p>
        <form className="flex border-b border-foreground/30 pb-1">
          <input type="email" placeholder="email address" className="bg-transparent flex-1 text-sm outline-none placeholder:text-muted-foreground" />
          <button type="submit" className="text-sm font-light hover:text-gold transition">→</button>
        </form>
        <div className="flex gap-4 mt-6 text-foreground/70">
          <a href="#" aria-label="Instagram"><Instagram className="w-4 h-4 hover:text-gold transition" /></a>
          <a href="#" aria-label="Facebook"><Facebook className="w-4 h-4 hover:text-gold transition" /></a>
          <a href="mailto:hello@aurum.co" aria-label="Email"><Mail className="w-4 h-4 hover:text-gold transition" /></a>
        </div>
      </div>
    </div>
    <div className="border-t border-border/60">
      <div className="container-narrow py-6 text-xs text-muted-foreground flex flex-col md:flex-row justify-between gap-2">
        <p>© {new Date().getFullYear()} Aurum. All rights reserved.</p>
        <p>Crafted with care.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
