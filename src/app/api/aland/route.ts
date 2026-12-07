import { NextResponse } from 'next/server';
import { getAlandCmsBundle } from '@/lib/aland-cms';

export const dynamic = 'force-dynamic';

/**
 * GET /api/aland
 * Public endpoint returning active Aland page settings, Hoblis, roadmap pillars, and gallery photos.
 */
export async function GET() {
  try {
    const bundle = await getAlandCmsBundle(true);
    return NextResponse.json(
      {
        success: true,
        ...bundle,
      },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (error) {
    console.error('Public Aland CMS fetch error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to load Aland constituency content.' },
      { status: 500 }
    );
  }
}
