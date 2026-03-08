import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Star, Truck, CheckCircle, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { getProductById, getProductsByCategory, formatPrice } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import ProductCard from "@/components/ProductCard";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || "");
  const addItem = useCartStore((s) => s.addItem);
  const { hasItem, toggleItem } = useWishlistStore();
  const wishlisted = product ? hasItem(product.id) : false;

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold">Product Not Found</h1>
        <Link to="/products" className="mt-4 inline-block text-sm text-accent underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  const related = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    addItem(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <Link
        to="/products"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Shop
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="overflow-hidden rounded-2xl bg-card"
        >
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col"
        >
          {product.isNew && (
            <span className="mb-2 w-fit rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-foreground">
              New Arrival
            </span>
          )}

          <h1 className="font-display text-3xl font-bold text-foreground lg:text-4xl">
            {product.name}
          </h1>

          <div className="mt-2 flex items-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                      ? "fill-accent text-accent"
                      : "text-border"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {product.rating} · {product.reviews} reviews
            </span>
          </div>

          <p className="mt-6 font-display text-3xl font-bold text-primary">
            {formatPrice(product.price)}
          </p>

          <p className="mt-4 leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* Meta */}
          <div className="mt-6 space-y-3 border-t border-border pt-6">
            <div className="flex items-center gap-3 text-sm">
              <span className="w-20 text-muted-foreground">Material</span>
              <span className="font-medium text-foreground">{product.material}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="w-20 text-muted-foreground">Colors</span>
              <span className="font-medium text-foreground">
                {product.colors.join(", ")}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Truck className="h-4 w-4 text-accent" />
              <span className="text-foreground">
                Delivery in {product.deliveryDays} business days
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle className="h-4 w-4 text-olive" />
              <span className="text-foreground">
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex gap-3">
            <button
              onClick={handleAdd}
              disabled={!product.inStock}
              className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingCart className="h-5 w-5" />
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </button>
            <button
              onClick={() => {
                toggleItem(product);
                toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist");
              }}
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-border transition-all hover:scale-105"
            >
              <Heart
                className={`h-5 w-5 transition-colors ${wishlisted ? "fill-destructive text-destructive" : "text-muted-foreground"}`}
              />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 font-display text-2xl font-bold text-foreground">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
