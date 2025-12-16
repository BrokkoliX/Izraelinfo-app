export function stripHtml(html: string): string {
  return html.replace(/<\/?[^>]+(>|$)/g, "").replace(/\s+/g, " ").trim();
}

export function removeScripts(html: string): string {
  return html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");
}
