import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "./cartStore";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "out-for-delivery"
  | "delivered";

export interface Order {
  id: string;
  items: CartItem[];
  totalPrice: number;
  deliveryFee: number;
  status: OrderStatus;
  paymentStatus: "paid" | "pending" | "failed";
  phone: string;
  deliveryLocation: string;
  notes: string;
  createdAt: string;
  estimatedDelivery: string;
}

interface OrderState {
  orders: Order[];
  addOrder: (order: Omit<Order, "id" | "createdAt">) => string;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],

      addOrder: (order) => {
        const id = `NYB-${Date.now().toString(36).toUpperCase()}`;
        set((state) => ({
          orders: [
            { ...order, id, createdAt: new Date().toISOString() },
            ...state.orders,
          ],
        }));
        return id;
      },
    }),
    { name: "nyumba-orders" }
  )
);
