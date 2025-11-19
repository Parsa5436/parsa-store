"use client";

import { useCartStore } from "@/store/cartStore";
import CartItem from "./_components/CartItem";
import Link from "next/link";

function CartItems() {
  const items = useCartStore((state) => state.items);

  return (
    <div className="flex flex-col gap-4">
      {items.map((item) => (
        <Link key={item.id} href={`/products/${item.id}`}>
          <CartItem id={item.id} qty={item.qty} />
        </Link>
      ))}
    </div>
  );
}

export default CartItems;
