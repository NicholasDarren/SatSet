import { NextRequest, NextResponse } from 'next/server';

// Mock data
const mockOrders = [
  {
    id: '1',
    customerId: '1',
    merchantId: '1',
    merchantName: 'Warung Nusantara',
    hustlerId: null,
    items: [
      { menuItemId: '1', name: 'Nasi Goreng', quantity: 2, price: 25000 },
      { menuItemId: '3', name: 'Es Teh Manis', quantity: 2, price: 8000 },
    ],
    totalAmount: 66000,
    status: 'ready',
    deliveryAddress: 'Jl. Merdeka No. 100, Jakarta',
    pickupAddress: 'Jl. Sudirman No. 123, Jakarta',
    distance: 2.5,
    estimatedEarning: 15000,
  },
  {
    id: '3',
    customerId: '1',
    merchantId: '2',
    merchantName: 'Sushi Master',
    hustlerId: null,
    items: [
      { menuItemId: '4', name: 'Salmon Sushi', quantity: 1, price: 45000 },
    ],
    totalAmount: 45000,
    status: 'ready',
    deliveryAddress: 'Jl. Sudirman No. 200, Jakarta',
    pickupAddress: 'Jl. Thamrin No. 456, Jakarta',
    distance: 3.1,
    estimatedEarning: 18000,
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

// GET /api/hustlers/available - List available orders for hustler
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
        { success: false, message: 'Only hustlers can access this' },
        { status: 403 }
      );
    }

    const availableOrders = mockOrders.filter(o => o.hustlerId === null && o.status === 'ready');

    return NextResponse.json(
      {
        success: true,
        data: {
          orders: availableOrders,
          total: availableOrders.length,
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
