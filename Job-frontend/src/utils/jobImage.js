const jobImageUrl = (imagePath) => {
  if (!imagePath) return "";
  if (/^https?:\/\//i.test(imagePath)) return imagePath;

  const normalizedPath = imagePath.replace(/\\/g, "/");
  const serviceIndex = normalizedPath.indexOf("/service/");
  if (serviceIndex !== -1) {
    return `http://localhost:3001${normalizedPath.slice(serviceIndex)}`;
  }
  if (normalizedPath.startsWith("service/")) {
    return `http://localhost:3001/${normalizedPath}`;
  }
  return `http://localhost:3001/${normalizedPath.replace(/^\/+/, "")}`;
};

export default jobImageUrl;
