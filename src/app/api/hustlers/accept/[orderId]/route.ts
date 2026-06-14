import { NextRequest, NextResponse } from 'next/server';

// Mock data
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

// POST /api/hustlers/accept/[orderId] - Hustler accepts order
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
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
        { success: false, message: 'Only hustlers can accept orders' },
        { status: 403 }
      );
    }

    const { orderId } = await params;
    const orderIndex = mockOrders.findIndex(o => o.id === orderId);

    if (orderIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'Order not found' },
        { status: 404 }
      );
    }

    const order = mockOrders[orderIndex];

    if (order.hustlerId !== null) {
      return NextResponse.json(
        { success: false, message: 'Order already accepted by another hustler' },
        { status: 400 }
      );
    }

    if (order.status !== 'ready') {
      return NextResponse.json(
        { success: false, message: 'Order is not available for pickup' },
        { status: 400 }
      );
    }

    mockOrders[orderIndex] = {
      ...order,
      hustlerId: auth.userId,
      status: 'picked_up',
    };

    return NextResponse.json(
      {
        success: true,
        message: 'Order accepted successfully',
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
