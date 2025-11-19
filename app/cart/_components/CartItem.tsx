"use client";

import { Card, CardBody } from "@heroui/card";
import { Image } from "@heroui/image";
import { useProductById } from "@/lib/hooks/useProducts";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@heroui/button";
import { Icon } from "@iconify/react";

interface CartItemProps {
  id: string;
  qty: number;
}

function CartItem({ id, qty }: CartItemProps) {
  const { data } = useProductById(id);
  const { removeItem } = useCartStore();

  return (
    <Card className="flex flex-row gap-4 justify-center items-center">
      <Image
        isBlurred
        isZoomed
        alt={data?.name}
        className="aspect-square w-full hover:scale-110 max-h-30"
        src={data?.imageSrc || ""}
      />
      <CardBody className="flex flex-row gap-3 justify-between w-full">
        <div>
          <h3 className="font-medium line-clamp-1">{data?.name}</h3>
          <p className="text-sm text-muted-foreground">Quantity: {qty}</p>
          <p className="text-sm text-muted-foreground">
            Price: ${(data?.price || 0) * qty}
          </p>
        </div>
        <Button
          color="danger"
          size="sm"
          isIconOnly
          aria-label="Remove item"
          onPress={() => removeItem(id)}
        >
          <Icon icon="mdi:delete" fontSize="1rem" />
        </Button>
      </CardBody>
    </Card>
  );
}

export default CartItem;
