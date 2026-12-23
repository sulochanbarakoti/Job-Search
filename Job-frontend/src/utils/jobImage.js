import { API_ORIGIN } from "./api";

const jobImageUrl = (imagePath) => {
  if (!imagePath) return "";
  if (/^https?:\/\//i.test(imagePath)) return imagePath;

  const normalizedPath = imagePath.replace(/\\/g, "/");
  const serviceIndex = normalizedPath.indexOf("/service/");
  if (serviceIndex !== -1) {
    return `${API_ORIGIN}${normalizedPath.slice(serviceIndex)}`;
  }
  if (normalizedPath.startsWith("service/")) {
    return `${API_ORIGIN}/${normalizedPath}`;
  }
  return `${API_ORIGIN}/${normalizedPath.replace(/^\/+/, "")}`;
};

export default jobImageUrl;
