/** FNV-1a: a small, stable hash. One text always gives one number, on the server and in the browser. */
export const hash = (text: string): number =>
  [...text].reduce((value, char) => Math.imul(value ^ char.charCodeAt(0), 16777619) >>> 0, 2166136261);
