import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-secondary/30">
      {/* Minimal header */}
      <header className="flex h-16 items-center justify-center border-b border-border bg-background/80 backdrop-blur">
        <Link to="/" className="font-display text-2xl font-bold tracking-tight text-primary">
          Lee
        </Link>
      </header>

      {/* Content */}
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Lee Furniture. All rights reserved.
      </footer>
    </div>
  );
}
