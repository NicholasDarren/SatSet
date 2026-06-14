import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Validation schemas
const createMenuItemSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  price: z.number().positive(),
  category: z.string(),
  image: z.string().url().optional(),
  isAvailable: z.boolean().default(true),
});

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
    createdAt: '2024-01-01T00:00:00Z',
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
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    merchantId: '1',
    name: 'Es Teh Manis',
    description: 'Sweet iced tea',
    price: 8000,
    category: 'beverage',
    image: 'https://example.com/esteh.jpg',
    isAvailable: true,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '4',
    merchantId: '2',
    name: 'Salmon Sushi',
    description: 'Fresh salmon nigiri',
    price: 45000,
    category: 'sushi',
    image: 'https://example.com/salmon.jpg',
    isAvailable: true,
    createdAt: '2024-01-02T00:00:00Z',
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

// GET /api/merchants/[id]/menu - List menu items
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    const merchant = mockMerchants.find(m => m.id === id);
    if (!merchant) {
      return NextResponse.json(
        { success: false, message: 'Merchant not found' },
        { status: 404 }
      );
    }

    let menuItems = mockMenuItems.filter(item => item.merchantId === id);

    if (category) {
      menuItems = menuItems.filter(
        item => item.category.toLowerCase() === category.toLowerCase()
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          items: menuItems,
          total: menuItems.length,
        },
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

// POST /api/merchants/[id]/menu - Add menu item (merchant only)
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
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
        { success: false, message: 'Only merchants can add menu items' },
        { status: 403 }
      );
    }

    const { id } = await params;
    const merchant = mockMerchants.find(m => m.id === id);

    if (!merchant) {
      return NextResponse.json(
        { success: false, message: 'Merchant not found' },
        { status: 404 }
      );
    }

    if (merchant.ownerId !== auth.userId) {
      return NextResponse.json(
        { success: false, message: 'You can only add items to your own store' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validated = createMenuItemSchema.parse(body);

    const newItem = {
      id: String(mockMenuItems.length + 1),
      merchantId: id,
      ...validated,
      description: validated.description || '',
      image: validated.image || '',
      createdAt: new Date().toISOString(),
    };

    mockMenuItems.push(newItem);

    return NextResponse.json(
      {
        success: true,
        message: 'Menu item added successfully',
        data: newItem,
      },
      { status: 201 }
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
