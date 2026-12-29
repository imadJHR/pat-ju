export function serializeJsonLd(data: unknown): string {
  const json = JSON.stringify(data);
  if (json === undefined) {
    throw new TypeError("JSON-LD data must be JSON-serializable");
  }
  return json
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
