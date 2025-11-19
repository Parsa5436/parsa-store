import { useQuery } from "@tanstack/react-query";
import { fetchProductById, fetchProducts } from "./api";
import { Product } from "@/types/product";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts as () => Promise<Product[]>,
  });
}

export function useProductById(productId: string) {
  return useQuery({
    queryKey: ["products", productId],
    queryFn: () => fetchProductById(productId) as Promise<Product>,
  });
}
