export function createCloudinaryDownloadUrl(
  imageUrl,
  fileName = "wedding"
) {
  if (!imageUrl) {
    throw new Error("Nedostaje Cloudinary URL fotografije");
  }

  if (!imageUrl.includes("/image/upload/")) {
    throw new Error("URL nije validan Cloudinary image URL");
  }

  const safeFileName =
    fileName
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80) || "wedding-photo";

  return imageUrl.replace(
    "/image/upload/",
    `/image/upload/fl_attachment:${safeFileName}/`
  );
}