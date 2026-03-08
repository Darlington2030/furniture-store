import { Link } from "react-router-dom";
import { CheckCircle, Package, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const OrderSuccess = () => {
  const orderNumber = `NYM-${Date.now().toString(36).toUpperCase()}`;
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 7);

  return (
    <div className="container mx-auto flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.5 }}
      >
        <CheckCircle className="mx-auto h-20 w-20 text-olive" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h1 className="mt-6 font-display text-3xl font-bold text-foreground">
          Order Confirmed!
        </h1>
        <p className="mt-2 text-muted-foreground">
          Thank you for shopping with Nyumba Furniture
        </p>

        <div className="mx-auto mt-8 max-w-sm rounded-xl border border-border bg-card p-6 text-left">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Order Number</span>
              <span className="font-mono font-semibold text-foreground">
                {orderNumber}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment</span>
              <span className="font-medium text-olive">M-Pesa Confirmed</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Est. Delivery</span>
              <span className="font-medium text-foreground">
                {deliveryDate.toLocaleDateString("en-KE", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Package className="h-4 w-4" />
          You'll receive an SMS with tracking details
        </div>

        <Link
          to="/products"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground"
        >
          Continue Shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
