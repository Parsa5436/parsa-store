"use client";

import React from "react";
import { Button, ButtonGroup } from "@heroui/button";
import { Image } from "@heroui/image";
import { Icon } from "@iconify/react";
import { useProductById } from "@/lib/hooks/useProducts";
import type { Product } from "@/types/product";
import { useCartStore } from "@/store/cartStore";

function Product({ id }: { id: string }) {
  const { data, isLoading } = useProductById(id) as {
    data: Product;
    isLoading: boolean;
  };
  const { addItem, getItemQty, removeItem, decreaseItem } = useCartStore();

  const itemQty = getItemQty(id);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="md:sticky top-20 self-start">
        <Image
          isBlurred
          isZoomed
          alt={data.name}
          className="aspect-square w-full hover:scale-110"
          src={data.imageSrc}
        />
      </div>
      <div className="flex flex-col space-y-6 text-start">
        <h1 className="text-4xl font-bold">{data.name}</h1>
        <p className="text-gray-600 grow">{data.description}</p>
        <div className="flex items-center space-x-4 bg-foreground-50 p-4 rounded-2xl w-fit">
          <span className="text-2xl font-semibold">{data.price}$</span>
          {itemQty > 0 ? (
            <>
              <Button
                color="danger"
                onPress={() => removeItem(id)}
                isIconOnly
                size="lg"
              >
                <Icon icon="mdi:delete" fontSize={20} />
              </Button>
              <span className="flex items-center px-4">{itemQty}</span>
              <Button
                color="primary"
                onPress={() => addItem(id)}
                isIconOnly
                size="lg"
              >
                <Icon icon="mdi:plus" fontSize={20} />
              </Button>
            </>
          ) : (
            <Button
              size="lg"
              fullWidth
              color="primary"
              startContent={<Icon icon="mdi:cart" fontSize={20} />}
              onPress={() => addItem(data.id)}
            >
              Add to Cart
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Product;
