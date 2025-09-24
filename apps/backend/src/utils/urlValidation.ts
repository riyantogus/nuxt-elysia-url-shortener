export function isValidateUrl(url: string) {
  try {
    const newUrl = new URL(url);
    return newUrl.protocol === "https:" || newUrl.protocol === "http:";
  } catch {
    return false;
  }
}
