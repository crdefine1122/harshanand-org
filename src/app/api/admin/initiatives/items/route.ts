import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { authenticateAdmin, logUserActivity } from '@/lib/auth';
import { ensureInitiativesCmsReady } from '@/lib/initiatives-cms';

export async function POST(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await ensureInitiativesCmsReady();
    const body = await req.json();

    const titleKn = String(body.title_kn || '').trim();
    const titleEn = String(body.title_en || '').trim();
    const descKn = String(body.description_kn || '').trim();
    const descEn = String(body.description_en || '').trim();

    if (!titleKn || !titleEn || !descKn || !descEn) {
      return NextResponse.json(
        { success: false, message: 'Title and description (EN & KN) are required.' },
        { status: 400 }
      );
    }

    const [result]: any = await pool.query(
      `INSERT INTO initiatives_items
       (category, badge_kn, badge_en, title_kn, title_en, description_kn, description_en, icon_name, accent_theme, image_url, status_label_kn, status_label_en, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        String(body.category || 'economy').trim(),
        String(body.badge_kn || '').trim(),
        String(body.badge_en || '').trim(),
        titleKn,
        titleEn,
        descKn,
        descEn,
        String(body.icon_name || 'Landmark').trim(),
        String(body.accent_theme || 'crimson').trim(),
        String(body.image_url || '').trim(),
        String(body.status_label_kn || 'ಸಕ್ರಿಯ ಯೋಜನೆ').trim(),
        String(body.status_label_en || 'Active Priority').trim(),
        parseInt(String(body.sort_order || 0), 10) || 0,
        body.is_active === 0 || body.is_active === false ? 0 : 1,
      ]
    );

    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_CREATE_INITIATIVE',
      headers: req.headers,
      metadata: { initiativeId: result.insertId, titleEn },
    });

    return NextResponse.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Create Initiative error:', error);
    return NextResponse.json({ success: false, message: 'Failed to create initiative.' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await ensureInitiativesCmsReady();
    const body = await req.json();
    const id = parseInt(String(body.id || 0), 10);
    if (!id) {
      return NextResponse.json({ success: false, message: 'Initiative ID is required.' }, { status: 400 });
    }

    await pool.query(
      `UPDATE initiatives_items
       SET category = ?, badge_kn = ?, badge_en = ?, title_kn = ?, title_en = ?,
           description_kn = ?, description_en = ?, icon_name = ?, accent_theme = ?,
           image_url = ?, status_label_kn = ?, status_label_en = ?, sort_order = ?, is_active = ?
       WHERE id = ?`,
      [
        String(body.category || 'economy').trim(),
        String(body.badge_kn || '').trim(),
        String(body.badge_en || '').trim(),
        String(body.title_kn || '').trim(),
        String(body.title_en || '').trim(),
        String(body.description_kn || '').trim(),
        String(body.description_en || '').trim(),
        String(body.icon_name || 'Landmark').trim(),
        String(body.accent_theme || 'crimson').trim(),
        String(body.image_url || '').trim(),
        String(body.status_label_kn || 'ಸಕ್ರಿಯ ಯೋಜನೆ').trim(),
        String(body.status_label_en || 'Active Priority').trim(),
        parseInt(String(body.sort_order || 0), 10) || 0,
        body.is_active === 0 || body.is_active === false ? 0 : 1,
        id,
      ]
    );

    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_UPDATE_INITIATIVE',
      headers: req.headers,
      metadata: { initiativeId: id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Update Initiative error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update initiative.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await ensureInitiativesCmsReady();
    const { searchParams } = new URL(req.url);
    const id = parseInt(searchParams.get('id') || '0', 10);
    if (!id) {
      return NextResponse.json({ success: false, message: 'Initiative ID is required.' }, { status: 400 });
    }

    await pool.query('DELETE FROM initiatives_items WHERE id = ?', [id]);
    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_DELETE_INITIATIVE',
      headers: req.headers,
      metadata: { initiativeId: id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete Initiative error:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete initiative.' }, { status: 500 });
  }
}
