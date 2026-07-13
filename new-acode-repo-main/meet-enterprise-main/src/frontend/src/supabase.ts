const SUPABASE_URL = "https://kgcivqkkgdfvlthgdpnr.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtnY2l2cWtrZ2Rmdmx0aGdkcG5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNTczMDMsImV4cCI6MjA5MzgzMzMwM30.LW1Fq2r1iBv9urcvFGvCRVQ66qkH-6KJrX89eqDG7PA";

async function query(table: string, options: {
  method?: string;
  filter?: string;
  body?: unknown;
} = {}) {
  const { method = "GET", filter = "", body } = options;
  const url = `${SUPABASE_URL}/rest/v1/${table}${filter}`;
  const res = await fetch(url, {
    method,
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      "Prefer": method === "POST" ? "return=representation" : "",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(await res.text());
  if (method === "DELETE" || res.status === 204) return [];
  return res.json();
}

export const db = {
  getCategories: () => query("categories", { filter: "?order=created_at.asc" }),
  createCategory: (data: unknown) => query("categories", { method: "POST", body: data }),
  updateCategory: (id: string, data: unknown) => query("categories", { method: "PATCH", filter: `?id=eq.${id}`, body: data }),
  deleteCategory: (id: string) => query("categories", { method: "DELETE", filter: `?id=eq.${id}` }),

  getProducts: () => query("products", { filter: "?active=eq.true&order=created_at.desc" }),
  getAllProducts: () => query("products", { filter: "?order=created_at.desc" }),
  getProductById: (id: string) => query("products", { filter: `?id=eq.${id}` }),
  createProduct: (data: unknown) => query("products", { method: "POST", body: data }),
  updateProduct: (id: string, data: unknown) => query("products", { method: "PATCH", filter: `?id=eq.${id}`, body: data }),
  deleteProduct: (id: string) => query("products", { method: "DELETE", filter: `?id=eq.${id}` }),

  getProductImages: (productId: string) => query("product_images", { filter: `?product_id=eq.${productId}` }),
  addProductImage: (data: unknown) => query("product_images", { method: "POST", body: data }),
  deleteProductImage: (id: string) => query("product_images", { method: "DELETE", filter: `?id=eq.${id}` }),

  getOrders: () => query("orders", { filter: "?order=created_at.desc" }),
  createOrder: (data: unknown) => query("orders", { method: "POST", body: data }),
  updateOrderStatus: (id: string, status: string) => query("orders", { method: "PATCH", filter: `?id=eq.${id}`, body: { status } }),

  getSchemes: () => query("schemes", { filter: "?active=eq.true&order=created_at.desc" }),
  getAllSchemes: () => query("schemes", { filter: "?order=created_at.desc" }),
  createScheme: (data: unknown) => query("schemes", { method: "POST", body: data }),
  updateScheme: (id: string, data: unknown) => query("schemes", { method: "PATCH", filter: `?id=eq.${id}`, body: data }),
  deleteScheme: (id: string) => query("schemes", { method: "DELETE", filter: `?id=eq.${id}` }),

  getReels: () => query("reels", { filter: "?order=created_at.desc" }),
  createReel: (data: unknown) => query("reels", { method: "POST", body: data }),
  deleteReel: (id: string) => query("reels", { method: "DELETE", filter: `?id=eq.${id}` }),

  getPaymentSettings: () => query("payment_settings", { filter: "?limit=1" }),
  updatePaymentSettings: (id: string, data: unknown) => query("payment_settings", { method: "PATCH", filter: `?id=eq.${id}`, body: data }),
};