import { NextRequest, NextResponse } from 'next/server';
import { readFile, stat } from 'fs/promises';
import path from 'path';

const MIME_BY_EXT: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
};

/**
 * GET /api/uploads/[...path]
 * Streams runtime-uploaded CMS images safely from <cwd>/uploads/ with strict path containment.
 */
export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path: segments } = await context.params;
    if (!Array.isArray(segments) || segments.length === 0) {
      return NextResponse.json({ message: 'Not found' }, { status: 404 });
    }

    const uploadsRoot = path.resolve(process.cwd(), 'uploads');
    const resolvedPath = path.resolve(uploadsRoot, ...segments);

    if (!resolvedPath.startsWith(uploadsRoot + path.sep)) {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_BY_EXT[ext];
    if (!contentType) {
      return NextResponse.json({ message: 'Unsupported file type' }, { status: 400 });
    }

    const info = await stat(resolvedPath).catch(() => null);
    if (!info || !info.isFile()) {
      return NextResponse.json({ message: 'Image not found' }, { status: 404 });
    }

    const fileBuffer = await readFile(resolvedPath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('Upload serve error:', error);
    return NextResponse.json({ message: 'Failed to load image' }, { status: 500 });
  }
}
