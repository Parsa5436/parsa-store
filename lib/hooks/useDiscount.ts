import { useQuery } from "@tanstack/react-query";
import { Discount } from "@/types/discount";
import { fetchDiscountByCode } from "./api";

export function useDiscount(code: string) {
  return useQuery({
    queryKey: ["discount", code],
    queryFn: () => fetchDiscountByCode(code) as Promise<Discount[]>,
    enabled: false,
  });
}
