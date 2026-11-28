export interface StoredOrderItem {
  id: string;
  name: string;
  image: string;
  quantity: number;
  price: number;
}

export interface StoredOrder {
  id: string;

  // Customer ownership
  userId?: string | number;
  customerEmail?: string;

  date: string;
  orderDate: string;
  items: StoredOrderItem[];

  total: number;
  subtotal: number;
  deliveryCharge: number;
  discount: number;

  status: "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";

  paymentMethod: string;
  paymentStatus: string;

  customerName: string;
  phone: string;
  address: string;

  estimatedDelivery?: string;
}

export const ORDERS_STORAGE_KEY = "mediheal-orders";

// Get all orders or a particular user's orders
export function getOrders(
  userId?: string | number,
): StoredOrder[] {
  if (typeof window === "undefined") return [];

  try {
    const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);

    if (!savedOrders) return [];

    const parsed: unknown = JSON.parse(savedOrders);

    if (!Array.isArray(parsed)) return [];

    const validOrders = parsed.filter(
      (order): order is StoredOrder =>
        order !== null &&
        typeof order === "object" &&
        typeof order.id === "string" &&
        Array.isArray(order.items),
    );

    // Return all orders when no userId is provided
    if (userId === undefined) {
      return validOrders;
    }

    // Return only the logged-in user's orders
    return validOrders.filter(
      (order) =>
        order.userId !== undefined &&
        String(order.userId) === String(userId),
    );
  } catch (error) {
    console.error("Unable to load orders:", error);
    return [];
  }
}

// Save new order
export function saveOrder(order: StoredOrder): boolean {
  if (typeof window === "undefined") return false;

  try {
    if (
      !order.id ||
      order.userId === undefined ||
      order.userId === null ||
      !Array.isArray(order.items)
    ) {
      console.error("Invalid order or missing customer userId.");
      return false;
    }

    const currentOrders = getOrders();

    // Prevent duplicate order IDs
    if (currentOrders.some((item) => item.id === order.id)) {
      console.error("Duplicate order ID:", order.id);
      return false;
    }

    const updatedOrders = [order, ...currentOrders];

    localStorage.setItem(
      ORDERS_STORAGE_KEY,
      JSON.stringify(updatedOrders),
    );

    window.dispatchEvent(
      new Event("mediheal-orders-updated"),
    );

    return true;
  } catch (error) {
    console.error("Unable to save order:", error);
    return false;
  }
}

// Get order by ID
export function getOrderById(
  id: string,
  userId?: string | number,
): StoredOrder | undefined {
  return getOrders(userId).find(
    (order) => order.id === id,
  );
}

// Update order status
export function updateOrderStatus(
  id: string,
  status: StoredOrder["status"],
  userId?: string | number,
): boolean {
  if (typeof window === "undefined") return false;

  try {
    const currentOrders = getOrders();

    // Find the correct order
    const targetOrder = currentOrders.find((order) => {
      if (order.id !== id) return false;

      if (userId === undefined) return true;

      return String(order.userId) === String(userId);
    });

    if (!targetOrder) return false;

    // Update only the matching user's order
    const updatedOrders = currentOrders.map((order) => {
      const isMatchingOrder =
        order.id === id &&
        (
          userId === undefined ||
          String(order.userId) === String(userId)
        );

      return isMatchingOrder
        ? { ...order, status }
        : order;
    });

    localStorage.setItem(
      ORDERS_STORAGE_KEY,
      JSON.stringify(updatedOrders),
    );

    window.dispatchEvent(
      new Event("mediheal-orders-updated"),
    );

    return true;
  } catch (error) {
    console.error("Unable to update order:", error);
    return false;
  }
}

// Cancel order - only PROCESSING orders can be cancelled
export function cancelOrder(
  id: string,
  userId?: string | number,
): boolean {
  const order = getOrderById(id, userId);

  if (!order || order.status !== "PROCESSING") {
    return false;
  }

  return updateOrderStatus(
    id,
    "CANCELLED",
    userId,
  );
}