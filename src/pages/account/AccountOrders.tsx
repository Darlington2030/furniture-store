import { useState } from "react";
import { Package, ArrowRight, CheckCircle2, Truck, BoxIcon, ClipboardList, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useOrderStore, OrderStatus } from "@/store/orderStore";
import { formatPrice } from "@/data/products";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import type { Order } from "@/store/orderStore";

const statusSteps: { status: OrderStatus; label: string; icon: typeof Package }[] = [
  { status: "pending", label: "Order Placed", icon: ClipboardList },
  { status: "confirmed", label: "Confirmed", icon: CheckCircle2 },
  { status: "processing", label: "Processing", icon: BoxIcon },
  { status: "out-for-delivery", label: "Out for Delivery", icon: Truck },
  { status: "delivered", label: "Delivered", icon: MapPin },
];

function OrderTimeline({ currentStatus }: { currentStatus: OrderStatus }) {
  const currentIndex = statusSteps.findIndex((s) => s.status === currentStatus);

  return (
    <div className="relative flex items-center justify-between py-6">
      {/* Line */}
      <div className="absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2 bg-border" />
      <div
        className="absolute left-0 top-1/2 h-0.5 -translate-y-1/2 bg-primary transition-all duration-500"
        style={{ width: `${(currentIndex / (statusSteps.length - 1)) * 100}%` }}
      />

      {statusSteps.map((step, i) => {
        const isComplete = i <= currentIndex;
        return (
          <div key={step.status} className="relative z-10 flex flex-col items-center gap-1.5">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors ${
                isComplete
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground"
              }`}
            >
              <step.icon className="h-4 w-4" />
            </div>
            <span className={`text-[10px] font-medium ${isComplete ? "text-foreground" : "text-muted-foreground"}`}>
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function AccountOrders() {
  const orders = useOrderStore((s) => s.orders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">My Orders</h1>
        <p className="mt-1 text-sm text-muted-foreground">Track and manage your furniture orders.</p>
      </div>

      {orders.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border border-border bg-card py-20 text-center"
        >
          <Package className="mx-auto h-12 w-12 text-muted-foreground/30" />
          <h3 className="mt-4 text-sm font-semibold text-foreground">No orders yet</h3>
          <p className="mt-1 text-xs text-muted-foreground">Browse our collection and place your first order.</p>
          <Link
            to="/products"
            className="mt-5 inline-flex items-center gap-1 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
          >
            Shop Now <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-3">
          {orders.map((order, i) => (
            <motion.button
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setSelectedOrder(order)}
              className="w-full rounded-xl border border-border bg-card p-5 text-left transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">{order.id}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleDateString("en-KE", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                    {" · "}
                    {order.items.length} item{order.items.length > 1 ? "s" : ""}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-sm font-bold text-foreground">{formatPrice(order.totalPrice)}</span>
                  <StatusBadge status={order.status} />
                </div>
              </div>

              {/* Mini item previews */}
              <div className="mt-3 flex gap-2">
                {order.items.slice(0, 4).map((item) => (
                  <div key={item.product.id} className="h-12 w-12 overflow-hidden rounded-lg border border-border">
                    <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                  </div>
                ))}
                {order.items.length > 4 && (
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-secondary text-xs font-medium text-muted-foreground">
                    +{order.items.length - 4}
                  </div>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      )}

      {/* Order detail drawer */}
      <Sheet open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <SheetContent className="overflow-y-auto sm:max-w-lg">
          {selectedOrder && (
            <>
              <SheetHeader>
                <SheetTitle className="font-display">Order {selectedOrder.id}</SheetTitle>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Timeline */}
                <OrderTimeline currentStatus={selectedOrder.status} />

                {/* Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Payment</p>
                    <StatusBadge status={selectedOrder.paymentStatus} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Delivery</p>
                    <p className="font-medium text-foreground">{selectedOrder.deliveryLocation}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="font-medium text-foreground">{selectedOrder.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Est. Delivery</p>
                    <p className="font-medium text-foreground">
                      {new Date(selectedOrder.estimatedDelivery).toLocaleDateString("en-KE", {
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                  </div>
                </div>

                {/* Items */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-foreground">Items</h3>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item) => (
                      <div key={item.product.id} className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                          <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-foreground">{item.product.name}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-semibold text-foreground">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <span className="text-sm text-muted-foreground">Total</span>
                  <span className="text-lg font-bold text-foreground">{formatPrice(selectedOrder.totalPrice)}</span>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
