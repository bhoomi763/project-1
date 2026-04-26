import { Link } from "react-router-dom";
import hero from "@/assets/hero.jpg";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const Home = () => {
  const featured = products.filter((p) => p.featured);
  return (
    <>
      {/* Hero */}
      <section className="relative h-[88vh] min-h-[560px] overflow-hidden">
        <img
          src={hero}
          alt="A delicate gold chain on cream silk"
          className="absolute inset-0 w-full h-full object-cover"
          width={1600}
          height={1200}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ivory/70 via-ivory/30 to-transparent" />
        <div className="relative container-narrow h-full flex items-center">
          <div className="max-w-xl animate-fade-up">
            <p className="eyebrow mb-6">New Collection — Spring</p>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] mb-6">
              Worn quietly,<br /> remembered always.
            </h1>
            <p className="text-base md:text-lg text-foreground/70 font-light max-w-md mb-10 leading-relaxed">
              Heirloom-grade fine jewellery, designed for the everyday and crafted to outlast it.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="px-8 py-3.5 bg-foreground text-background text-xs uppercase tracking-[0.25em] hover:bg-gold-deep transition-colors duration-500"
              >
                Shop the Collection
              </Link>
              <Link
                to="/shop?category=Necklaces"
                className="px-8 py-3.5 border border-foreground/40 text-xs uppercase tracking-[0.25em] hover:bg-foreground hover:text-background transition-all duration-500"
              >
                Explore Necklaces
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-narrow py-24">
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Shop by category</p>
          <h2 className="font-serif text-4xl md:text-5xl">A considered edit</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat) => {
            const sample = products.find((p) => p.category === cat);
            return (
              <Link
                key={cat}
                to={`/shop?category=${cat}`}
                className="group block"
              >
                <div className="aspect-square overflow-hidden bg-muted mb-4">
                  <img
                    src={sample?.images[0]}
                    alt={cat}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-center font-serif text-lg tracking-wider">{cat}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section className="container-narrow py-12 md:py-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="eyebrow mb-3">Featured</p>
            <h2 className="font-serif text-4xl md:text-5xl">Quiet essentials</h2>
          </div>
          <Link to="/shop" className="hidden md:inline-block text-sm link-underline">View all</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Editorial */}
      <section className="bg-secondary/50 py-24 mt-12">
        <div className="container-narrow grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="eyebrow mb-4">Our craft</p>
            <h2 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">
              Made by hand,<br />in small numbers.
            </h2>
            <p className="text-foreground/70 font-light leading-relaxed mb-8">
              Every Aurum piece is crafted in our studio from recycled gold and ethically sourced stones — a slow practice in a fast world.
            </p>
            <Link to="/shop" className="text-sm uppercase tracking-[0.25em] link-underline">
              Discover the studio
            </Link>
          </div>
          <div className="aspect-[4/5] overflow-hidden">
            <img src={products[2].images[0]} alt="Solitaire ring" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
