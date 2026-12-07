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

    const titleKn = String(body.title_kn || '').trim();
    const titleEn = String(body.title_en || '').trim();
    const imageUrl = String(body.image_url || '').trim();

    if (!titleKn || !titleEn || !imageUrl) {
      return NextResponse.json(
        { success: false, message: 'Title (EN & KN) and image URL are required.' },
        { status: 400 }
      );
    }

    const [result]: any = await pool.query(
      `INSERT INTO aland_gallery
       (title_kn, title_en, caption_kn, caption_en, category, image_url, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        titleKn,
        titleEn,
        String(body.caption_kn || '').trim(),
        String(body.caption_en || '').trim(),
        String(body.category || 'landmarks').trim(),
        imageUrl,
        parseInt(String(body.sort_order || 0), 10) || 0,
        body.is_active === 0 || body.is_active === false ? 0 : 1,
      ]
    );

    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_CREATE_ALAND_GALLERY',
      headers: req.headers,
      metadata: { galleryId: result.insertId, titleEn },
    });

    return NextResponse.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Create Gallery error:', error);
    return NextResponse.json({ success: false, message: 'Failed to create gallery item.' }, { status: 500 });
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
      return NextResponse.json({ success: false, message: 'Gallery ID is required.' }, { status: 400 });
    }

    await pool.query(
      `UPDATE aland_gallery
       SET title_kn = ?, title_en = ?, caption_kn = ?, caption_en = ?,
           category = ?, image_url = ?, sort_order = ?, is_active = ?
       WHERE id = ?`,
      [
        String(body.title_kn || '').trim(),
        String(body.title_en || '').trim(),
        String(body.caption_kn || '').trim(),
        String(body.caption_en || '').trim(),
        String(body.category || 'landmarks').trim(),
        String(body.image_url || '').trim(),
        parseInt(String(body.sort_order || 0), 10) || 0,
        body.is_active === 0 || body.is_active === false ? 0 : 1,
        id,
      ]
    );

    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_UPDATE_ALAND_GALLERY',
      headers: req.headers,
      metadata: { galleryId: id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Update Gallery error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update gallery item.' }, { status: 500 });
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
      return NextResponse.json({ success: false, message: 'Gallery ID is required.' }, { status: 400 });
    }

    await pool.query('DELETE FROM aland_gallery WHERE id = ?', [id]);
    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_DELETE_ALAND_GALLERY',
      headers: req.headers,
      metadata: { galleryId: id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete Gallery error:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete gallery item.' }, { status: 500 });
  }
}
