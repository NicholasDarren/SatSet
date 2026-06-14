import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Validation schema
const updateMenuItemSchema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().optional(),
  price: z.number().positive().optional(),
  category: z.string().optional(),
  image: z.string().url().optional(),
  isAvailable: z.boolean().optional(),
});

// Mock data
const mockMenuItems = [
  {
    id: '1',
    merchantId: '1',
    name: 'Nasi Goreng',
    description: 'Classic Indonesian fried rice',
    price: 25000,
    category: 'main',
    image: 'https://example.com/nasigoreng.jpg',
    isAvailable: true,
  },
  {
    id: '2',
    merchantId: '1',
    name: 'Sate Ayam',
    description: 'Chicken satay with peanut sauce',
    price: 30000,
    category: 'main',
    image: 'https://example.com/sate.jpg',
    isAvailable: true,
  },
];

const mockMerchants = [
  { id: '1', ownerId: '2' },
  { id: '2', ownerId: '2' },
  { id: '3', ownerId: '2' },
  { id: '4', ownerId: '2' },
  { id: '5', ownerId: '2' },
  { id: '6', ownerId: '2' },
  { id: '7', ownerId: '2' },
  { id: '8', ownerId: '2' },
  { id: '9', ownerId: '2' },
  { id: '10', ownerId: '2' },
  { id: '11', ownerId: '2' },
  { id: '12', ownerId: '2' },
  { id: '13', ownerId: '2' },
  { id: '14', ownerId: '2' },
  { id: '15', ownerId: '2' },
];

function validateToken(request: NextRequest): { userId: string; role: string } | null {
  const authHeader = request.headers.get('authorization');
  const token = authHeader?.replace('Bearer ', '');
  if (token === 'token_abc123' || token === 'token_def456' || token === 'token_ghi789') {
    if (token === 'token_def456') return { userId: '2', role: 'merchant' };
    if (token === 'token_ghi789') return { userId: '3', role: 'driver' };
    return { userId: '1', role: 'customer' };
  }
  return null;
}

// PUT /api/merchants/[id]/menu/[itemId] - Update menu item (merchant only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; itemId: string }> }
) {
  try {
    const auth = validateToken(request);
    if (!auth) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    if (auth.role !== 'merchant') {
      return NextResponse.json(
        { success: false, message: 'Only merchants can update menu items' },
        { status: 403 }
      );
    }

    const { id, itemId } = await params;
    const merchant = mockMerchants.find(m => m.id === id);

    if (!merchant) {
      return NextResponse.json(
        { success: false, message: 'Merchant not found' },
        { status: 404 }
      );
    }

    if (merchant.ownerId !== auth.userId) {
      return NextResponse.json(
        { success: false, message: 'You can only update items in your own store' },
        { status: 403 }
      );
    }

    const itemIndex = mockMenuItems.findIndex(item => item.id === itemId && item.merchantId === id);

    if (itemIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'Menu item not found' },
        { status: 404 }
      );
    }

    const body = await request.json();
    const validated = updateMenuItemSchema.parse(body);

    mockMenuItems[itemIndex] = {
      ...mockMenuItems[itemIndex],
      ...validated,
    };

    return NextResponse.json(
      {
        success: true,
        message: 'Menu item updated successfully',
        data: mockMenuItems[itemIndex],
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: 'Validation error', errors: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE /api/merchants/[id]/menu/[itemId] - Delete menu item (merchant only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; itemId: string }> }
) {
  try {
    const auth = validateToken(request);
    if (!auth) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    if (auth.role !== 'merchant') {
      return NextResponse.json(
        { success: false, message: 'Only merchants can delete menu items' },
        { status: 403 }
      );
    }

    const { id, itemId } = await params;
    const merchant = mockMerchants.find(m => m.id === id);

    if (!merchant) {
      return NextResponse.json(
        { success: false, message: 'Merchant not found' },
        { status: 404 }
      );
    }

    if (merchant.ownerId !== auth.userId) {
      return NextResponse.json(
        { success: false, message: 'You can only delete items from your own store' },
        { status: 403 }
      );
    }

    const itemIndex = mockMenuItems.findIndex(item => item.id === itemId && item.merchantId === id);

    if (itemIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'Menu item not found' },
        { status: 404 }
      );
    }

    mockMenuItems.splice(itemIndex, 1);

    return NextResponse.json(
      {
        success: true,
        message: 'Menu item deleted successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
