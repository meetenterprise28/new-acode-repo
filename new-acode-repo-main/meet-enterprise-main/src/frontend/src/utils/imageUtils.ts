export function uint8ToDataUrl(
  bytes: Uint8Array,
  mimeType: [] | [string] | string,
): string {
  if (!bytes || bytes.length === 0) return "";

  const mime = Array.isArray(mimeType)
    ? (mimeType[0] ?? "image/jpeg")
    : mimeType || "image/jpeg";

  try {
    const blob = new Blob([bytes], { type: mime });
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error("Image conversion failed:", error);
    return "";
  }
}
