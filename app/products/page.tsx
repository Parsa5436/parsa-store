import { title, subtitle } from "@/components/primitives";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import Products from "./products";
import { fetchProducts } from "@/lib/hooks/api";
import { Product } from "@/types/product";

export default async function ProductsPage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["products"],
    queryFn: fetchProducts as () => Promise<Product[]>,
  });

  return (
    <div>
      <h1 className={title()}>Products</h1>
      <p className={subtitle()}>Welcome to the products page!</p>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Products />
      </HydrationBoundary>
    </div>
  );
}
