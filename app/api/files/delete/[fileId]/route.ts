import { NextRequest, NextResponse } from 'next/server';
import { ref, deleteObject } from 'firebase/storage';
import { storage } from '@/lib/firebase';
import { supabase } from '@/lib/supabase';

export async function DELETE(
  req: NextRequest,
  { params }: { params: { fileId: string } }
) {
  try {
    const fileId = params.fileId;
    const { password } = await req.json();

    // Validate password
    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { success: false, error: 'Invalid password' },
        { status: 401 }
      );
    }

    if (!fileId) {
      return NextResponse.json(
        { success: false, error: 'File ID is required' },
        { status: 400 }
      );
    }

    // Get file metadata from database
    const { data, error: fetchError } = await supabase
      .from('files')
      .select('*')
      .eq('id', fileId)
      .single();

    if (fetchError || !data) {
      return NextResponse.json(
        { success: false, error: 'File not found' },
        { status: 404 }
      );
    }

    // Delete from Firebase Storage
    try {
      const fileRef = ref(storage, data.firebase_storage_path);
      await deleteObject(fileRef);
    } catch (storageError) {
      console.error('Firebase deletion error:', storageError);
      // Continue even if Firebase delete fails - we'll still delete the DB record
    }

    // Delete from Supabase
    const { error: deleteError } = await supabase
      .from('files')
      .delete()
      .eq('id', fileId);

    if (deleteError) {
      return NextResponse.json(
        { success: false, error: 'Failed to delete file record' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'File deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
