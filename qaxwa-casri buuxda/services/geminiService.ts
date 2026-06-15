const API_BASE = 'http://localhost:3001/api';

export async function getAIBaristaResponse(userMessage: string): Promise<string> {
  try {
    const response = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMessage })
    });

    const data = await response.json();
    return data.reply || "Waan ka xunnahay, hadda xoogaa waan mashquul sanahay ee fadlan dib iigu soo celi su'aashaada.";
  } catch (error) {
    console.error("Chat API Error:", error);
    return "Cillad ayaa dhacday dhanka isgaarsiinta. Fadlan mar dambe isku day saaxib.";
  }
}

export async function fetchMenuItems() {
  try {
    const response = await fetch(`${API_BASE}/menu`);
    const data = await response.json();
    if (data.success) return data.data;
    throw new Error(data.message);
  } catch (error) {
    console.error("Menu fetch error:", error);
    return null;
  }
}

export async function submitOrder(order: {
  customer_name: string;
  customer_phone: string;
  items: { menu_item_id: number; quantity: number }[];
  note?: string;
}) {
  try {
    const response = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });
    return await response.json();
  } catch (error) {
    console.error("Order submit error:", error);
    return { success: false, message: 'Cillad ayaa dhacday. Fadlan mar kale isku day.' };
  }
}

export async function subscribeNewsletter(email: string) {
  try {
    const response = await fetch(`${API_BASE}/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    return await response.json();
  } catch (error) {
    console.error("Newsletter error:", error);
    return { success: false, message: 'Cillad ayaa dhacday. Fadlan mar kale isku day.' };
  }
}

export async function fetchOrders(status?: string) {
  try {
    const url = status ? `${API_BASE}/orders/admin?status=${status}` : `${API_BASE}/orders/admin`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.success) return data.data;
    throw new Error(data.message);
  } catch (error) {
    console.error("Orders fetch error:", error);
    return null;
  }
}

export async function updateOrderStatus(orderId: number, status: string) {
  try {
    const response = await fetch(`${API_BASE}/orders/admin/${orderId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return await response.json();
  } catch (error) {
    console.error("Order update error:", error);
    return { success: false, message: 'Cillad ayaa dhacday.' };
  }
}