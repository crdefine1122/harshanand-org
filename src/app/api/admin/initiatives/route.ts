import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { authenticateAdmin, logUserActivity } from '@/lib/auth';
import {
  DEFAULT_INITIATIVES_SETTINGS,
  ensureInitiativesCmsReady,
  getInitiativesCmsBundle,
  type InitiativesPageSettings,
} from '@/lib/initiatives-cms';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json(
        { success: false, message: 'Forbidden: Admin access required.' },
        { status: 403 }
      );
    }

    const bundle = await getInitiativesCmsBundle(false);
    return NextResponse.json({ success: true, ...bundle });
  } catch (error) {
    console.error('Admin Initiatives fetch error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to load initiatives CMS data.' },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json(
        { success: false, message: 'Forbidden: Admin access required.' },
        { status: 403 }
      );
    }

    await ensureInitiativesCmsReady();
    const body = await req.json();
    const incoming: Partial<InitiativesPageSettings> = body?.settings ?? body;

    if (!incoming || typeof incoming !== 'object') {
      return NextResponse.json({ success: false, message: 'Invalid settings payload.' }, { status: 400 });
    }

    const current = await getInitiativesCmsBundle(false);
    const merged: InitiativesPageSettings = {
      ...DEFAULT_INITIATIVES_SETTINGS,
      ...current.settings,
      ...incoming,
    };

    await pool.query(
      `INSERT INTO initiatives_page_settings (id, settings_json, updated_by)
       VALUES (1, ?, ?)
       ON DUPLICATE KEY UPDATE settings_json = VALUES(settings_json), updated_by = VALUES(updated_by)`,
      [JSON.stringify(merged), admin.userId]
    );

    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_UPDATE_INITIATIVES_SETTINGS',
      headers: req.headers,
      metadata: { updatedKeys: Object.keys(incoming) },
    });

    const refreshed = await getInitiativesCmsBundle(false);
    return NextResponse.json({
      success: true,
      message: 'Initiatives page settings saved.',
      ...refreshed,
    });
  } catch (error) {
    console.error('Admin Initiatives settings save error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to save initiatives settings.' },
      { status: 500 }
    );
  }
}
