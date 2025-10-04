import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { documents } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(
  request: NextRequest,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;

    // Validate ID parameter
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({
        error: "Valid ID is required",
        code: "INVALID_ID"
      }, { status: 400 });
    }

    const documentId = parseInt(id);

    // Get document by ID
    const document = await db.select()
      .from(documents)
      .where(eq(documents.id, documentId))
      .limit(1);

    if (document.length === 0) {
      return NextResponse.json({
        error: 'Document not found',
        code: 'DOCUMENT_NOT_FOUND'
      }, { status: 404 });
    }

    return NextResponse.json(document[0], { status: 200 });

  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({
      error: 'Internal server error: ' + error
    }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;

    // Validate ID parameter
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({
        error: "Valid ID is required",
        code: "INVALID_ID"
      }, { status: 400 });
    }

    const documentId = parseInt(id);

    // Check if document exists before deleting
    const existingDocument = await db.select()
      .from(documents)
      .where(eq(documents.id, documentId))
      .limit(1);

    if (existingDocument.length === 0) {
      return NextResponse.json({
        error: 'Document not found',
        code: 'DOCUMENT_NOT_FOUND'
      }, { status: 404 });
    }

    // Delete document with returning
    const deleted = await db.delete(documents)
      .where(eq(documents.id, documentId))
      .returning();

    return NextResponse.json({
      message: 'Document deleted successfully',
      document: deleted[0]
    }, { status: 200 });

  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({
      error: 'Internal server error: ' + error
    }, { status: 500 });
  }
}