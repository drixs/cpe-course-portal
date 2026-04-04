import { NextRequest, NextResponse } from 'next/server';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase';
import { supabase } from '@/lib/supabase';
import { v4 as uuidv4 } from 'uuid';

const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'image/jpeg',
  'image/png',
  'application/zip',
];

const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500MB

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const password = formData.get('password') as string;
    const courseId = formData.get('courseId') as string;
    const file = formData.get('file') as File;
    const customFileName = formData.get('customFileName') as string | null;
    const description = formData.get('description') as string | null;

    // Validate password
    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { success: false, error: 'Invalid password', code: 'INVALID_PASSWORD' },
        { status: 401 }
      );
    }

    // Validate required fields
    if (!courseId || !file) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields', code: 'MISSING_FIELDS' },
        { status: 400 }
      );
    }

    // Validate file type
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      return NextResponse.json(
        {
          success: false,
          error: 'File type not supported. Allowed: PDF, DOCX, PPTX, JPG, PNG, ZIP',
          code: 'INVALID_FILE_TYPE',
        },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, error: 'File size exceeds 500MB limit', code: 'FILE_TOO_LARGE' },
        { status: 413 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate UUID and create filename
    const fileUUID = uuidv4();
    const fileName = customFileName || file.name;
    const storageFileName = `${fileUUID}-${fileName}`;
    const storagePath = `courses/${courseId}/${storageFileName}`;

    // Upload to Firebase Storage
    const storageRef = ref(storage, storagePath);
    await uploadBytes(storageRef, buffer, {
      contentType: file.type,
    });

    // Get download URL
    const downloadUrl = await getDownloadURL(storageRef);

    // Get file extension for fileType
    const fileExtension = file.name.split('.').pop()?.toLowerCase() || 'unknown';

    // Save metadata to Supabase
    console.log('Attempting to insert into files table:', {
      courseId,
      fileName,
      fileType: fileExtension,
      fileSize: file.size,
    });

    const { data, error } = await supabase.from('files').insert([
      {
        course_id: courseId,
        file_name: fileName,
        file_type: fileExtension,
        file_size: file.size,
        description: description || null,
        firebase_storage_path: storagePath,
        download_url: downloadUrl,
        uploaded_by: 'admin',
      },
    ]).select();

    console.log('Supabase response:', { data, error });

    if (error) {
      console.error('Supabase insert error details:', {
        message: error.message,
        code: error.code,
        details: error.details,
      });
      return NextResponse.json(
        {
          success: false,
          error: `Failed to save file metadata: ${error.message}`,
          code: 'DB_ERROR',
        },
        { status: 500 }
      );
    }

    if (!data || data.length === 0) {
      console.error('Insert returned no data');
      return NextResponse.json(
        {
          success: false,
          error: 'File was uploaded but metadata was not saved',
          code: 'NO_DATA_RETURNED',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        fileId: fileUUID,
        fileName,
        downloadUrl,
        uploadedAt: new Date().toISOString(),
        message: 'File uploaded successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { success: false, error: 'Upload failed. Please try again.', code: 'UPLOAD_FAILED' },
      { status: 500 }
    );
  }
}
