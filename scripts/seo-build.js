#!/usr/bin/env node

/**
 * SEO Build Script - Automates post-build SEO tasks
 *
 * This script runs after the build process to:
 * 1. Generate sitemaps
 * 2. Validate SEO requirements
 * 3. Create SEO reports
 * 4. Prepare for search engine submission
 */

const fs = require('fs').promises;
const path = require('path');

const SITE_URL = process.env.SITE_URL || 'https://www.ethicalbacklinks.com';
const OUTPUT_DIR = '.next';
const SITEMAP_FILE = 'public/sitemap.xml';
const ROBOTS_FILE = 'public/robots.txt';

/**
 * Colors for console output
 */
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

const log = {
  info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
  success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  warning: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  step: (msg) => console.log(`${colors.cyan}▶${colors.reset} ${msg}`),
};

/**
 * Check if file exists
 */
async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

/**
 * Validate sitemap.xml exists and is properly formatted
 */
async function validateSitemap() {
  log.step('Validating sitemap.xml...');

  if (!(await fileExists(SITEMAP_FILE))) {
    log.error('sitemap.xml not found! Run next-sitemap to generate it.');
    return false;
  }

  try {
    const sitemapContent = await fs.readFile(SITEMAP_FILE, 'utf8');

    // Basic validation
    if (!sitemapContent.includes('<?xml')) {
      log.error('sitemap.xml is not a valid XML file');
      return false;
    }

    // Check if it's a sitemap index or regular sitemap
    const isSitemapIndex = sitemapContent.includes('<sitemapindex');
    const isRegularSitemap = sitemapContent.includes('<urlset');

    if (!isSitemapIndex && !isRegularSitemap) {
      log.error('sitemap.xml missing <sitemapindex> or <urlset> tag');
      return false;
    }

    if (isSitemapIndex) {
      // It's a sitemap index - check for child sitemaps
      const sitemapCount = (sitemapContent.match(/<sitemap>/g) || []).length;
      log.success(`Sitemap index validated - ${sitemapCount} child sitemaps found`);

      // Try to validate the first child sitemap
      const sitemap0Path = 'public/sitemap-0.xml';
      if (await fileExists(sitemap0Path)) {
        const sitemap0Content = await fs.readFile(sitemap0Path, 'utf8');
        const urlCount = (sitemap0Content.match(/<url>/g) || []).length;
        log.success(`sitemap-0.xml validated - ${urlCount} URLs found`);

        // Check if blog URLs are included
        if (sitemap0Content.includes('/blog/')) {
          log.success('Blog URLs found in sitemap');
        }
      }
    } else {
      // Regular sitemap
      const urlCount = (sitemapContent.match(/<url>/g) || []).length;
      log.success(`Sitemap validated - ${urlCount} URLs found`);

      // Check if blog URLs are included
      if (sitemapContent.includes('/blog/')) {
        log.success('Blog URLs found in sitemap');
      }
    }

    return true;
  } catch (error) {
    log.error(`Failed to validate sitemap: ${error.message}`);
    return false;
  }
}

/**
 * Validate robots.txt exists and is properly configured
 */
async function validateRobotsTxt() {
  log.step('Validating robots.txt...');

  if (!(await fileExists(ROBOTS_FILE))) {
    log.error('robots.txt not found!');
    return false;
  }

  try {
    const robotsContent = await fs.readFile(ROBOTS_FILE, 'utf8');

    // Check for essential directives
    const hasUserAgent = robotsContent.includes('User-agent:');
    const hasSitemap = robotsContent.includes('Sitemap:');

    if (!hasUserAgent) {
      log.error('robots.txt missing User-agent directive');
      return false;
    }

    if (!hasSitemap) {
      log.warning('robots.txt missing Sitemap directive');
    } else {
      log.success('robots.txt properly configured');
    }

    // Check if sitemap URL is correct
    if (robotsContent.includes(SITE_URL)) {
      log.success('Correct sitemap URL found in robots.txt');
    } else {
      log.warning(`Sitemap URL in robots.txt may not match site URL (${SITE_URL})`);
    }

    return true;
  } catch (error) {
    log.error(`Failed to validate robots.txt: ${error.message}`);
    return false;
  }
}

/**
 * Generate SEO build report
 */
async function generateSEOReport() {
  log.step('Generating SEO build report...');

  const report = {
    buildDate: new Date().toISOString(),
    siteUrl: SITE_URL,
    checks: {
      sitemap: await validateSitemap(),
      robotsTxt: await validateRobotsTxt(),
    },
    nextSteps: [],
  };

  // Add recommendations based on validation results
  if (!report.checks.sitemap) {
    report.nextSteps.push('Generate sitemap with: npm run postbuild');
  }

  if (!report.checks.robotsTxt) {
    report.nextSteps.push('Generate robots.txt with next-sitemap configuration');
  }

  // Always add submission steps
  report.nextSteps.push(
    'Submit sitemap to Google Search Console',
    'Submit sitemap to Bing Webmaster Tools',
    'Verify structured data with Google Rich Results Test',
    'Check Core Web Vitals with PageSpeed Insights'
  );

  // Write report to file
  const reportPath = 'public/seo-build-report.json';
  await fs.writeFile(reportPath, JSON.stringify(report, null, 2));

  log.success(`SEO build report generated: ${reportPath}`);

  return report;
}

/**
 * Generate submission URLs for manual testing
 */
async function generateSubmissionURLs() {
  const urls = {
    googleSearchConsole: 'https://search.google.com/search-console',
    bingWebmasterTools: 'https://www.bing.com/webmasters',
    googleRichResultsTest: `https://search.google.com/test/rich-results?url=${encodeURIComponent(SITE_URL)}`,
    googlePageSpeedInsights: `https://pagespeed.web.dev/?url=${encodeURIComponent(SITE_URL)}`,
    sitemapUrls: {
      ping: {
        google: `https://www.google.com/ping?sitemap=${encodeURIComponent(SITE_URL + '/sitemap.xml')}`,
        bing: `https://www.bing.com/ping?sitemap=${encodeURIComponent(SITE_URL + '/sitemap.xml')}`,
      }
    }
  };

  const urlsPath = 'public/seo-submission-urls.json';
  await fs.writeFile(urlsPath, JSON.stringify(urls, null, 2));

  log.success(`Submission URLs generated: ${urlsPath}`);
  return urls;
}

/**
 * Main execution function
 */
async function main() {
  console.log(`${colors.bright}${colors.magenta}🚀 SEO Build Script${colors.reset}\n`);

  try {
    // Run all validation steps
    const sitemapValid = await validateSitemap();
    const robotsValid = await validateRobotsTxt();

    // Generate reports and URLs
    const report = await generateSEOReport();
    const urls = await generateSubmissionURLs();

    // Summary
    console.log(`\n${colors.bright}📊 Build Summary:${colors.reset}`);
    console.log(`Sitemap: ${sitemapValid ? colors.green + '✓ Valid' : colors.red + '✗ Issues found'}${colors.reset}`);
    console.log(`Robots.txt: ${robotsValid ? colors.green + '✓ Valid' : colors.red + '✗ Issues found'}${colors.reset}`);

    // Next steps
    if (report.nextSteps.length > 0) {
      console.log(`\n${colors.bright}📝 Next Steps:${colors.reset}`);
      report.nextSteps.forEach((step, index) => {
        console.log(`  ${index + 1}. ${step}`);
      });
    }

    // Quick links
    console.log(`\n${colors.bright}🔗 Quick Links:${colors.reset}`);
    console.log(`  Google Search Console: ${urls.googleSearchConsole}`);
    console.log(`  Bing Webmaster Tools: ${urls.bingWebmasterTools}`);
    console.log(`  Rich Results Test: ${urls.googleRichResultsTest}`);
    console.log(`  PageSpeed Insights: ${urls.googlePageSpeedInsights}`);

    // Sitemap ping URLs
    console.log(`\n${colors.bright}📡 Sitemap Ping URLs:${colors.reset}`);
    console.log(`  Google: ${urls.sitemapUrls.ping.google}`);
    console.log(`  Bing: ${urls.sitemapUrls.ping.bing}`);

    // Show warning if there are issues but don't fail the build
    if (!sitemapValid || !robotsValid) {
      console.log(`\n${colors.yellow}${colors.bright}⚠ SEO validation completed with warnings${colors.reset}\n`);
    } else {
      console.log(`\n${colors.green}${colors.bright}✅ SEO build process completed!${colors.reset}\n`);
    }

    // Don't fail the build - just warn about SEO issues
    process.exit(0);

  } catch (error) {
    log.error(`Build script failed: ${error.message}`);
    console.error(error);
    // Don't fail the build even on script errors
    process.exit(0);
  }
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = {
  validateSitemap,
  validateRobotsTxt,
  generateSEOReport,
  generateSubmissionURLs,
};