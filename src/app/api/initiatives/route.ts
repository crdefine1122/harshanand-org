import { NextResponse } from 'next/server';
import { getInitiativesCmsBundle } from '@/lib/initiatives-cms';

export const dynamic = 'force-dynamic';

/**
 * GET /api/initiatives
 * Public endpoint returning active Initiatives settings and ordered initiative cards.
 */
export async function GET() {
  try {
    const bundle = await getInitiativesCmsBundle(true);
    return NextResponse.json(
      { success: true, ...bundle },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('Public Initiatives CMS fetch error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to load initiatives.' },
      { status: 500 }
    );
  }
}
