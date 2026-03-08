import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 py-16">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <h3 className="font-display text-2xl font-bold">Lee</h3>
          <p className="mt-3 text-sm leading-relaxed opacity-80">
            Premium Kenyan furniture crafted with love. Transforming houses into
            homes since 2018.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest opacity-70">
            Shop
          </h4>
          <ul className="space-y-2 text-sm opacity-80">
            {["Sofas", "Beds", "Dining Tables", "Office Furniture", "Cabinets", "Outdoor"].map(
              (item) => (
                <li key={item}>
                  <Link to="/products" className="transition-opacity hover:opacity-100">
                    {item}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest opacity-70">
            Support
          </h4>
          <ul className="space-y-2 text-sm opacity-80">
            {["Delivery Info", "Returns", "FAQs", "Contact Us"].map((item) => (
              <li key={item}>
                <Link to="/" className="transition-opacity hover:opacity-100">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest opacity-70">
            Contact
          </h4>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              Westlands, Nairobi, Kenya
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              +254 700 123 456
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" />
              hello@leefurniture.co.ke
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 border-t border-primary-foreground/10 pt-6 text-center text-xs opacity-60">
        © {new Date().getFullYear()} Lee Furniture. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
