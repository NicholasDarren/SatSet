import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// GET /api/wishlist?userId=...
// Retrieve all wishlisted merchants for a user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'UserId is required' },
        { status: 400 }
      );
    }

    const wishlistItems = await prisma.wishlist.findMany({
      where: { userId },
      include: {
        merchant: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    const merchants = wishlistItems.map((item: any) => item.merchant);

    return NextResponse.json({
      success: true,
      data: {
        merchants,
      },
    });
  } catch (error) {
    console.error('Error fetching wishlist:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/wishlist
// Toggle wishlist status for a merchant
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, merchantId } = body;

    if (!userId || !merchantId) {
      return NextResponse.json(
        { success: false, message: 'userId and merchantId are required' },
        { status: 400 }
      );
    }

    // Check if it already exists
    const existing = await prisma.wishlist.findUnique({
      where: {
        userId_merchantId: {
          userId,
          merchantId,
        },
      },
    });

    if (existing) {
      // Delete it
      await prisma.wishlist.delete({
        where: {
          userId_merchantId: {
            userId,
            merchantId,
          },
        },
      });

      return NextResponse.json({
        success: true,
        action: 'removed',
        message: 'Merchant removed from wishlist',
      });
    } else {
      // Create it
      await prisma.wishlist.create({
        data: {
          userId,
          merchantId,
        },
      });

      return NextResponse.json({
        success: true,
        action: 'added',
        message: 'Merchant added to wishlist',
      });
    }
  } catch (error) {
    console.error('Error toggling wishlist:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
