interface CartItem {
  id: string;
  qty: number;
}

interface CartState {
  items: CartItem[];
  addItem: (item: string) => void;
  getItemQty: (id: string) => number;
  removeItem: (id: string) => void;
  decreaseItem: (id: string) => void;
  getCartTotal: () => number;
  clearCart: () => void;
}

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { produce } from "immer";

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      getCartTotal: () => {
        return get().items.reduce((total, item) => total + item.qty, 0);
      },
      addItem: (id) =>
        set(
          produce((state: CartState) => {
            const existingItem = state.items.find((item) => item.id === id);

            if (existingItem) {
              existingItem.qty += 1;
            } else {
              state.items.push({ id, qty: 1 });
            }
          })
        ),
      decreaseItem: (id) =>
        set(
          produce((state: CartState) => {
            const existingItem = state.items.find((item) => item.id === id);
            if (existingItem) {
              if (existingItem.qty > 1) {
                existingItem.qty -= 1;
              } else {
                state.items = state.items.filter((item) => item.id !== id);
              }
            }
          })
        ),
      removeItem: (id) =>
        set(
          produce((state: CartState) => {
            state.items = state.items.filter((item) => item.id !== id);
          })
        ),
      getItemQty: (id) => {
        const item = get().items.find((item) => item.id === id);
        return item ? item.qty : 0;
      },
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
