import { DollarSign, ShoppingCart, Users, Package, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { dashboardOrders, revenueData, ordersOverTime, formatKsh } from "@/data/dashboard";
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
} from "recharts";

export default function AdminOverview() {
  const recentOrders = dashboardOrders.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Welcome back. Here's what's happening with your store.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Revenue"
          value="KSh 3,880,000"
          change="+18.2% from last month"
          changeType="positive"
          icon={DollarSign}
        />
        <MetricCard
          title="Total Orders"
          value="260"
          change="+12.5% from last month"
          changeType="positive"
          icon={ShoppingCart}
        />
        <MetricCard
          title="Active Customers"
          value="184"
          change="+8.1% from last month"
          changeType="positive"
          icon={Users}
        />
        <MetricCard
          title="Products"
          value="48"
          change="3 low stock"
          changeType="neutral"
          icon={Package}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-card-foreground mb-4">Revenue Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(38 70% 50%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(38 70% 50%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(30 15% 88%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(25 10% 45%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(25 10% 45%)" tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip formatter={(value: number) => [formatKsh(value), "Revenue"]} />
                <Area type="monotone" dataKey="revenue" stroke="hsl(38 70% 50%)" fill="url(#revenueGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orders Chart */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-card-foreground mb-4">Orders Over Time</h3>
          <div className="h-64">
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
      </div>

      {/* Recent Orders */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h3 className="text-sm font-semibold text-card-foreground">Recent Orders</h3>
          <a href="/admin/orders" className="text-xs font-medium text-accent hover:underline">
            View all
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs font-medium text-muted-foreground">
                <th className="px-5 py-3">Order</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Total</th>
                <th className="px-5 py-3">Payment</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                  <td className="px-5 py-3 font-medium">{order.id}</td>
                  <td className="px-5 py-3">{order.customer}</td>
                  <td className="px-5 py-3 font-medium">{formatKsh(order.total)}</td>
                  <td className="px-5 py-3"><StatusBadge status={order.paymentStatus} /></td>
                  <td className="px-5 py-3"><StatusBadge status={order.orderStatus} /></td>
                  <td className="px-5 py-3 text-muted-foreground">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
