# WordPress-Level SEO Auto-Generation

This Next.js blog now has **WordPress-level automatic SEO** features that extract and optimize all meta tags, structured data, and SEO details from your WordPress blog posts.

## 🎯 Features

### ✅ Automatic SEO Plugin Detection
The system automatically detects and extracts SEO data from:
- **Yoast SEO** - Most popular WordPress SEO plugin
- **Rank Math** - Modern SEO plugin with advanced features
- **All in One SEO** - Alternative SEO solution
- **Fallback** - Automatic generation from WordPress post data if no plugin detected

### ✅ Auto-Generated Meta Tags

#### 1. **Title & Description**
- Automatically extracts SEO title from Yoast/RankMath
- Falls back to post title if no SEO plugin data
- Auto-generates meta description from excerpt or content
- Respects character limits (60 chars for title, 155 for description)

#### 2. **Canonical URLs**
- Automatically generates proper canonical URLs
- Format: `https://www.ethicalbacklinks.com/blog/{slug}`
- Prevents duplicate content issues

#### 3. **Open Graph Tags**
```html
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
<meta property="og:image" content="..." />
<meta property="og:type" content="article" />
<meta property="og:url" content="..." />
```

#### 4. **Twitter Card Tags**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="..." />
<meta name="twitter:description" content="..." />
<meta name="twitter:image" content="..." />
```

#### 5. **Article Meta Tags**
```html
<meta property="article:published_time" content="..." />
<meta property="article:modified_time" content="..." />
<meta property="article:author" content="..." />
<meta property="article:section" content="..." />
<meta property="article:tag" content="..." />
```

### ✅ Structured Data (Schema.org)

#### 1. **Article Schema**
Automatically generated with:
- Headline, description
- Author information
- Date published/modified
- Featured image
- Category/section
- Word count, reading time

#### 2. **Breadcrumb Schema**
Automatically creates breadcrumb structure:
```
Home > Blog > [Category] > [Article Title]
```

#### 3. **FAQ Schema** (Auto-Detected)
Automatically extracts FAQ schema from post content when it detects:
- H2/H3 headings followed by paragraphs
- Question-answer patterns
- Up to 10 FAQ items per post

Example:
```json
{
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is link building?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Link building is..."
      }
    }
  ]
}
```

#### 4. **How-To Schema** (Auto-Detected)
Automatically extracts How-To schema when it detects:
- Step-by-step content
- Numbered lists
- Step headings (e.g., "Step 1:", "1. Do this")

Example:
```json
{
  "@type": "HowTo",
  "name": "How to Build Quality Backlinks",
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "Research competitor backlinks",
      "text": "Use tools like Ahrefs..."
    }
  ]
}
```

### ✅ robots.txt Meta Tags
Automatically handles:
- `index` / `noindex`
- `follow` / `nofollow`
- `max-snippet`
- `max-image-preview`
- `max-video-preview`

### ✅ Additional Meta Tags
- **Reading time** - Auto-calculated (words ÷ 200)
- **Word count** - Extracted from content
- **Last modified date** - From WordPress
- **Categories & Tags** - Full taxonomy support

### ✅ Social Media Preview Optimization
- Auto-optimized images for social sharing
- Proper aspect ratios (1200x630 for OG, Twitter)
- Alt text from WordPress media library
- Fallback images if none specified

## 📝 How It Works

### For Blog Posts (`/blog/[slug]`)

1. **Fetch Post from WordPress API**
   ```javascript
   const post = await getPostBySlug(slug);
   ```

2. **Extract SEO Data Automatically**
   ```javascript
   const wpSEO = generatePostSEO(post);
   // Automatically detects Yoast/RankMath/AIOSEO
   ```

3. **Generate All Meta Tags**
   ```javascript
   <SEO
     title={wpSEO.title}
     description={wpSEO.description}
     canonical={wpSEO.canonical}
     ogImage={wpSEO.ogImage}
     // ... all other tags auto-populated
   />
   ```

### For Blog Index (`/blog`)

- Auto-generates SEO for blog listing page
- Pagination support (prev/next links)
- Category filtering with proper meta tags
- Structured data for blog collection

## 🔧 Configuration

### Base URL
Update in `/src/lib/wordpress-seo.js`:
```javascript
const baseUrl = 'https://www.ethicalbacklinks.com';
```

### WordPress API
Configure in `/src/lib/api.js`:
```javascript
const WP_API_BASE = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;
```

## 📊 SEO Features Comparison

| Feature | WordPress (Yoast/RankMath) | This Implementation |
|---------|---------------------------|---------------------|
| Auto meta title | ✅ | ✅ |
| Auto meta description | ✅ | ✅ |
| Canonical URLs | ✅ | ✅ |
| Open Graph | ✅ | ✅ |
| Twitter Cards | ✅ | ✅ |
| Article schema | ✅ | ✅ |
| Breadcrumb schema | ✅ | ✅ |
| FAQ schema | ⚠️ Manual | ✅ **Auto-detected** |
| How-To schema | ⚠️ Manual | ✅ **Auto-detected** |
| Reading time | ⚠️ Plugin needed | ✅ **Auto-calculated** |
| Last modified | ✅ | ✅ |
| robots.txt rules | ✅ | ✅ |

## 🚀 Benefits

1. **Zero Configuration** - Works automatically with any WordPress blog
2. **SEO Plugin Agnostic** - Works with Yoast, Rank Math, AIOSEO, or none
3. **Auto-Detection** - Automatically extracts FAQ and How-To schemas
4. **Fallback Support** - Always generates proper SEO even without plugins
5. **Performance** - Static generation with ISR (revalidate every 5 minutes)
6. **Type Safety** - Full TypeScript support
7. **Social Media Optimized** - Perfect previews on Facebook, Twitter, LinkedIn

## 📖 Usage Examples

### Example 1: Blog Post with Yoast SEO
```javascript
// WordPress post has Yoast data in yoast_head_json
// System automatically extracts:
// - SEO title: "10 Link Building Strategies | Ethical Backlinks"
// - Meta description: "Discover 10 proven link building strategies..."
// - OG image, Twitter card, etc.
```

### Example 2: Blog Post without SEO Plugin
```javascript
// System automatically generates from post data:
// - Title from post title
// - Description from excerpt
// - Image from featured media
// - All other meta tags with smart defaults
```

### Example 3: FAQ Detection
```html
<!-- In WordPress post content: -->
<h2>What is link building?</h2>
<p>Link building is the process of...</p>

<h2>Why are backlinks important?</h2>
<p>Backlinks are important because...</p>

<!-- Automatically generates FAQ schema -->
```

## 🔍 Testing Your SEO

### Check Meta Tags
View page source and look for:
```html
<head>
  <title>Your Post Title | Ethical Backlinks</title>
  <meta name="description" content="..." />
  <link rel="canonical" href="..." />
  <!-- ... all other tags -->
</head>
```

### Test Structured Data
Use Google's Rich Results Test:
https://search.google.com/test/rich-results

### Test Social Media Previews
- Facebook: https://developers.facebook.com/tools/debug/
- Twitter: https://cards-dev.twitter.com/validator
- LinkedIn: https://www.linkedin.com/post-inspector/

## 🎯 Best Practices

1. **Use SEO Plugin in WordPress** - For best results, install Yoast SEO or Rank Math
2. **Write Good Excerpts** - Used as fallback for meta descriptions
3. **Add Featured Images** - Used for social media previews
4. **Use Proper Headings** - H2/H3 for FAQ detection
5. **Structure How-To Content** - Use numbered steps for How-To schema

## 🐛 Troubleshooting

### SEO data not showing?
1. Check WordPress API includes `_embed` parameter
2. Verify SEO plugin data in API response
3. Check browser console for errors
4. Clear `.next` build cache

### Schema not validating?
1. Use Google Rich Results Test
2. Check for HTML entities in content
3. Verify all required schema fields present
4. Check FAQ/How-To patterns in content

## 📚 Additional Resources

- [Yoast SEO API](https://developer.yoast.com/customization/apis/rest-api/)
- [Rank Math API](https://rankmath.com/kb/rest-api/)
- [Schema.org Documentation](https://schema.org/)
- [Google Search Central](https://developers.google.com/search)

## 🎉 Summary

Your blog now has **enterprise-level SEO** that automatically:
- ✅ Extracts all SEO data from WordPress
- ✅ Generates perfect meta tags
- ✅ Creates rich structured data
- ✅ Optimizes social media previews
- ✅ Detects and creates FAQ/How-To schemas
- ✅ Handles all edge cases with smart fallbacks

**No manual SEO work required!** Just publish in WordPress, and everything is automatically optimized.