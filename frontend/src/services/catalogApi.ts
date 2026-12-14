export const useMockProducts =
  import.meta.env.VITE_USE_MOCK_PRODUCTS === "true";

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000/api";

export async function getProducts() {
  const response = await fetch(`${apiBaseUrl}/products`);

  if (!response.ok) {
    throw new Error(`Failed to load products: ${response.status}`);
  }

  return response.json();
}

export async function getCategoryProducts(categorySlug: string) {
  const response = await fetch(
    `${apiBaseUrl}/categories/${encodeURIComponent(categorySlug)}/products`,
  );

  if (!response.ok) {
    throw new Error(`Failed to load category products: ${response.status}`);
  }

  return response.json();
}