import { useEffect, useState } from "react";
import { getProducts } from "../services/productApi";
import type { Product } from "../types/product";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestVersion, setRequestVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const data = await getProducts(controller.signal);
        setProducts(data);
      } catch {
        if (!controller.signal.aborted) {
          setError("We couldn't load the collection. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadProducts();
    return () => controller.abort();
  }, [requestVersion]);

  function retry() {
    setRequestVersion((version) => version + 1);
  }

  return { products, loading, error, retry };
}