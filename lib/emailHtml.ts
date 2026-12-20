const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escapes plain text for use in HTML content or a quoted attribute. */
export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (c) => ENTITIES[c]);

// Same as escapeHtml, but for text that is already HTML: existing entities such as &amp; are kept.
const escapeMarkup = (value: string) =>
  value.replace(/&(?!(?:[a-z][a-z0-9]*|#\d+|#x[0-9a-f]+);)|[<>"']/gi, (c) => ENTITIES[c]);

// What the contact form's editor can produce, apart from links and images.
const ALLOWED_TAGS = new Set([
  'p', 'strong', 'em', 's', 'u', 'code', 'pre', 'blockquote', 'ul', 'ol', 'li',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
]);
const VOID_TAGS = new Set(['br', 'hr']);

const SAFE_LINK = /^(?:https?:\/\/|mailto:|tel:)/i;
const SAFE_IMAGE = /^(?:https?:\/\/|data:image\/(?:png|jpe?g|gif|webp);base64,)/i;

const getAttribute = (attributes: string, name: string) =>
  attributes.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1] ?? '';

/**
 * Rebuilds the visitor's message from known-safe tags. Nothing is passed through as written:
 * allowed tags lose their attributes, other tags are dropped, and tags are always balanced,
 * so a message cannot run code or break out of the email layout.
 */
export function sanitizeMessageHtml(html: string): string {
  const openTags: string[] = [];
  let result = '';
  let position = 0;

  for (const match of html.matchAll(/<(\/?)([a-z][a-z0-9]*)([^<>]*)>/gi)) {
    result += escapeMarkup(html.slice(position, match.index));
    position = match.index + match[0].length;

    const isClosing = match[1] === '/';
    const tag = match[2].toLowerCase();
    const attributes = match[3];

    if (isClosing) {
      const openIndex = openTags.lastIndexOf(tag);
      if (openIndex !== -1) {
        result += openTags.splice(openIndex).reverse().map((t) => `</${t}>`).join('');
      }
    } else if (VOID_TAGS.has(tag)) {
      result += `<${tag}>`;
    } else if (tag === 'img') {
      const src = getAttribute(attributes, 'src');
      if (SAFE_IMAGE.test(src)) {
        result += `<img src="${escapeMarkup(src)}" alt="" style="max-width: 100%;">`;
      }
    } else if (tag === 'a') {
      const href = getAttribute(attributes, 'href');
      if (SAFE_LINK.test(href)) {
        result += `<a href="${escapeMarkup(href)}" style="color: #2563eb;">`;
        openTags.push(tag);
      }
    } else if (ALLOWED_TAGS.has(tag)) {
      result += `<${tag}>`;
      openTags.push(tag);
    }
  }

  result += escapeMarkup(html.slice(position));
  return result + openTags.reverse().map((t) => `</${t}>`).join('');
}
