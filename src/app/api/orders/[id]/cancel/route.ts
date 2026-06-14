import { NextRequest, NextResponse } from 'next/server';

// Mock data
const mockOrders = [
  {
    id: '1',
    customerId: '1',
    merchantId: '1',
    driverId: null,
    status: 'pending',
    totalAmount: 66000,
  },
  {
    id: '2',
    customerId: '1',
    merchantId: '2',
    driverId: '3',
    status: 'preparing',
    totalAmount: 45000,
  },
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

// POST /api/orders/[id]/cancel - Cancel order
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

    const { id } = await params;
    const orderIndex = mockOrders.findIndex(o => o.id === id);

    if (orderIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'Order not found' },
        { status: 404 }
      );
    }

    const order = mockOrders[orderIndex];

    // Only customer who owns the order can cancel
    if (auth.role === 'customer' && order.customerId !== auth.userId) {
      return NextResponse.json(
        { success: false, message: 'Access denied' },
        { status: 403 }
      );
    }

    // Can only cancel if order is pending or confirmed
    if (order.status !== 'pending' && order.status !== 'confirmed') {
      return NextResponse.json(
        { success: false, message: 'Order cannot be cancelled at this stage' },
        { status: 400 }
      );
    }

    mockOrders[orderIndex] = {
      ...order,
      status: 'cancelled',
    };

    return NextResponse.json(
      {
        success: true,
        message: 'Order cancelled successfully',
        data: mockOrders[orderIndex],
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
