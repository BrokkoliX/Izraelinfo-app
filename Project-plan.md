# IzraelInfo.com Mobile App - Project Plan

## Project Overview
A cross-platform mobile news reader app for izraelinfo.com WordPress site, providing native mobile access to news articles, blog posts, and category-based content browsing.

## 1. Technology Stack Selection

### Cross-Platform Framework: React Native
**Why React Native?**
- Single codebase for iOS and Android
- Excellent performance for content-heavy apps
- Strong community and ecosystem
- Easy integration with WordPress REST API
- Cost-effective development and maintenance
- **RTL Support**: Built-in support for right-to-left languages

### Key Technologies:
- **Frontend**: React Native with TypeScript
- **Navigation**: React Navigation 6
- **State Management**: Redux Toolkit + RTK Query (for API caching)
- **API Integration**: WordPress REST API
- **UI Components**: React Native Elements or NativeBase
- **Image Handling**: React Native Fast Image
- **Offline Storage**: AsyncStorage + Redux Persist
- **Push Notifications**: React Native Firebase
- **Analytics**: Firebase Analytics
- **Internationalization**: react-native-localize + i18next
- **RTL Support**: react-native-super-grid for RTL-aware layouts

### Language Support & RTL:
- **Content Display**: Articles shown in their original language from izraelinfo.com (no translation)
- **RTL Support**: Proper right-to-left text rendering for Hebrew articles
- **Mixed Content**: Support for Hungarian, Hebrew, and English articles as published on the website
- **Featured Category**: "Kiemelt" (https://izraelinfo.com/category/technikai/kiemelt/)
- **App Interface**: Can be in Hebrew, Hungarian, or English (minimal UI text)
- **Note**: The app is a mobile reader for izraelinfo.com content, not a translation tool

## 2. WordPress API Requirements

### WordPress REST API Setup
- Ensure WordPress REST API is enabled (usually default)
- **Essential Plugin for Mobile App**: 
  - **WP REST API V2 Menus** - for category menu endpoints (if needed)
- **Built-in WordPress Features**:
  - REST API is sufficient for posts, categories, and media
  - Featured images work out-of-the-box with WP REST API
  - No additional plugins required for basic functionality

### Required API Endpoints:
- `GET /wp-json/wp/v2/posts` - Latest posts
- `GET /wp-json/wp/v2/posts?categories={id}` - Posts by category
- `GET /wp-json/wp/v2/categories` - All categories
- `GET /wp-json/wp/v2/media/{id}` - Featured images
- `GET /wp-json/wp/v2/pages` - Static pages if needed
- Custom menu endpoint (via plugin)

## 3. App Architecture

### Folder Structure:
```
src/
├── components/           # Reusable UI components
├── screens/             # Screen components
├── navigation/          # Navigation configuration
├── services/           # API calls and external services
├── store/              # Redux store configuration
├── utils/              # Helper functions
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
├── constants/          # App constants and config
└── assets/             # Images, fonts, etc.
```

### Core Features Architecture:
1. **Article Reader** - HTML content rendering with proper styling
2. **Category Browser** - Dynamic menu from WordPress
3. **Search Functionality** - WordPress search API integration
4. **Offline Reading** - Cache articles for offline access
5. **Push Notifications** - Latest news alerts
6. **Sharing** - Social sharing capabilities

## 4. Core Features Specification

### 4.1 Main Screen (Home)
- **Latest Posts Feed**
  - Infinite scroll with pagination
  - Featured image thumbnails
  - Article titles and excerpts
  - Publication date and author
  - Pull-to-refresh functionality
  - Skeleton loading states

### 4.2 Category Navigation
- **Dynamic Menu System**
  - Fetch categories from WordPress
  - Hierarchical category support (if applicable)
  - Category icons (if available in WordPress)
  - Search within categories

### 4.3 Article Reader
- **Content Display**
  - Full HTML content rendering
  - Responsive image handling
  - Proper typography and spacing
  - Social sharing buttons
  - Related articles suggestions
  - Comments integration (if enabled)

### 4.4 Additional Features
- **Search**: Global search across all content
- **Bookmarks**: Save articles for later reading
- **Dark/Light Mode**: User preference themes
- **Font Size Control**: Accessibility options
- **Offline Mode**: Read cached articles without internet

## 5. User Interface Design

### Design Principles:
- **Clean and Readable**: Focus on content consumption with optimized typography
- **Mobile-First**: Optimized for small screens with touch-friendly UI elements
- **Performance**: Fast loading and smooth scrolling with optimized caching
- **Accessibility**: Support for screen readers and font scaling
- **Brand Colors**: Neutral/modern color scheme with dark mode support
- **RTL Support**: Automatic text direction for Hebrew articles (right-to-left rendering)
- **Content Faithful**: Display articles exactly as published on izraelinfo.com
- **Minimal UI**: Simple interface with basic labels (Home, Categories, etc.) in user's preferred language

### Key Screens:
1. **Splash Screen** - App loading with logo
2. **Home Screen** - Latest posts grid/list
3. **Category Screen** - Posts filtered by category
4. **Article Detail** - Full article with sharing options
5. **Search Screen** - Search input with results
6. **Settings Screen** - App preferences and about info

### Navigation Pattern:
- **Tab Navigation** (Bottom):
  - Home (Latest)
  - Categories
  - Search
  - Bookmarks
  - Settings
- **Stack Navigation** for drill-down (Category → Articles → Article Detail)

## 6. Development Phases (AI-Assisted Development)

### Phase 1: Foundation & Core (Week 1)
- [ ] Set up React Native project with TypeScript
- [ ] Configure navigation structure and RTL support
- [ ] Set up Redux store and API service
- [ ] Create UI components with olive green theme
- [ ] Test WordPress REST API endpoints
- [ ] Implement latest posts feed
- [ ] Build basic article reader

### Phase 2: Features & Content Display (Week 2)
- [x] Add UI language support (Hebrew/Hungarian/English labels for buttons, menus, etc.)
- [x] Implement RTL (Right-to-Left) text rendering for Hebrew articles
- [x] Create category navigation system (display categories from izraelinfo.com)
- [ ] Implement "Kiemelt" (Featured) category special handling
- [ ] Add search functionality
- [x] Implement offline storage and bookmarking
- [ ] Add sharing functionality

### Phase 3: Polish & Deploy (Week 3)
- [ ] RTL layout testing and fixes
- [ ] Performance optimization
- [ ] UI/UX polish and animations
- [ ] App store preparation (icons, screenshots, descriptions)
- [ ] Final testing and deployment

**Total Timeline: 3 weeks** (Thanks to AI assistance for rapid development!)

## 7. Technical Considerations

### Performance Optimization:
- **Image Optimization**: WebP support, lazy loading
- **Content Caching**: Smart caching strategy for articles
- **Bundle Size**: Code splitting and lazy loading
- **Memory Management**: Efficient list rendering with FlatList

### Security:
- **API Security**: Handle authentication if admin features needed
- **Data Validation**: Sanitize HTML content
- **SSL**: Ensure HTTPS for all API calls

### Accessibility:
- **Screen Reader Support**: Proper semantic markup
- **Touch Targets**: Minimum 44pt touch areas
- **Color Contrast**: WCAG compliance
- **Font Scaling**: Support for system font size preferences

## 8. WordPress Integration Requirements

### Site Preparation Checklist:
- [ ] Verify REST API is accessible at `izraelinfo.com/wp-json/wp/v2/`
- [ ] Install required plugins for enhanced API functionality
- [ ] Configure featured images for all posts
- [ ] Set up proper category structure
- [ ] Test API responses and pagination
- [ ] Consider CDN for image optimization

### Optional Enhancements:
- Custom endpoint for app-specific data
- Push notification integration with WordPress
- Analytics tracking for app usage
- Admin panel for app-specific settings

## 9. Deployment Strategy

### App Store Requirements:
- **iOS App Store**: Apple Developer Account ($99/year)
- **Google Play Store**: Google Play Console ($25 one-time)
- App icons in all required sizes
- Screenshots for all device types
- App descriptions and metadata
- Privacy policy and terms of service

### Release Strategy:
1. **Beta Release**: Limited testing group
2. **Soft Launch**: Gradual rollout
3. **Full Launch**: Complete availability
4. **Regular Updates**: Bug fixes and new features

## 10. Budget Estimation

### Development Costs (if outsourcing):
- **Design & Planning**: $2,000 - $5,000
- **Development**: $15,000 - $30,000
- **Testing & QA**: $3,000 - $5,000
- **App Store Fees**: $124/year
- **Maintenance**: $500 - $2,000/month

### DIY Development:
- Time investment: 8-12 weeks (part-time)
- App Store fees: $124/year
- Optional tools/services: $0 - $500

## 11. Success Metrics

### Key Performance Indicators:
- **Downloads**: App store downloads
- **Daily Active Users**: User engagement
- **Session Duration**: Time spent reading
- **Article Views**: Content consumption
- **User Retention**: 7-day and 30-day retention rates

## Next Steps

1. **Review and Approve Plan**: Confirm all requirements and features
2. **WordPress API Testing**: Verify all required endpoints work
3. **Set up Development Environment**: Install React Native and dependencies
4. **Create Initial Mockups**: UI/UX design validation
5. **Begin Phase 1 Development**: Project setup and foundation

---

## Current Implementation Status

**✅ COMPLETED:**
- WordPress REST API integration with izraelinfo.com
- Article reader with HTML rendering (displays content as published)
- RTL (Right-to-Left) text rendering for Hebrew articles
- Category browsing system (fetches categories from website)
- UI language selection (Hebrew/Hungarian/English for app labels)
- Bookmark functionality
- Offline caching with React Query
- Bottom tab navigation
- Pull-to-refresh functionality
- Infinite scroll pagination for article lists

**🚧 IN PROGRESS / TODO:**
- Search functionality
- Share functionality
- Featured "Kiemelt" category special handling
- Push notifications
- Dark mode toggle
- Font size adjustment
- Comments integration

**Questions for Further Development:**

1. Should the app prioritize Hebrew or Hungarian as the default language for users in undetected regions?
2. Are there any specific categories or content types to prioritize beyond "Kiemelt"?
3. Do you want to include user registration/login features for personalized content?
4. Should we include comments functionality in the app?
5. Are there any specific design preferences or branding guidelines (logos, splash screen)?
6. Do you want push notifications for breaking news or specific categories?
7. Should the app support offline reading mode with downloaded articles?
