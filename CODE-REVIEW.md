# Code Review - IzraelInfo Mobile App

## Executive Summary
The codebase is well-structured and functional, but there are several areas for improvement regarding error handling, user experience, RTL support, performance optimization, and missing features.

---

## 🔴 CRITICAL ISSUES

### 1. Missing Assets Directory
**Issue:** `app.json` references `./assets/icon.png` and `./assets/splash.png` but the assets directory doesn't exist.

**Impact:** App build will fail.

**Fix:**
```bash
mkdir -p assets
```
Create placeholder images or download from design team.

---

### 2. BookmarksScreen - Poor UX
**File:** `src/features/bookmarks/BookmarksScreen.tsx`

**Issues:**
- Only shows post IDs, not actual article data
- No refresh mechanism to reload bookmarks
- Missing translations for UI text
- No ability to remove bookmarks from this screen

**Fix Required:** Fetch actual post data for bookmarked articles.

---

### 3. ArticleScreen - Bookmark Status Not Initialized
**File:** `src/features/article/ArticleScreen.tsx`

**Issue:** `bookmarkStatus` state doesn't check if article is already bookmarked on load.

**Current:**
```tsx
const [bookmarkStatus, setBookmarkStatus] = useState<"idle" | "saved">("idle");
```

**Should be:**
```tsx
const [bookmarkStatus, setBookmarkStatus] = useState<"idle" | "saved" | "loading">("loading");

useEffect(() => {
  getBookmarks().then(ids => {
    setBookmarkStatus(ids.includes(route.params.postId) ? "saved" : "idle");
  });
}, [route.params.postId]);
```

---

### 4. Missing Error Boundaries
**Issue:** No error boundaries implemented - app crashes propagate to user.

**Fix Required:** Add React Error Boundary component.

---

## ⚠️ HIGH PRIORITY ISSUES

### 5. RTL Support Incomplete
**File:** `src/core/utils/rtl.ts`

**Issues:**
- RTL only applied in Settings, not automatic based on content
- Needs restart after language change (poor UX)
- Article content doesn't auto-detect RTL

**Improvements Needed:**
- Auto-detect Hebrew content in articles and apply RTL
- Apply RTL to individual text components, not globally
- Use `I18nManager.isRTL` conditionally in layouts

---

### 6. No Offline Indicator
**Issue:** Users can't tell if they're viewing cached vs fresh data.

**Fix:** Add network status indicator and "offline mode" badge.

---

### 7. Missing Pull-to-Refresh on Some Screens
**Files:** 
- `src/features/categories/CategoriesScreen.tsx` - No refresh
- `src/features/bookmarks/BookmarksScreen.tsx` - No refresh

**Fix:** Add `refreshing` and `onRefresh` props to FlatList.

---

### 8. No Loading States for Images
**File:** `src/features/home/HomeScreen.tsx`

**Issue:** Images appear instantly or not at all - no loading placeholder.

**Fix:** Add `placeholder` prop to `expo-image`:
```tsx
<Image
  source={{ uri: img }}
  placeholder={require('./placeholder.png')} // or blurhash
  style={...}
/>
```

---

### 9. HTML Content Security
**File:** `src/core/utils/html.ts`

**Issue:** Only removes `<script>` tags, but doesn't sanitize other dangerous HTML.

**Recommendation:** Add HTML sanitization library or improve regex patterns:
```typescript
export function sanitizeHtml(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/on\w+="[^"]*"/gi, "") // remove inline event handlers
    .replace(/javascript:/gi, "");
}
```

---

### 10. No Date Formatting
**Issue:** Post dates are not displayed anywhere despite being available in API.

**Fix:** Add date display in article cards and article screen:
```tsx
import { formatDistanceToNow } from 'date-fns';
import { he, enUS, hu } from 'date-fns/locale';

const locale = { he, en: enUS, hu }[i18n.language] || enUS;
const dateText = formatDistanceToNow(new Date(item.date), { addSuffix: true, locale });
```

---

## 🟡 MEDIUM PRIORITY ISSUES

### 11. Hardcoded Strings
**Files:** Multiple

**Issues:**
- "Open in browser" - not translated
- "Bookmarked" / "Bookmark" - not translated
- "Saved articles (IDs for MVP)" - hardcoded
- "No bookmarks yet." - not translated

**Fix:** Add all strings to `resources.ts` and use `t()` function.

---

### 12. No Author Display
**Issue:** Author data is fetched (`_embedded.author`) but never displayed.

**Fix:** Add author name to article cards and article detail screen.

---

### 13. Inconsistent Error Handling
**Issues:**
- HomeScreen shows error with `t("error")`
- ArticleScreen shows "Failed to load article." (hardcoded)
- No retry buttons on most error states

**Fix:** Standardize error UI component with retry action.

---

### 14. Theme Doesn't Support Dark Mode
**File:** `src/app/theme/theme.ts`

**Issue:** Theme has hardcoded light colors, no dark mode variant despite `app.json` having `"userInterfaceStyle": "automatic"`.

**Fix Required:** Create theme context with light/dark variants.

---

### 15. Categories API Might Return More Than 100
**File:** `src/features/categories/hooks.ts`

**Issue:** `per_page: 100` might not fetch all categories if site has more.

**Fix:** Either increase limit or implement pagination for categories.

---

### 16. No Share Implementation
**File:** `src/features/article/ArticleScreen.tsx`

**Issue:** No share button despite being in project requirements.

**Fix:** Add React Native Share:
```tsx
import { Share } from 'react-native';

const handleShare = async () => {
  if (!q.data) return;
  await Share.share({
    message: `${title}\n${q.data.link}`,
    url: q.data.link,
  });
};
```

---

### 17. No Search Implementation
**Issue:** Search screen is missing entirely despite being in tab navigator initially.

**Status:** Needs implementation using WordPress search endpoint:
```
/wp-json/wp/v2/posts?search=query
```

---

### 18. Featured Image Missing in Category Feed
**File:** `src/features/categories/CategoryFeedScreen.tsx`

**Issue:** Home screen shows images, but category feed doesn't.

**Fix:** Add image rendering like in HomeScreen.

---

## 🟢 LOW PRIORITY / ENHANCEMENTS

### 19. Performance Optimization - FlatList
**Files:** All list screens

**Enhancement:** Add `maxToRenderPerBatch` and `windowSize` props:
```tsx
<FlatList
  maxToRenderPerBatch={5}
  windowSize={10}
  removeClippedSubviews={true}
  ...
/>
```

---

### 20. Add Skeleton Loaders
**Issue:** Loading states only show spinner - not engaging.

**Enhancement:** Use skeleton loading placeholders for better UX.

---

### 21. Add Image Caching
**Issue:** Images reload on every visit.

**Enhancement:** `expo-image` has built-in caching, but ensure proper cache policies:
```tsx
<Image
  cachePolicy="memory-disk"
  ...
/>
```

---

### 22. Add Analytics
**Issue:** No analytics tracking for user behavior.

**Enhancement:** Add Firebase Analytics or similar:
- Track screen views
- Track article reads
- Track bookmarks
- Track shares

---

### 23. Add Crash Reporting
**Issue:** No way to track production crashes.

**Enhancement:** Add Sentry or Firebase Crashlytics.

---

### 24. Accessibility Improvements
**Issues:**
- No `accessibilityLabel` on pressable elements
- No `accessibilityRole` defined
- No `accessibilityHint` for complex interactions

**Fix:** Add accessibility props to all interactive elements.

---

### 25. Add Haptic Feedback
**Enhancement:** Add subtle haptic feedback for bookmarks and other actions:
```tsx
import * as Haptics from 'expo-haptics';

Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
```

---

### 26. TypeScript Strict Mode
**File:** `tsconfig.json`

**Enhancement:** Enable stricter TypeScript checks:
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

---

### 27. Add Comments Feature
**Issue:** WordPress supports comments but app doesn't display them.

**Enhancement:** Add comments section to ArticleScreen using:
```
/wp-json/wp/v2/comments?post={postId}
```

---

### 28. Deep Linking
**Issue:** No deep link support for sharing specific articles.

**Enhancement:** Configure deep links in `app.json` and handle in navigation.

---

## 📋 MISSING FEATURES FROM PROJECT PLAN

### 29. Font Size Control
**Status:** ❌ Not implemented
**Location:** Should be in SettingsScreen

---

### 30. Dark Mode Toggle
**Status:** ❌ Not implemented
**Location:** Should be in SettingsScreen

---

### 31. "Kiemelt" Featured Category
**Status:** ❌ No special handling
**Action Required:** Add featured section or highlight in category list

---

### 32. Push Notifications
**Status:** ❌ Not implemented
**Required:** Firebase setup + notification handling

---

## 🎯 RECOMMENDED PRIORITY ORDER

### Sprint 1 (Critical Fixes)
1. ✅ Create assets directory and add placeholder images
2. ✅ Fix BookmarksScreen to fetch actual post data
3. ✅ Initialize bookmark status correctly in ArticleScreen
4. ✅ Add Error Boundaries
5. ✅ Translate all hardcoded strings

### Sprint 2 (UX Improvements)
6. ✅ Add share functionality
7. ✅ Add pull-to-refresh to all screens
8. ✅ Add date formatting to posts
9. ✅ Add author display
10. ✅ Add featured images to CategoryFeed

### Sprint 3 (Features)
11. ✅ Implement Search screen
12. ✅ Add dark mode support
13. ✅ Add font size control
14. ✅ Improve RTL handling
15. ✅ Add offline indicator

### Sprint 4 (Polish)
16. ✅ Add skeleton loaders
17. ✅ Add accessibility labels
18. ✅ Add analytics
19. ✅ Add crash reporting
20. ✅ Optimize performance

---

## 💡 CODE QUALITY RECOMMENDATIONS

### Use Constants for Magic Numbers
```typescript
// src/constants/config.ts
export const POSTS_PER_PAGE = 10;
export const CATEGORIES_LIMIT = 100;
export const IMAGE_CACHE_POLICY = 'memory-disk';
```

### Create Reusable Components
- `PostCard` component (used in Home, Category, Bookmarks)
- `ErrorView` component (with retry button)
- `EmptyState` component
- `LoadingSpinner` component

### Add PropTypes/TypeScript Interfaces
```typescript
// src/types/navigation.ts
export type ArticleScreenParams = {
  postId: number;
  title?: string;
};
```

### Environment Variables
Create `.env` file for configuration:
```
WP_BASE_URL=https://izraelinfo.com/wp-json/wp/v2
API_TIMEOUT=15000
```

---

## 🧪 TESTING RECOMMENDATIONS

### Add Unit Tests
- Utility functions (stripHtml, removeScripts, sanitizeHtml)
- Bookmark storage functions
- RTL detection logic

### Add Integration Tests
- API calls and data transformation
- Navigation flows
- Bookmark add/remove

### Add E2E Tests
- Complete user flows (browse → read → bookmark)
- Language switching
- Offline mode

---

## 📱 APP STORE PREPARATION

### Still Missing
- [ ] App icon (1024x1024)
- [ ] Splash screen
- [ ] Screenshots for all device sizes
- [ ] Privacy policy URL
- [ ] Terms of service
- [ ] App store descriptions (Hebrew, Hungarian, English)
- [ ] Keywords for ASO

---

## 🔒 SECURITY CHECKLIST

- [x] HTTPS for API calls
- [ ] HTML sanitization (needs improvement)
- [ ] Input validation on search
- [ ] Rate limiting considerations
- [ ] Secure storage for sensitive data (if any)
- [ ] Certificate pinning (optional but recommended)

---

Have a nice day! 🌟
