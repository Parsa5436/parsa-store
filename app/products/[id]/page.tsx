import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import { Icon } from "@iconify/react";
import React from "react";
import { fetchProductById } from "@/lib/hooks/api";
import type { Product as ProductType } from "@/types/product";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import Product from "./product";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["products", id],
    queryFn: () => fetchProductById(id) as Promise<ProductType>,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Product id={id} />
    </HydrationBoundary>
  );
}

export default ProductPage;
