import { revenueData, ordersByCategory, ordersOverTime, formatKsh } from "@/data/dashboard";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = [
  "hsl(25 45% 25%)",
  "hsl(38 70% 50%)",
  "hsl(85 20% 40%)",
  "hsl(15 55% 50%)",
  "hsl(25 35% 35%)",
  "hsl(38 70% 65%)",
];

export default function AdminAnalytics() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Insights into your store performance
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Revenue */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-card-foreground mb-1">Monthly Revenue</h3>
          <p className="text-xs text-muted-foreground mb-4">Last 6 months performance</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="analyticsRevGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(38 70% 50%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(38 70% 50%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(30 15% 88%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(25 10% 45%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(25 10% 45%)" tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip formatter={(value: number) => [formatKsh(value), "Revenue"]} />
                <Area type="monotone" dataKey="revenue" stroke="hsl(38 70% 50%)" fill="url(#analyticsRevGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orders by Category */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-card-foreground mb-1">Orders by Category</h3>
          <p className="text-xs text-muted-foreground mb-4">Distribution of sales</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ordersByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="orders"
                  nameKey="category"
                >
                  {ordersByCategory.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orders Over Time */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-card-foreground mb-1">Order Volume</h3>
          <p className="text-xs text-muted-foreground mb-4">Monthly order count</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ordersOverTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(30 15% 88%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(25 10% 45%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(25 10% 45%)" />
                <Tooltip />
                <Bar dataKey="orders" fill="hsl(25 45% 25%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-card-foreground mb-1">Top Selling Products</h3>
          <p className="text-xs text-muted-foreground mb-4">By number of orders</p>
          <div className="space-y-4">
            {[
              { name: "Nairobi Leather Sofa", orders: 45, revenue: 4005000 },
              { name: "Serengeti King Bed", orders: 32, revenue: 2400000 },
              { name: "Mombasa Dining Set", orders: 28, revenue: 3360000 },
              { name: "Executive Office Desk", orders: 24, revenue: 1080000 },
              { name: "Maasai Bookshelf", orders: 22, revenue: 616000 },
            ].map((product, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-muted-foreground">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.orders} orders</p>
                </div>
                <span className="text-sm font-medium">{formatKsh(product.revenue)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
