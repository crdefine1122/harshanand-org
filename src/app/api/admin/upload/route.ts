import { NextRequest, NextResponse } from 'next/server';
import { mkdir, readdir, writeFile } from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { authenticateAdmin, logUserActivity } from '@/lib/auth';

const ALLOWED_EXTENSIONS: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * GET /api/admin/upload
 * Admin-restricted: Lists uploaded Aland media assets + curated /public/images files for visual selection.
 */
export async function GET(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, message: 'Forbidden: Admin access required.' }, { status: 403 });
    }

    const uploadsDir = path.join(process.cwd(), 'uploads', 'aland');
    const publicImagesDir = path.join(process.cwd(), 'public', 'images');

    const uploaded: { name: string; url: string; source: 'uploaded' }[] = [];
    try {
      const files = await readdir(uploadsDir);
      for (const f of files.sort().reverse()) {
        if (/\.(png|jpe?g|webp|gif)$/i.test(f)) {
          uploaded.push({
            name: f,
            url: `/api/uploads/aland/${encodeURIComponent(f)}`,
            source: 'uploaded',
          });
        }
      }
    } catch {
      // Directory may not exist yet before first upload
    }

    const library: { name: string; url: string; source: 'library' }[] = [];
    try {
      const files = await readdir(publicImagesDir);
      for (const f of files.sort()) {
        if (/\.(png|jpe?g|webp|gif)$/i.test(f)) {
          library.push({
            name: f,
            url: `/images/${f}`,
            source: 'library',
          });
        }
      }
    } catch {
      // Ignore if public/images unavailable
    }

    return NextResponse.json({
      success: true,
      images: [...uploaded, ...library],
    });
  } catch (error) {
    console.error('Admin media list error:', error);
    return NextResponse.json({ success: false, message: 'Failed to list images.' }, { status: 500 });
  }
}

/**
 * POST /api/admin/upload
 * Admin-restricted: Uploads an image file for Aland CMS sections and returns its public serving URL.
 */
export async function POST(req: NextRequest) {
  try {
    const admin = await authenticateAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, message: 'Forbidden: Admin access required.' }, { status: 403 });
    }

    const formData = await req.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json({ success: false, message: 'No image file provided.' }, { status: 400 });
    }

    const ext = ALLOWED_EXTENSIONS[file.type.toLowerCase()];
    if (!ext) {
      return NextResponse.json(
        { success: false, message: 'Unsupported image format. Use JPG, PNG, WEBP, or GIF.' },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { success: false, message: 'Image size must be between 1 byte and 5 MB.' },
        { status: 400 }
      );
    }

    const baseName = file.name
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'aland-image';

    const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
    const filename = `${baseName}-${uniqueSuffix}${ext}`;

    const uploadsDir = path.join(process.cwd(), 'uploads', 'aland');
    await mkdir(uploadsDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(uploadsDir, filename), buffer);

    const url = `/api/uploads/aland/${filename}`;

    await logUserActivity({
      userId: admin.userId,
      mobile: admin.mobile,
      action: 'ADMIN_UPLOAD_IMAGE',
      headers: req.headers,
      metadata: { filename, url, sizeBytes: file.size },
    });

    return NextResponse.json({
      success: true,
      url,
      filename,
    });
  } catch (error) {
    console.error('Admin image upload error:', error);
    return NextResponse.json({ success: false, message: 'Failed to upload image.' }, { status: 500 });
  }
}
