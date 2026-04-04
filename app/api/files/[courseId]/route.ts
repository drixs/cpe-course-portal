import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(
  _req: NextRequest,
  { params }: { params: { courseId: string } }
) {
  try {
    const courseId = params.courseId;
    console.log('GET /api/files - courseId:', courseId)

    if (!courseId) {
      return NextResponse.json(
        { success: false, error: 'Course ID is required' },
        { status: 400 }
      );
    }

    console.log('Querying files where course_id =', courseId)
    const { data, error } = await supabase
      .from('files')
      .select('*')
      .eq('course_id', courseId)
      .order('uploaded_at', { ascending: false });

    console.log('Query result:', { dataLength: data?.length, error, courseId })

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
      fileName: file.file_name,
      fileType: file.file_type,
      size: file.file_size,
      uploadedDate: new Date(file.uploaded_at).toISOString().split('T')[0],
      downloadUrl: file.download_url,
      description: file.description,
      uploadedBy: file.uploaded_by,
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
