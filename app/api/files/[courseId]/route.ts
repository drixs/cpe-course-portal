import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(
  req: NextRequest,
  { params }: { params: { courseId: string } }
) {
  try {
    const courseId = params.courseId;

    if (!courseId) {
      return NextResponse.json(
        { success: false, error: 'Course ID is required' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('files')
      .select('*')
      .eq('courseId', courseId)
      .order('uploadedAt', { ascending: false });

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(
        { success: false, error: 'Failed to fetch files' },
        { status: 500 }
      );
    }

    // Format response
    const files = data.map((file) => ({
      id: file.id,
      fileName: file.fileName,
      fileType: file.fileType,
      size: formatFileSize(file.fileSize),
      uploadedDate: new Date(file.uploadedAt).toISOString().split('T')[0],
      downloadUrl: file.downloadUrl,
      description: file.description,
      uploadedBy: file.uploadedBy,
    }));

    return NextResponse.json(
      {
        success: true,
        files,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}
