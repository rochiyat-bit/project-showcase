import { NextRequest, NextResponse } from 'next/server';
import { Category } from '@/src/lib/db/models';
import { handleError } from '@/src/lib/utils/errorHandler';

// GET /api/categories - List all categories
export async function GET(request: NextRequest) {
  try {
    const categories = await Category.findAll({
      order: [['name', 'ASC']],
      attributes: ['id', 'name', 'slug', 'description', 'icon', 'color', 'projectCount'],
    });

    return NextResponse.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    return handleError(error);
  }
}
