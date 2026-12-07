import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { authenticateAdmin, logUserActivity } from '@/lib/auth';
import {
  DEFAULT_ALAND_SETTINGS,
  ensureAlandCmsReady,
  getAlandCmsBundle,
  type AlandPageSettings,
} from '@/lib/aland-cms';

export const dynamic = 'force-dynamic';

/**
 * GET /api/admin/aland
 * Admin-restricted: Retrieves all Aland CMS settings, Hoblis, roadmap items, and gallery entries.
 */
export async function GET(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json(
        { success: false, message: 'Forbidden: Admin access required.' },
        { status: 403 }
      );
    }

    const bundle = await getAlandCmsBundle(false);
    return NextResponse.json({ success: true, ...bundle });
  } catch (error) {
    console.error('Admin Aland CMS fetch error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to load Aland CMS settings.' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/admin/aland
 * Admin-restricted: Updates singleton Aland page settings (hero, overview, KPIs, headings, office CTA).
 */
export async function PUT(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json(
        { success: false, message: 'Forbidden: Admin access required.' },
        { status: 403 }
      );
    }

    await ensureAlandCmsReady();
    const body = await req.json();
    const incoming: Partial<AlandPageSettings> = body?.settings ?? body;

    if (!incoming || typeof incoming !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Invalid settings payload.' },
        { status: 400 }
      );
    }

    const current = await getAlandCmsBundle(false);
    const merged: AlandPageSettings = {
      ...DEFAULT_ALAND_SETTINGS,
      ...current.settings,
      ...incoming,
      metrics: Array.isArray(incoming.metrics)
        ? incoming.metrics
            .filter((m) => m && typeof m.value === 'string')
            .slice(0, 6)
        : current.settings.metrics,
    };

    await pool.query(
      `INSERT INTO aland_page_settings (id, settings_json, updated_by)
       VALUES (1, ?, ?)
       ON DUPLICATE KEY UPDATE settings_json = VALUES(settings_json), updated_by = VALUES(updated_by)`,
      [JSON.stringify(merged), admin.userId]
    );

    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_UPDATE_ALAND_SETTINGS',
      headers: req.headers,
      metadata: { updatedKeys: Object.keys(incoming) },
    });

    const refreshed = await getAlandCmsBundle(false);
    return NextResponse.json({
      success: true,
      message: 'Aland page settings saved successfully.',
      ...refreshed,
    });
  } catch (error) {
    console.error('Admin Aland settings save error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to save Aland page settings.' },
      { status: 500 }
    );
  }
}
