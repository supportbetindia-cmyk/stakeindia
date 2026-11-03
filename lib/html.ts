import sanitizeHtml from "sanitize-html";

// Cleans post HTML on the server before saving. Only these tags/attributes survive; scripts, styles,
// iframes, onclick=… and anything pasted from Word/Docs that we don't use are removed.
export function cleanPostHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: [
      "h2", "h3", "h4", "p", "br", "hr",
      "strong", "em", "u", "s", "code", "pre", "blockquote",
      "a", "ul", "ol", "li",
      "table", "thead", "tbody", "tr", "th", "td",
      "img",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemes: ["https", "http", "mailto", "tel"], // no javascript: links
    allowProtocolRelative: false,
    transformTags: {
      h1: "h2", // the post title is the page's only <h1>
      h5: "h4",
      h6: "h4",
      b: "strong",
      i: "em",
      // your own pages: plain link; other sites: open in a new tab, safely
      a: (tagName, attribs) => {
        const href = attribs.href ?? "";
        const external = /^https?:\/\//.test(href);
        const linkAttribs: Record<string, string> = external ? { href, target: "_blank", rel: "noopener noreferrer" } : { href };
        return { tagName, attribs: linkAttribs };
      },
    },
    // only images uploaded to your own storage (/media/…); hotlinked images from other sites break later
    exclusiveFilter: (frame) => frame.tag === "img" && !frame.attribs.src?.startsWith("/media/"),
  });
}

// True when the post has no words and no images (e.g. only empty paragraphs)
export const isEmptyHtml = (html: string) => !html.replace(/<[^>]*>|&nbsp;/g, "").trim() && !/<img\s/i.test(html);
