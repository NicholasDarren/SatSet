import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Validation schema
const updateLocationSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

// Mock data
const mockHustlers = [
  {
    id: '3',
    name: 'Test Hustler',
    email: 'hustler@satset.com',
    phone: '081234567893',
    vehicleType: 'motorcycle',
    licensePlate: 'B 1234 ABC',
    status: 'online',
    currentLocation: { latitude: -6.2088, longitude: 106.8456 },
    earnings: {
      today: 150000,
      week: 750000,
      month: 3000000,
    },
  },
];

const mockOrders = [
  {
    id: '1',
    customerId: '1',
    merchantId: '1',
    hustlerId: null,
    items: [{ menuItemId: '1', name: 'Nasi Goreng', quantity: 2, price: 25000 }],
    totalAmount: 66000,
    status: 'ready',
    deliveryAddress: 'Jl. Merdeka No. 100, Jakarta',
    pickupAddress: 'Jl. Sudirman No. 123, Jakarta',
  },
  {
    id: '2',
    customerId: '1',
    merchantId: '2',
    hustlerId: '3',
    items: [{ menuItemId: '4', name: 'Salmon Sushi', quantity: 1, price: 45000 }],
    totalAmount: 45000,
    status: 'picked_up',
    deliveryAddress: 'Jl. Merdeka No. 100, Jakarta',
    pickupAddress: 'Jl. Thamrin No. 456, Jakarta',
  },
];

function validateToken(request: NextRequest): { userId: string; role: string } | null {
  const authHeader = request.headers.get('authorization');
  const token = authHeader?.replace('Bearer ', '');
  if (token === 'token_abc123' || token === 'token_def456' || token === 'token_ghi789') {
    if (token === 'token_def456') return { userId: '2', role: 'merchant' };
    if (token === 'token_ghi789') return { userId: '3', role: 'hustler' };
    return { userId: '1', role: 'customer' };
  }
  return null;
}

// GET /api/hustlers - Get hustler profile
export async function GET(request: NextRequest) {
  try {
    const auth = validateToken(request);
    if (!auth) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    if (auth.role !== 'hustler') {
      return NextResponse.json(
        { success: false, message: 'Access denied' },
        { status: 403 }
      );
    }

    const hustler = mockHustlers.find(d => d.id === auth.userId);

    if (!hustler) {
      return NextResponse.json(
        { success: false, message: 'Hustler not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: hustler,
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
