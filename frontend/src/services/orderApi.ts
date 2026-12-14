interface CreateOrderPayload {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  items: { productId: string; quantity: number }[];
}

interface CreateOrderResponse {
  order: {
    id: string;
    status: string;
    subtotal: number;
    shipping: number;
    total: number;
    createdAt: string;
  };
  trackingToken: string;
}

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000/api"
).replace(/\/$/, "");

export async function createOrder(
  payload: CreateOrderPayload,
): Promise<CreateOrderResponse> {
  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data: unknown = await response.json();

  if (!response.ok) {
    const message =
      typeof data === "object" &&
      data !== null &&
      "error" in data &&
      typeof data.error === "string"
        ? data.error
        : "Could not place the order.";
    throw new Error(message);
  }

  return data as CreateOrderResponse;
}

export interface TrackedOrderResponse {
  order: {
    id: string;
    status: string;
    subtotal: number;
    shipping: number;
    total: number;
    createdAt: string;
    items: {
      name: string;
      price: number;
      quantity: number;
      imageUrl: string;
    }[];
  };
}

export async function getTrackedOrder(
  token: string,
): Promise<TrackedOrderResponse> {
  const response = await fetch(`${API_BASE_URL}/orders/track`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data: unknown = await response.json();

  if (!response.ok) {
    const message =
      typeof data === "object" &&
      data !== null &&
      "error" in data &&
      typeof data.error === "string"
        ? data.error
        : "Could not find that order.";
    throw new Error(message);
  }

  return data as TrackedOrderResponse;
}