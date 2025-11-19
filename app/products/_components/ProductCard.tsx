import type { Product } from "@/types/product";
import { Card, CardBody } from "@heroui/card";
import { Image } from "@heroui/image";

function ProductCard({ id, name, description, price, imageSrc }: Product) {
  return (
    <Card>
      <Image
        isBlurred
        isZoomed
        alt={name}
        className="aspect-square w-full hover:scale-110"
        src={imageSrc}
      />
      <CardBody className="space-y-2">
        <h2 className="font-bold text-foreground text-lg">{name}</h2>
        <p className="text-sm text-gray-500 line-clamp-3">{description}</p>
        <span className="font-bold text-foreground text-md">{price}</span>
      </CardBody>
    </Card>
  );
}

export default ProductCard;
