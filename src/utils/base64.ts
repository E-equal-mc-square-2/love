export function encodeSecret(str: string): string {
  return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g,
      function toSolidBytes(_match, p1) {
          return String.fromCharCode(parseInt(p1, 16));
  }));
}

export function decodeSecret(base64: string): string {
  try {
      return decodeURIComponent(Array.prototype.map.call(atob(base64), function(c: string) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
  } catch (e) {
      console.error("Decoding failed", e);
      return "";
  }
}
