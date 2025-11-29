// API route for pinging search engines about sitemap updates

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { engine, url } = req.body;

  if (!engine || !url) {
    return res.status(400).json({ message: 'Engine and URL are required' });
  }

  try {
    // Validate URL format
    new URL(url);

    // Make the ping request to the search engine
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    const response = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'User-Agent': 'EthicalBacklinks-SitemapPinger/1.0',
      },
    });

    clearTimeout(timeoutId);

    const result = {
      engine,
      url,
      status: response.status,
      statusText: response.statusText,
      success: response.ok,
      timestamp: new Date().toISOString(),
    };

    // Log the ping for monitoring
    console.log('Sitemap ping result:', result);

    if (response.ok) {
      res.status(200).json({
        message: `Successfully pinged ${engine}`,
        ...result,
      });
    } else {
      res.status(response.status).json({
        message: `Failed to ping ${engine}`,
        ...result,
      });
    }

  } catch (error) {
    console.error('Sitemap ping error:', error);

    let errorMessage = 'Failed to ping search engine';
    let statusCode = 500;

    if (error.name === 'AbortError') {
      errorMessage = 'Request timeout';
      statusCode = 408;
    } else if (error.message.includes('Invalid URL')) {
      errorMessage = 'Invalid URL format';
      statusCode = 400;
    }

    res.status(statusCode).json({
      message: errorMessage,
      engine,
      url,
      error: error.message,
      success: false,
      timestamp: new Date().toISOString(),
    });
  }
}