import ky from "ky";

export const fetchProducts = async () => {
  return ky.get(`${process.env.NEXT_PUBLIC_API_URL}/products`).json();
};

export const fetchProductById = async (id: string) => {
  return ky.get(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`).json();
};

export const fetchDiscountByCode = async (code: string) => {
  return ky.get(`${process.env.NEXT_PUBLIC_API_URL}/discounts?code=${code}`).json();
};
