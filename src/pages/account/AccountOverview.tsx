import { Link } from "react-router-dom";
import { Package, Heart, MapPin, TrendingUp, ArrowRight, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useOrderStore } from "@/store/orderStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useAddressStore } from "@/store/addressStore";
import { useProfileStore } from "@/store/profileStore";
import { formatPrice } from "@/data/products";
import { StatusBadge } from "@/components/dashboard/StatusBadge";

const fadeIn = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } };

export default function AccountOverview() {
  const orders = useOrderStore((s) => s.orders);
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const addressCount = useAddressStore((s) => s.addresses.length);
  const profile = useProfileStore((s) => s.profile);

  const totalSpent = orders.reduce((s, o) => s + o.totalPrice, 0);
  const pendingOrders = orders.filter((o) => o.status !== "delivered");
  const recentOrders = orders.slice(0, 3);

  const stats = [
    { label: "Total Orders", value: orders.length, icon: Package, color: "text-primary" },
    { label: "Total Spent", value: formatPrice(totalSpent), icon: TrendingUp, color: "text-accent" },
    { label: "Wishlist", value: wishlistCount, icon: Heart, color: "text-destructive" },
    { label: "Saved Addresses", value: addressCount, icon: MapPin, color: "text-primary" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Welcome back, {profile.name.split(" ")[0]}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Here's a quick overview of your account activity.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            {...fadeIn}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-border bg-card p-5"
          >
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
            <p className="mt-3 text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Pending deliveries */}
      {pendingOrders.length > 0 && (
        <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="rounded-xl border border-border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Clock className="h-4 w-4 text-accent" /> Pending Deliveries
            </h2>
            <Link to="/account/orders" className="text-xs font-medium text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {pendingOrders.slice(0, 3).map((order) => (
              <div key={order.id} className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{order.id}</p>
                  <p className="text-xs text-muted-foreground">
                    {order.items.length} item{order.items.length > 1 ? "s" : ""} · {formatPrice(order.totalPrice)}
                  </p>
                </div>
                <StatusBadge status={order.status} />
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Recent orders */}
      <motion.div {...fadeIn} transition={{ delay: 0.3 }} className="rounded-xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">Recent Orders</h2>
          <Link
            to="/account/orders"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            All orders <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="py-12 text-center">
            <Package className="mx-auto h-10 w-10 text-muted-foreground/40" />
            <p className="mt-3 text-sm text-muted-foreground">No orders yet</p>
            <Link
              to="/products"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Start shopping <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-foreground">{order.id}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleDateString("en-KE", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-foreground">
                    {formatPrice(order.totalPrice)}
                  </span>
                  <StatusBadge status={order.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
