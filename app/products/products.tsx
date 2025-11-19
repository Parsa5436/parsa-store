"use client";

import { useProducts } from "@/lib/hooks/useProducts";
import { Spinner } from "@heroui/spinner";
import ProductCard from "./_components/ProductCard";
import Link from "next/link";

function Products() {
  const { data, isLoading } = useProducts();

  if (isLoading) {
    return (
      <div className="flex *:h-screen justify-center items-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-4 gap-4 mt-8">
      {data?.map((product) => (
        <Link href={`/products/${product.id}`} key={product.id} passHref>
          <ProductCard {...product} />
        </Link>
      ))}
    </div>
  );
}

export default Products;
