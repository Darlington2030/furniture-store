import { NavLink } from "react-router-dom";
import { LayoutDashboard, Package, Heart, MapPin, Settings, ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useProfileStore } from "@/store/profileStore";

const links = [
  { to: "/account", icon: LayoutDashboard, label: "Overview", end: true },
  { to: "/account/orders", icon: Package, label: "My Orders" },
  { to: "/account/wishlist", icon: Heart, label: "Wishlist" },
  { to: "/account/addresses", icon: MapPin, label: "Addresses" },
  { to: "/account/settings", icon: Settings, label: "Settings" },
];

export default function AccountSidebar() {
  const profile = useProfileStore((s) => s.profile);

  return (
    <aside className="hidden w-64 shrink-0 lg:block">
      <div className="sticky top-24 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Back to store
        </Link>

        {/* Profile summary */}
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <p className="mt-3 text-sm font-semibold text-foreground">{profile.name}</p>
          {profile.email && (
            <p className="mt-0.5 text-xs text-muted-foreground">{profile.email}</p>
          )}
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`
              }
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}
