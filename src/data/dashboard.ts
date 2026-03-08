// Mock dashboard data for admin panels

export interface DashboardOrder {
  id: string;
  customer: string;
  email: string;
  phone: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  paymentStatus: "paid" | "pending" | "failed";
  orderStatus: "pending" | "confirmed" | "processing" | "out-for-delivery" | "delivered";
  date: string;
  deliveryLocation: string;
}

export interface DashboardCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  joinedDate: string;
  lastOrder: string;
  status: "active" | "inactive";
}

export interface Transaction {
  id: string;
  transactionId: string;
  customer: string;
  phone: string;
  amount: number;
  status: "completed" | "pending" | "failed";
  timestamp: string;
}

export const dashboardOrders: DashboardOrder[] = [
  { id: "ORD-001", customer: "James Mwangi", email: "james@email.com", phone: "0712345678", items: [{ name: "Nairobi Leather Sofa", quantity: 1, price: 89000 }], total: 89000, paymentStatus: "paid", orderStatus: "delivered", date: "2026-03-07", deliveryLocation: "Nairobi, Westlands" },
  { id: "ORD-002", customer: "Amina Hassan", email: "amina@email.com", phone: "0723456789", items: [{ name: "Serengeti King Bed", quantity: 1, price: 75000 }, { name: "Heritage Storage Cabinet", quantity: 1, price: 38000 }], total: 113000, paymentStatus: "paid", orderStatus: "out-for-delivery", date: "2026-03-06", deliveryLocation: "Mombasa, Nyali" },
  { id: "ORD-003", customer: "Peter Ochieng", email: "peter@email.com", phone: "0734567890", items: [{ name: "Mombasa Dining Set", quantity: 1, price: 120000 }], total: 120000, paymentStatus: "pending", orderStatus: "confirmed", date: "2026-03-06", deliveryLocation: "Kisumu, Milimani" },
  { id: "ORD-004", customer: "Grace Wanjiku", email: "grace@email.com", phone: "0745678901", items: [{ name: "Executive Office Desk", quantity: 2, price: 45000 }], total: 90000, paymentStatus: "paid", orderStatus: "processing", date: "2026-03-05", deliveryLocation: "Nairobi, Karen" },
  { id: "ORD-005", customer: "David Kimani", email: "david@email.com", phone: "0756789012", items: [{ name: "Safari Garden Set", quantity: 1, price: 65000 }], total: 65000, paymentStatus: "paid", orderStatus: "pending", date: "2026-03-05", deliveryLocation: "Nakuru Town" },
  { id: "ORD-006", customer: "Faith Njeri", email: "faith@email.com", phone: "0767890123", items: [{ name: "Kisumu 3-Seater Sofa", quantity: 1, price: 52000 }], total: 52000, paymentStatus: "failed", orderStatus: "pending", date: "2026-03-04", deliveryLocation: "Nairobi, Kilimani" },
  { id: "ORD-007", customer: "Ali Mohamed", email: "ali@email.com", phone: "0778901234", items: [{ name: "Maasai Bookshelf", quantity: 2, price: 28000 }], total: 56000, paymentStatus: "paid", orderStatus: "delivered", date: "2026-03-03", deliveryLocation: "Mombasa, Bamburi" },
  { id: "ORD-008", customer: "Sarah Akinyi", email: "sarah@email.com", phone: "0789012345", items: [{ name: "Kilimani Standing Desk", quantity: 1, price: 35000 }], total: 35000, paymentStatus: "paid", orderStatus: "delivered", date: "2026-03-02", deliveryLocation: "Nairobi, Lavington" },
];

export const dashboardCustomers: DashboardCustomer[] = [
  { id: "C-001", name: "James Mwangi", email: "james@email.com", phone: "0712345678", totalOrders: 5, totalSpent: 320000, joinedDate: "2025-06-15", lastOrder: "2026-03-07", status: "active" },
  { id: "C-002", name: "Amina Hassan", email: "amina@email.com", phone: "0723456789", totalOrders: 3, totalSpent: 226000, joinedDate: "2025-08-22", lastOrder: "2026-03-06", status: "active" },
  { id: "C-003", name: "Peter Ochieng", email: "peter@email.com", phone: "0734567890", totalOrders: 2, totalSpent: 162000, joinedDate: "2025-10-10", lastOrder: "2026-03-06", status: "active" },
  { id: "C-004", name: "Grace Wanjiku", email: "grace@email.com", phone: "0745678901", totalOrders: 4, totalSpent: 285000, joinedDate: "2025-07-03", lastOrder: "2026-03-05", status: "active" },
  { id: "C-005", name: "David Kimani", email: "david@email.com", phone: "0756789012", totalOrders: 1, totalSpent: 65000, joinedDate: "2026-01-18", lastOrder: "2026-03-05", status: "active" },
  { id: "C-006", name: "Faith Njeri", email: "faith@email.com", phone: "0767890123", totalOrders: 2, totalSpent: 104000, joinedDate: "2025-11-25", lastOrder: "2026-03-04", status: "inactive" },
  { id: "C-007", name: "Ali Mohamed", email: "ali@email.com", phone: "0778901234", totalOrders: 3, totalSpent: 168000, joinedDate: "2025-09-12", lastOrder: "2026-03-03", status: "active" },
  { id: "C-008", name: "Sarah Akinyi", email: "sarah@email.com", phone: "0789012345", totalOrders: 1, totalSpent: 35000, joinedDate: "2026-02-01", lastOrder: "2026-03-02", status: "active" },
];

export const transactions: Transaction[] = [
  { id: "T-001", transactionId: "QWE1234567", customer: "James Mwangi", phone: "0712345678", amount: 89000, status: "completed", timestamp: "2026-03-07 14:32" },
  { id: "T-002", transactionId: "QWE2345678", customer: "Amina Hassan", phone: "0723456789", amount: 113000, status: "completed", timestamp: "2026-03-06 10:15" },
  { id: "T-003", transactionId: "QWE3456789", customer: "Peter Ochieng", phone: "0734567890", amount: 120000, status: "pending", timestamp: "2026-03-06 09:45" },
  { id: "T-004", transactionId: "QWE4567890", customer: "Grace Wanjiku", phone: "0745678901", amount: 90000, status: "completed", timestamp: "2026-03-05 16:20" },
  { id: "T-005", transactionId: "QWE5678901", customer: "Faith Njeri", phone: "0767890123", amount: 52000, status: "failed", timestamp: "2026-03-04 11:30" },
];

export const revenueData = [
  { month: "Oct", revenue: 420000 },
  { month: "Nov", revenue: 580000 },
  { month: "Dec", revenue: 750000 },
  { month: "Jan", revenue: 620000 },
  { month: "Feb", revenue: 690000 },
  { month: "Mar", revenue: 820000 },
];

export const ordersByCategory = [
  { category: "Sofas", orders: 45 },
  { category: "Beds", orders: 32 },
  { category: "Dining", orders: 28 },
  { category: "Office", orders: 24 },
  { category: "Cabinets", orders: 18 },
  { category: "Outdoor", orders: 15 },
];

export const ordersOverTime = [
  { month: "Oct", orders: 28 },
  { month: "Nov", orders: 35 },
  { month: "Dec", orders: 52 },
  { month: "Jan", orders: 41 },
  { month: "Feb", orders: 48 },
  { month: "Mar", orders: 56 },
];

export const formatKsh = (amount: number) =>
  `KSh ${amount.toLocaleString("en-KE")}`;
