import { Heart, ArrowRight, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/data/products";
import { useToast } from "@/hooks/use-toast";

export default function AccountWishlist() {
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);
  const { toast } = useToast();

  const handleMoveToCart = (product: typeof items[0]) => {
    addToCart(product);
    removeItem(product.id);
    toast({ title: "Moved to cart", description: `${product.name} has been added to your cart.` });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Wishlist</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {items.length} saved item{items.length !== 1 ? "s" : ""}
        </p>
      </div>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border border-border bg-card py-20 text-center"
        >
          <Heart className="mx-auto h-12 w-12 text-muted-foreground/30" />
          <h3 className="mt-4 text-sm font-semibold text-foreground">Your wishlist is empty</h3>
          <p className="mt-1 text-xs text-muted-foreground">Save furniture pieces you love for later.</p>
          <Link
            to="/products"
            className="mt-5 inline-flex items-center gap-1 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
          >
            Browse Furniture <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group overflow-hidden rounded-xl border border-border bg-card"
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>
                <div className="p-4">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-sm font-semibold text-foreground transition-colors hover:text-primary">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="mt-1 text-xs text-muted-foreground">{product.material}</p>
                  <p className="mt-2 text-base font-bold text-foreground">{formatPrice(product.price)}</p>

                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => handleMoveToCart(product)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" /> Move to Cart
                    </button>
                    <button
                      onClick={() => removeItem(product.id)}
                      className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
