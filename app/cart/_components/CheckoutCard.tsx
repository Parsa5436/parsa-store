"use client";

import { useCartStore } from "@/store/cartStore";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { Icon } from "@iconify/react";
import { Input } from "@heroui/input";
import { Chip } from "@heroui/chip";
import { useCallback, useState } from "react";
import { useProducts } from "@/lib/hooks/useProducts";
import { useDiscount } from "@/lib/hooks/useDiscount";

function CheckoutCard() {
  const [discountCode, setDiscountCode] = useState<string>("");
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);

  const items = useCartStore((state) => state.items);

  const { data } = useProducts();
  const { data: discounts, refetch } = useDiscount(discountCode);

  const totalItems = items.length;
  const subtotal = items.reduce((total, item) => {
    const selectedProduct = data?.find((p) => p.id === item.id);
    return total + (selectedProduct?.price || 0) * item.qty;
  }, 0);
  const taxes = subtotal * 0.1;
  const discountAmount = (subtotal * discountPercentage) / 100;
  const total = subtotal + taxes - discountAmount;

  const handleAddDiscount = useCallback(() => {
    if (discountCode && discountCode.length > 0) {
      refetch().then((res) => {
        if (res.data && res.data.length > 0) {
          setDiscountPercentage(res.data[0].percentage);
        } else {
          setDiscountPercentage(0);
        }
      });
    }
  }, [discountCode]);

  return (
    <Card className="sticky top-20">
      <CardHeader className="p-4">
        <h2 className="font-bold text-foreground text-lg">Checkout</h2>
      </CardHeader>
      <Divider />
      <CardBody className="space-y-6">
        <div className="flex justify-between">
          <span className="text-foreground/70">Total items</span>
          <span className="font-semibold text-foreground">{totalItems}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground/70">Subtotal</span>
          <span className="font-semibold text-foreground">
            ${subtotal.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground/70">Taxes</span>
          <span className="font-semibold text-foreground">
            ${taxes.toFixed(2)}
          </span>
        </div>
        {discountPercentage > 0 && (
          <div className="flex justify-between">
            <span className="text-foreground/70">Discount</span>
            <span className="font-semibold text-success">
              -${discountAmount.toFixed(2)} ({discountPercentage}%)
            </span>
          </div>
        )}
        <Divider />
        <div className="flex justify-between">
          <span className="text-foreground/70">Total</span>
          <span className="font-semibold text-foreground">
            ${total.toFixed(2)}
          </span>
        </div>
        <Divider />
        {/* Discount Code Input */}
        {discountPercentage !== 0 ? (
          <Chip
            variant="bordered"
            color="success"
            onClose={() => {
              setDiscountCode("");
              setDiscountPercentage(0);
            }}
            classNames={{
              closeButton: "text-danger-600",
            }}
          >
            {discountCode} ({discountPercentage}%)
          </Chip>
        ) : (
          <Input
            label="Discount code"
            placeholder="Enter your code"
            labelPlacement="outside-top"
            size="lg"
            fullWidth
            value={discountCode}
            onChange={(e) => setDiscountCode(e.target.value)}
            description="EXAMPLE: WELCOME15"
            endContent={
              <Button color="primary" size="sm" onPress={handleAddDiscount}>
                Apply
              </Button>
            }
          />
        )}
        <Button
          fullWidth
          size="lg"
          color="primary"
          startContent={
            <Icon icon="mdi:credit-card-outline" fontSize="1.25rem" />
          }
        >
          Proceed to Checkout
        </Button>
      </CardBody>
    </Card>
  );
}

export default CheckoutCard;
