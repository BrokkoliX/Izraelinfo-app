/**
 * Author utilities for handling author information
 * Since the WordPress API doesn't expose user data publicly,
 * we maintain a mapping of known author IDs to names
 */

// Known author mapping - can be expanded as needed
// Add verified author names here when discovered
// Example: 303: "John Doe"
const AUTHOR_MAPPING: Record<number, string> = {
  // Add authors with their actual names as they are discovered
  // Do NOT use site name as author name
};

/**
 * Get author name from WordPress post data
 * Relies primarily on embedded author data from the WordPress API.
 * Tries multiple sources in order of preference:
 * 1. Embedded author data from WordPress API (primary source)
 * 2. Known author mapping by ID (fallback for cached/offline data)
 * 3. Empty string if no author information is available
 */
export function getAuthorName(post: { 
  author: number; 
  _embedded?: { 
    author?: Array<{ name?: string; code?: string; message?: string }> 
  } 
}): string {
  // Primary source: Use embedded author data from WordPress API
  const embeddedAuthor = post._embedded?.author?.[0];
  if (embeddedAuthor) {
    // Check if it's valid author data (has name and no error code)
    if (embeddedAuthor.name && !embeddedAuthor.code) {
      return embeddedAuthor.name;
    }
  }

  // Fallback: Use known author mapping (for cached data or when API doesn't embed)
  const authorName = AUTHOR_MAPPING[post.author];
  if (authorName) {
    return authorName;
  }

  // No author information available - return empty string
  return "";
}

/**
 * Check if we have author information available for this post
 */
export function hasAuthorInfo(post: { 
  author: number; 
  _embedded?: { 
    author?: Array<{ name?: string; code?: string; message?: string }> 
  } 
}): boolean {
  // Check if embedded author is available and valid
  const embeddedAuthor = post._embedded?.author?.[0];
  if (embeddedAuthor?.name && !embeddedAuthor.code) {
    return true;
  }

  // Check if we have the author in our mapping
  return Boolean(AUTHOR_MAPPING[post.author]);
}

/**
 * Add a new author to the mapping (for future expansion)
 */
export function addAuthorToMapping(authorId: number, authorName: string): void {
  AUTHOR_MAPPING[authorId] = authorName;
}

/**
 * Get all known author IDs
 */
export function getKnownAuthorIds(): number[] {
  return Object.keys(AUTHOR_MAPPING).map(Number);
}