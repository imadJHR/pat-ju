import { NextRequest, NextResponse } from 'next/server';
import { parseSitemap } from '@/lib/sitemap-parser';
import { isValidSitemapUrl, normalizeSitemapUrl } from '@/utils/sitemap-utils';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json(
      { error: 'URL parameter is required' },
      { status: 400 }
    );
  }

  if (!isValidSitemapUrl(url)) {
    return NextResponse.json(
      { error: 'Invalid sitemap URL' },
      { status: 400 }
    );
  }

  try {
    const normalizedUrl = normalizeSitemapUrl(url);
    const sitemapData = await parseSitemap(normalizedUrl);
    
    return NextResponse.json({
      success: true,
      data: sitemapData,
      fetchedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('API Error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch sitemap',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { urls } = body;

    if (!urls || !Array.isArray(urls)) {
      return NextResponse.json(
        { error: 'URLs array is required' },
        { status: 400 }
      );
    }

    // Traiter plusieurs sitemaps en parallèle
    const sitemapPromises = urls
      .filter(url => isValidSitemapUrl(url))
      .map(url => parseSitemap(normalizeSitemapUrl(url)).catch(error => ({
        url,
        error: error.message,
        urls: []
      })));

    const results = await Promise.all(sitemapPromises);

    return NextResponse.json({
      success: true,
      results,
      totalProcessed: results.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 400 }
    );
  }
}