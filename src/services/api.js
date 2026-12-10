
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

async function request(endpoint, options = {}) {
  const token = localStorage.getItem("chopbasket_token");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.error || data.message || "Something went wrong"
    );
  }

  return data;
}

function normalizeProduct(product) {
  return {
    ...product,
    price: Number(product.price),
    oldPrice:
      product.old_price != null
        ? Number(product.old_price)
        : null,
    rating: Number(product.rating),
  };
}

// Authentication

export async function registerUser(userData) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({
      name: userData.name,
      email: userData.email,
      password: userData.password,
    }),
  });
}

export async function loginUser(credentials) {
  const data = await request("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email: credentials.email,
      password: credentials.password,
    }),
  });

  localStorage.setItem("chopbasket_token", data.access_token);
  localStorage.setItem("chopbasket_user", JSON.stringify(data.user));

  return data;
}

export function logoutUser() {
  localStorage.removeItem("chopbasket_token");
  localStorage.removeItem("chopbasket_user");
}

export function getStoredUser() {
  const user = localStorage.getItem("chopbasket_user");
  return user ? JSON.parse(user) : null;
}

export function getStoredToken() {
  return localStorage.getItem("chopbasket_token");
}

// Products

export async function getProducts() {
  const data = await request("/products/?page=1&per_page=100");

  return (data.products || []).map(normalizeProduct);
}

export async function getProduct(productId) {
  const data = await request(`/products/${productId}`);

  return normalizeProduct(data.product);
}

export async function createOrders(items) {
  return request("/orders/", {
    method: "POST",
    body: JSON.stringify({ items }),
  });
}