import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, Headphones, Star } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-living-room.jpg";
import { categories, getFeaturedProducts, formatPrice } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const testimonials = [
  {
    name: "Grace Wanjiku",
    location: "Nairobi",
    text: "The quality of the Nairobi Leather Sofa exceeded my expectations. Delivery was prompt and the team was professional.",
    rating: 5,
  },
  {
    name: "James Odhiambo",
    location: "Kisumu",
    text: "Beautiful dining set! It transformed our home. Lee Furniture truly understands Kenyan homes and our taste in furniture.",
    rating: 5,
  },
  {
    name: "Fatima Hassan",
    location: "Mombasa",
    text: "I was worried about ordering furniture online but Lee Furniture delivered exactly what was shown. M-Pesa payment was seamless.",
    rating: 4,
  },
];

const features = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    desc: "We deliver across Kenya — Nairobi, Mombasa, Kisumu, Nakuru & more",
  },
  {
    icon: Shield,
    title: "Quality Guarantee",
    desc: "Every piece is inspected for quality before leaving our workshop",
  },
  {
    icon: Headphones,
    title: "Expert Support",
    desc: "Our team is ready to help via phone, WhatsApp, or in-store visits",
  },
];

const Index = () => {
  const featured = getFeaturedProducts();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Elegant Kenyan living room with premium furniture"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
        </div>

        <div className="container relative mx-auto px-4 py-24 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl"
          >
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gold-light">
              Premium Kenyan Furniture
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl">
              Craft Your Perfect Home
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/80">
              Handcrafted furniture made with love in Kenya. From living rooms to
              offices, discover pieces that tell your story.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-accent-foreground shadow-lg transition-transform hover:scale-105"
              >
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products?category=sofas"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Browse Sofas
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto grid gap-0 divide-y divide-border px-4 md:grid-cols-3 md:divide-x md:divide-y-0">
          {features.map((f) => (
            <div key={f.title} className="flex items-center gap-4 px-6 py-6">
              <f.icon className="h-8 w-8 shrink-0 text-accent" />
              <div>
                <h3 className="text-sm font-semibold text-foreground">{f.title}</h3>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-20">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground">
            Shop by Category
          </h2>
          <p className="mt-2 text-muted-foreground">
            Find the perfect piece for every room
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={`/products?category=${cat.id}`}
                className="group block overflow-hidden rounded-xl"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="text-center text-sm font-semibold text-primary-foreground">
                      {cat.label}
                    </h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-secondary/50 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground">
                Featured Pieces
              </h2>
              <p className="mt-2 text-muted-foreground">
                Our most loved furniture, handpicked for you
              </p>
            </div>
            <Link
              to="/products"
              className="hidden items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-accent md:flex"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/products"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary"
            >
              View All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-20">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground">
            What Our Customers Say
          </h2>
          <p className="mt-2 text-muted-foreground">
            Trusted by thousands of Kenyan homeowners
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-accent text-accent"
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-foreground">
                "{t.text}"
              </p>
              <div className="mt-4 text-sm">
                <span className="font-semibold text-foreground">{t.name}</span>
                <span className="text-muted-foreground"> · {t.location}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Delivery Coverage CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="font-display text-3xl font-bold">
            We Deliver Across Kenya
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed opacity-80">
            From Nairobi to Mombasa, Kisumu to Nakuru — we bring quality
            furniture right to your doorstep. Fast, safe, and insured delivery.
          </p>
          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-105"
          >
            Start Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
