/** Light / dark theme, shared by the provider (client) and the pre-paint script (server layout). */

export type Theme = "light" | "dark";

/** localStorage key holding the visitor's explicit choice. Light is the default; the OS setting is not followed. */
export const THEME_STORAGE_KEY = "bobton-theme";

/**
 * Inline script for the root layout's <head>: applies a stored dark choice before first paint, so there is no flash
 * of the light theme. Render it from a Server Component with the request's CSP nonce.
 */
export const themeInitScript = `try{if(localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)})==="dark"){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark"}}catch(e){}`;
