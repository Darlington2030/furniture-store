import { Suspense } from "react";
import { Outlet, NavLink } from "react-router-dom";
import AccountSidebar from "./AccountSidebar";
import { LayoutDashboard, Package, Heart, MapPin, Settings } from "lucide-react";

const mobileLinks = [
  { to: "/account", icon: LayoutDashboard, label: "Overview", end: true },
  { to: "/account/orders", icon: Package, label: "Orders" },
  { to: "/account/wishlist", icon: Heart, label: "Wishlist" },
  { to: "/account/addresses", icon: MapPin, label: "Addresses" },
  { to: "/account/settings", icon: Settings, label: "Settings" },
];

const Loading = () => (
  <div className="flex min-h-[40vh] items-center justify-center">
    <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary border-t-transparent" />
  </div>
);

export default function AccountLayout() {
  return (
    <div className="container mx-auto px-4 py-8 lg:py-12">
      {/* Mobile tab bar */}
      <div className="mb-6 flex gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1 lg:hidden">
        {mobileLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`
            }
          >
            <link.icon className="h-3.5 w-3.5" />
            {link.label}
          </NavLink>
        ))}
      </div>

      <div className="flex gap-10">
        <AccountSidebar />
        <main className="min-w-0 flex-1">
          <Suspense fallback={<Loading />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
