"use client";

import { useCartStore } from "@/store/cartStore";
import { Badge } from "@heroui/badge";
import { Icon } from "@iconify/react";

function CartDropdown() {
  const getCartTotal = useCartStore((state) => state.getCartTotal());

  return (
    <Badge color="danger" content={getCartTotal} shape="circle">
      <Icon icon="mdi:cart" fontSize={24} />
    </Badge>
  );
}

export default CartDropdown;
