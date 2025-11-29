/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.SITE_URL || 'https://www.ethicalbacklinks.com',
    generateRobotsTxt: true,
    generateIndexSitemap: false, // Disable sitemap index - generate single sitemap
    changefreq: 'daily',
    priority: 0.7,
    sitemapSize: 50000, // Large size to fit all URLs in one file
    transform: async(config, path) => {
        // Custom priority for different page types
        let priority = config.priority;
        let changefreq = config.changefreq;

        if (path === '/') {
            priority = 1.0;
            changefreq = 'daily';
        } else if (path.startsWith('/blog/')) {
            priority = 0.8;
            changefreq = 'weekly';
        } else if (path.startsWith('/services/') || path.startsWith('/pricing/')) {
            priority = 0.9;
            changefreq = 'weekly';
        } else if (path.startsWith('/about/') || path.startsWith('/contact/')) {
            priority = 0.6;
            changefreq = 'monthly';
        }

        return {
            loc: path,
            changefreq,
            priority,
            lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
            alternateRefs: config.alternateRefs ?? [],
        };
    },
    robotsTxtOptions: {
        policies: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/api/', '/admin/', '/private/', '/_next/', '/404', '/500'],
            },
            {
                userAgent: 'Googlebot',
                allow: '/',
                disallow: ['/api/', '/admin/', '/private/'],
                crawlDelay: 1,
            },
            {
                userAgent: 'Bingbot',
                allow: '/',
                disallow: ['/api/', '/admin/', '/private/'],
                crawlDelay: 1,
            }
        ],
        transformRobotsTxt: async (_, robotsTxt) => {
            return `${robotsTxt}

# Additional crawl instructions
Crawl-delay: 1

# Sitemap location
Sitemap: https://www.ethicalbacklinks.com/sitemap.xml

# Host directive
Host: https://www.ethicalbacklinks.com`;
        },
    },
    exclude: [
        '/server-sitemap.xml',
        '/api/*',
        '/admin/*',
        '/private/*',
        '/_*',
    ],
    additionalPaths: async (config) => {
        const result = [];

        // Add static pages manually
        const staticPages = [
            '/',
            '/services',
            '/about',
            '/contact',
            '/pricing',
            '/case-studies',
            '/blog',
            '/sitemap',
            '/privacy',
            '/terms',
            '/cookies',
        ];

        staticPages.forEach((path) => {
            result.push({
                loc: path,
                changefreq: 'weekly',
                priority: path === '/' ? 1.0 : 0.7,
                lastmod: new Date().toISOString(),
            });
        });

        // Fetch blog posts and add them to sitemap
        try {
            const { getAllPosts } = require('./src/lib/api');
            const postsResult = await Promise.race([
                getAllPosts(1, 100),
                new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 10000))
            ]);

            if (postsResult?.posts) {
                postsResult.posts.forEach((post) => {
                    // Ensure date is in ISO 8601 format with timezone
                    let lastmod = new Date().toISOString();
                    if (post.modified) {
                        lastmod = new Date(post.modified).toISOString();
                    } else if (post.date) {
                        lastmod = new Date(post.date).toISOString();
                    }

                    result.push({
                        loc: `/blog/${post.slug}`,
                        changefreq: 'weekly',
                        priority: 0.8,
                        lastmod: lastmod,
                    });
                });
            }
        } catch (error) {
            console.warn('Failed to fetch blog posts for sitemap:', error.message);
        }

        return result;
    },
};