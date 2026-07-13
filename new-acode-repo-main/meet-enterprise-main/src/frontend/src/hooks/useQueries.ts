import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { db } from "../supabase";

const ADMIN_CODE = "2537";

function getAdminToken() {
  return localStorage.getItem("admin_token") || "";
}

function requireAdmin() {
  const t = getAdminToken();
  if (!t) throw new Error("Not admin");
  return t;
}

export function useCategories() {
  return useQuery({ queryKey: ["categories"], queryFn: () => db.getCategories() });
}

export function useProducts() {
  return useQuery({ queryKey: ["products"], queryFn: () => db.getProducts() });
}

export function useAllProducts() {
  return useQuery({ queryKey: ["allProducts"], queryFn: () => db.getAllProducts() });
}

export function useProductById(id: string | null) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => { const r = await db.getProductById(id!); return r[0] ?? null; },
    enabled: !!id,
  });
}

export function useProductImages(productId: string | null) {
  return useQuery({
    queryKey: ["productImages", productId],
    queryFn: () => db.getProductImages(productId!),
    enabled: !!productId,
  });
}

export function useAllOrders() {
  return useQuery({ queryKey: ["orders"], queryFn: () => db.getOrders() });
}

export function useSchemes() {
  return useQuery({ queryKey: ["schemes"], queryFn: () => db.getSchemes() });
}

export function useAllSchemes() {
  return useQuery({ queryKey: ["allSchemes"], queryFn: () => db.getAllSchemes() });
}

export function useReels() {
  return useQuery({ queryKey: ["reels"], queryFn: () => db.getReels() });
}

export function usePaymentSettings() {
  return useQuery({
    queryKey: ["paymentSettings"],
    queryFn: async () => { const r = await db.getPaymentSettings(); return r[0] ?? null; },
  });
}

export function useAllUsers() {
  return useQuery({ queryKey: ["users"], queryFn: () => [] });
}

export function useUserVouchers() {
  return useQuery({ queryKey: ["vouchers"], queryFn: () => [], refetch: () => {} });
}

export function useIsAdmin() {
  return useQuery({ queryKey: ["isAdmin"], queryFn: () => false });
}

export function useCallerProfile() {
  return useQuery({ queryKey: ["callerProfile"], queryFn: () => null });
}

export function useProductRating(id: string | null) {
  return useQuery({ queryKey: ["rating", id], queryFn: () => ({ rating: 0, count: 0 }), enabled: !!id });
}

export function useCreateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { name: string; description?: string }) => { requireAdmin(