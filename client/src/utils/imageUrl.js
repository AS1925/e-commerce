export const getImageUrl = (image) => {
  if (!image) return null;
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }
  if (image.startsWith("/uploads")) {
    const apiUrl = import.meta.env.VITE_API_URL || "";
    const serverUrl = apiUrl.replace(/\/api\/?$/, "").replace(/\/$/, "");
    return `${serverUrl}${image}`;
  }
  return image;
};
