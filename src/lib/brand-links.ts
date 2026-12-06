import { SITE } from '../config/site';

/**
 * Turns the first "HollyList" written in the visible text of an HTML page
 * into a link to the app (SITE.appUrl). The following mentions stay plain
 * text: one link per page is enough, and a page full of identical links
 * is confusing for visitors and dilutes the internal linking for Google.
 *
 * Elements where a link would be invalid or annoying are ignored:
 * <head> (title, meta, JSON-LD), headings, existing links, buttons, <summary>
 * (a click must open the FAQ question), screen-reader-only texts
 * (<figcaption> of the mockups), code, SVG...
 */
const SKIPPED_ELEMENTS = new Set([
  'head',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'a',
  'button',
  'summary',
  'figcaption',
  'label',
  'select',
  'option',
  'textarea',
  'code',
  'pre',
  'svg',
  'noscript',
  'title',
]);

/** Raw content: jump straight to the closing tag. */
const RAW_TEXT_ELEMENTS = new Set(['script', 'style']);

const HTML_TOKEN = /<!--[\s\S]*?-->|<\/?[a-zA-Z][^\s/>]*(?:"[^"]*"|'[^']*'|[^'">])*>/g;
const BRAND_WORD = /(?<![\p{L}\p{N}_\-./@])HollyList(?![\p{L}\p{N}_\-@]|\.[\p{L}\p{N}])/u;

export function linkBrand(html: string): string {
  const skippedElementStack: string[] = [];
  let isBrandLinked = false;
  let output = '';
  let lastIndex = 0;

  /** Links the first brand mention found in a text node, if no link was added yet. */
  const linkFirstMention = (text: string): string => {
    if (isBrandLinked || skippedElementStack.length > 0) return text;

    const mention = BRAND_WORD.exec(text);
    if (!mention) return text;

    isBrandLinked = true;
    const textBefore = text.slice(0, mention.index);
    const textAfter = text.slice(mention.index + mention[0].length);
    return `${textBefore}<a href="${SITE.appUrl}" class="app-link">${mention[0]}</a>${textAfter}`;
  };

  HTML_TOKEN.lastIndex = 0;
  for (let match = HTML_TOKEN.exec(html); match; match = HTML_TOKEN.exec(html)) {
    output += linkFirstMention(html.slice(lastIndex, match.index));

    const tag = match[0];
    output += tag;
    lastIndex = HTML_TOKEN.lastIndex;

    const parsedTag = /^<(\/?)([a-zA-Z][^\s/>]*)/.exec(tag);
    if (!parsedTag) continue;
    const [, closingSlash, rawTagName] = parsedTag;
    const tagName = rawTagName.toLowerCase();

    if (!closingSlash && RAW_TEXT_ELEMENTS.has(tagName)) {
      const closingTagIndex = html.toLowerCase().indexOf(`</${tagName}`, lastIndex);
      const rawTextEnd = closingTagIndex === -1 ? html.length : closingTagIndex;
      output += html.slice(lastIndex, rawTextEnd);
      lastIndex = HTML_TOKEN.lastIndex = rawTextEnd;
      continue;
    }

    if (!SKIPPED_ELEMENTS.has(tagName)) continue;
    if (closingSlash) {
      const openingIndex = skippedElementStack.lastIndexOf(tagName);
      if (openingIndex !== -1) skippedElementStack.length = openingIndex;
    } else if (!tag.endsWith('/>')) {
      skippedElementStack.push(tagName);
    }
  }

  return output + linkFirstMention(html.slice(lastIndex));
}
