import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { authenticateAdmin, logUserActivity } from '@/lib/auth';
import { ensureAlandCmsReady } from '@/lib/aland-cms';

const normalizeStringList = (input: unknown): string[] => {
  if (Array.isArray(input)) {
    return input.map((v) => String(v).trim()).filter(Boolean);
  }
  if (typeof input === 'string') {
    return input
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
};

export async function POST(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await ensureAlandCmsReady();
    const body = await req.json();

    const titleKn = String(body.title_kn || '').trim();
    const titleEn = String(body.title_en || '').trim();
    const descKn = String(body.description_kn || '').trim();
    const descEn = String(body.description_en || '').trim();

    if (!titleKn || !titleEn || !descKn || !descEn) {
      return NextResponse.json(
        { success: false, message: 'Pillar title and description (EN & KN) are required.' },
        { status: 400 }
      );
    }

    const highlightsKn = normalizeStringList(body.highlights_kn);
    const highlightsEn = normalizeStringList(body.highlights_en);

    const [result]: any = await pool.query(
      `INSERT INTO aland_roadmap_items
       (badge_kn, badge_en, title_kn, title_en, description_kn, description_en, icon_name, accent_theme, image_url, highlights_kn, highlights_en, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        String(body.badge_kn || '').trim(),
        String(body.badge_en || '').trim(),
        titleKn,
        titleEn,
        descKn,
        descEn,
        String(body.icon_name || 'Landmark').trim(),
        String(body.accent_theme || 'crimson').trim(),
        String(body.image_url || '').trim(),
        JSON.stringify(highlightsKn),
        JSON.stringify(highlightsEn),
        parseInt(String(body.sort_order || 0), 10) || 0,
        body.is_active === 0 || body.is_active === false ? 0 : 1,
      ]
    );

    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_CREATE_ALAND_ROADMAP',
      headers: req.headers,
      metadata: { roadmapId: result.insertId, titleEn },
    });

    return NextResponse.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Create Roadmap error:', error);
    return NextResponse.json({ success: false, message: 'Failed to create roadmap pillar.' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await ensureAlandCmsReady();
    const body = await req.json();
    const id = parseInt(String(body.id || 0), 10);
    if (!id) {
      return NextResponse.json({ success: false, message: 'Roadmap ID is required.' }, { status: 400 });
    }

    const highlightsKn = normalizeStringList(body.highlights_kn);
    const highlightsEn = normalizeStringList(body.highlights_en);

    await pool.query(
      `UPDATE aland_roadmap_items
       SET badge_kn = ?, badge_en = ?, title_kn = ?, title_en = ?,
           description_kn = ?, description_en = ?, icon_name = ?, accent_theme = ?,
           image_url = ?, highlights_kn = ?, highlights_en = ?, sort_order = ?, is_active = ?
       WHERE id = ?`,
      [
        String(body.badge_kn || '').trim(),
        String(body.badge_en || '').trim(),
        String(body.title_kn || '').trim(),
        String(body.title_en || '').trim(),
        String(body.description_kn || '').trim(),
        String(body.description_en || '').trim(),
        String(body.icon_name || 'Landmark').trim(),
        String(body.accent_theme || 'crimson').trim(),
        String(body.image_url || '').trim(),
        JSON.stringify(highlightsKn),
        JSON.stringify(highlightsEn),
        parseInt(String(body.sort_order || 0), 10) || 0,
        body.is_active === 0 || body.is_active === false ? 0 : 1,
        id,
      ]
    );

    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_UPDATE_ALAND_ROADMAP',
      headers: req.headers,
      metadata: { roadmapId: id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Update Roadmap error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update roadmap pillar.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await ensureAlandCmsReady();
    const { searchParams } = new URL(req.url);
    const id = parseInt(searchParams.get('id') || '0', 10);
    if (!id) {
      return NextResponse.json({ success: false, message: 'Roadmap ID is required.' }, { status: 400 });
    }

    await pool.query('DELETE FROM aland_roadmap_items WHERE id = ?', [id]);
    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_DELETE_ALAND_ROADMAP',
      headers: req.headers,
      metadata: { roadmapId: id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete Roadmap error:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete roadmap pillar.' }, { status: 500 });
  }
}
