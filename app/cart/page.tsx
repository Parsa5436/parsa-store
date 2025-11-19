import { subtitle, title } from "@/components/primitives";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchProductById } from "@/lib/hooks/api";
import CartItems from "./cartItems";
import CheckoutCard from "./_components/CheckoutCard";

function CartPage() {
  const queryClient = new QueryClient();

  queryClient.prefetchQuery({
    queryKey: ["cart"],
    queryFn: fetchProductById as () => Promise<any>,
  });

  return (
    <div>
      <h1 className={title()}>Cart</h1>
      <p className={subtitle()}>Welcome to the cart page!</p>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <div className="grid grid-cols-6 gap-8 mt-8">
          <div className="col-span-6 lg:col-span-4">
            <CartItems />
          </div>
          <div className="col-span-6 lg:col-span-2">
            <CheckoutCard />
          </div>
        </div>
      </HydrationBoundary>
    </div>
  );
}

export default CartPage;
