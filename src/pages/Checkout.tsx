import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Phone } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/data/products";
import { toast } from "sonner";

const DELIVERY_FEE = 1500;

const kenyanLocations = [
  "Nairobi CBD",
  "Westlands",
  "Karen",
  "Kilimani",
  "Lavington",
  "Kileleshwa",
  "South B/C",
  "Eastleigh",
  "Mombasa",
  "Kisumu",
  "Nakuru",
  "Eldoret",
  "Thika",
  "Other",
];

const Checkout = () => {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCartStore();
  const subtotal = totalPrice();
  const total = subtotal + DELIVERY_FEE;

  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.location) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Validate Kenyan phone number
    const phoneRegex = /^(?:\+254|0)[17]\d{8}$/;
    if (!phoneRegex.test(form.phone.replace(/\s/g, ""))) {
      toast.error("Please enter a valid Kenyan phone number");
      return;
    }

    setLoading(true);

    // Simulate M-Pesa STK Push
    await new Promise((r) => setTimeout(r, 2000));

    toast.success("M-Pesa payment request sent to your phone!");

    // Simulate payment confirmation
    await new Promise((r) => setTimeout(r, 1500));

    clearCart();
    navigate("/order-success");
  };

  const update = (key: string, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <div className="container mx-auto px-4 py-8 lg:py-12">
      <Link
        to="/cart"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Cart
      </Link>

      <h1 className="mb-8 font-display text-3xl font-bold text-foreground">
        Checkout
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="lg:flex lg:gap-10">
          {/* Form */}
          <div className="flex-1 space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 font-display text-lg font-bold text-foreground">
                Delivery Details
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-foreground">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder="John Kamau"
                    maxLength={100}
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-foreground">
                    Phone Number (M-Pesa) *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder="0712 345 678"
                    maxLength={13}
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-foreground">
                    Delivery Location *
                  </label>
                  <select
                    value={form.location}
                    onChange={(e) => update("location", e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    required
                  >
                    <option value="">Select location</option>
                    {kenyanLocations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-foreground">
                    Delivery Notes
                  </label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    rows={3}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder="Any special instructions for delivery..."
                    maxLength={500}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-8 shrink-0 lg:mt-0 lg:w-80">
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-bold text-foreground">
                Order Summary
              </h2>

              <div className="mt-4 space-y-2">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex justify-between text-sm"
                  >
                    <span className="text-muted-foreground">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="font-medium text-foreground">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery</span>
                  <span>{formatPrice(DELIVERY_FEE)}</span>
                </div>
                <div className="flex justify-between border-t border-border pt-2">
                  <span className="font-semibold">Total</span>
                  <span className="font-display text-xl font-bold text-primary">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-olive px-6 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-60"
              >
                <Phone className="h-4 w-4" />
                {loading ? "Processing..." : "Pay with M-Pesa"}
              </button>

              <p className="mt-3 text-center text-xs text-muted-foreground">
                You'll receive an M-Pesa STK push on your phone
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
