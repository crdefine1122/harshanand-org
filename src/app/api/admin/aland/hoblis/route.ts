import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { authenticateAdmin, logUserActivity } from '@/lib/auth';
import { ensureAlandCmsReady } from '@/lib/aland-cms';

export async function POST(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await ensureAlandCmsReady();
    const body = await req.json();

    const nameKn = String(body.name_kn || '').trim();
    const nameEn = String(body.name_en || '').trim();
    const descKn = String(body.description_kn || '').trim();
    const descEn = String(body.description_en || '').trim();

    if (!nameKn || !nameEn || !descKn || !descEn) {
      return NextResponse.json(
        { success: false, message: 'Hobli name and description (EN & KN) are required.' },
        { status: 400 }
      );
    }

    const [result]: any = await pool.query(
      `INSERT INTO aland_hoblis
       (name_kn, name_en, tagline_kn, tagline_en, description_kn, description_en, villages_count, key_highlights_kn, key_highlights_en, image_url, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nameKn,
        nameEn,
        String(body.tagline_kn || '').trim(),
        String(body.tagline_en || '').trim(),
        descKn,
        descEn,
        Math.max(0, parseInt(String(body.villages_count || 0), 10) || 0),
        String(body.key_highlights_kn || '').trim(),
        String(body.key_highlights_en || '').trim(),
        String(body.image_url || '/images/townhall-aland.jpg').trim(),
        parseInt(String(body.sort_order || 0), 10) || 0,
        body.is_active === 0 || body.is_active === false ? 0 : 1,
      ]
    );

    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_CREATE_ALAND_HOBLI',
      headers: req.headers,
      metadata: { hobliId: result.insertId, nameEn },
    });

    return NextResponse.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Create Hobli error:', error);
    return NextResponse.json({ success: false, message: 'Failed to create Hobli.' }, { status: 500 });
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
      return NextResponse.json({ success: false, message: 'Hobli ID is required.' }, { status: 400 });
    }

    await pool.query(
      `UPDATE aland_hoblis
       SET name_kn = ?, name_en = ?, tagline_kn = ?, tagline_en = ?,
           description_kn = ?, description_en = ?, villages_count = ?,
           key_highlights_kn = ?, key_highlights_en = ?, image_url = ?,
           sort_order = ?, is_active = ?
       WHERE id = ?`,
      [
        String(body.name_kn || '').trim(),
        String(body.name_en || '').trim(),
        String(body.tagline_kn || '').trim(),
        String(body.tagline_en || '').trim(),
        String(body.description_kn || '').trim(),
        String(body.description_en || '').trim(),
        Math.max(0, parseInt(String(body.villages_count || 0), 10) || 0),
        String(body.key_highlights_kn || '').trim(),
        String(body.key_highlights_en || '').trim(),
        String(body.image_url || '/images/townhall-aland.jpg').trim(),
        parseInt(String(body.sort_order || 0), 10) || 0,
        body.is_active === 0 || body.is_active === false ? 0 : 1,
        id,
      ]
    );

    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_UPDATE_ALAND_HOBLI',
      headers: req.headers,
      metadata: { hobliId: id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Update Hobli error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update Hobli.' }, { status: 500 });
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
      return NextResponse.json({ success: false, message: 'Hobli ID is required.' }, { status: 400 });
    }

    await pool.query('DELETE FROM aland_hoblis WHERE id = ?', [id]);
    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_DELETE_ALAND_HOBLI',
      headers: req.headers,
      metadata: { hobliId: id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete Hobli error:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete Hobli.' }, { status: 500 });
  }
}
