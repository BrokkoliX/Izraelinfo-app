/**
 * RSS Feed Parser for extracting author information
 * Since the WordPress REST API doesn't expose user data,
 * we parse the RSS feed to get author names from dc:creator tags
 */

interface RSSAuthorMap {
  [postId: number]: string;
}

/**
 * Parse RSS feed XML and extract author names mapped to post IDs
 */
export function parseRSSAuthors(xmlText: string): RSSAuthorMap {
  const authorMap: RSSAuthorMap = {};

  try {
    // Match all <item> blocks
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    const items = xmlText.match(itemRegex) || [];

    items.forEach((item) => {
      // Extract post ID from guid tag (format: https://izraelinfo.com/?p=12345)
      const guidMatch = item.match(/<guid[^>]*>([^<]+)<\/guid>/);
      let postId: number | null = null;

      if (guidMatch) {
        const guidUrl = guidMatch[1].trim();
        // Try to extract ID from ?p= parameter
        const idMatch = guidUrl.match(/\?p=(\d+)/);
        if (idMatch) {
          postId = parseInt(idMatch[1], 10);
        } else {
          // If guid is a permalink, try to extract from URL structure
          // e.g., https://izraelinfo.com/2025/12/15/some-post/
          // We'll skip these for now as they need API lookup
          return;
        }
      }

      // Extract author from dc:creator
      const authorMatch = item.match(/<dc:creator>\s*<!\[CDATA\[(.*?)\]\]>\s*<\/dc:creator>/);
      
      if (postId && authorMatch && authorMatch[1]) {
        const authorName = authorMatch[1].trim();
        authorMap[postId] = authorName;
      }
    });
  } catch (error) {
    console.error("Error parsing RSS feed:", error);
  }

  return authorMap;
}

/**
 * Fetch and parse the RSS feed to get author mappings
 * Fetches multiple pages to get more author data (each page has ~10 posts)
 */
export async function fetchRSSAuthors(): Promise<RSSAuthorMap> {
  const allAuthors: RSSAuthorMap = {};
  const pagesToFetch = 10; // Fetch 10 pages (~100 posts worth of author data)

  try {
    // Fetch multiple pages in parallel for better performance
    const fetchPromises = Array.from({ length: pagesToFetch }, (_, i) => {
      const pageNum = i + 1;
      const url = pageNum === 1 
        ? "https://izraelinfo.com/feed/"
        : `https://izraelinfo.com/feed/?paged=${pageNum}`;
      
      return fetch(url)
        .then(res => res.text())
        .then(xmlText => parseRSSAuthors(xmlText))
        .catch(error => {
          console.warn(`Error fetching RSS page ${pageNum}:`, error);
          return {};
        });
    });

    const results = await Promise.all(fetchPromises);
    
    // Merge all author maps
    results.forEach(authorMap => {
      Object.assign(allAuthors, authorMap);
    });

    console.log(`📚 Loaded ${Object.keys(allAuthors).length} authors from RSS feed`);
    return allAuthors;
  } catch (error) {
    console.error("Error fetching RSS feed:", error);
    return {};
  }
}
