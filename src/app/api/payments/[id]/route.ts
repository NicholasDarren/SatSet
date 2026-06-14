import { NextRequest, NextResponse } from 'next/server';

// Mock data
const mockPayments = [
  {
    id: 'pay_1',
    orderId: '1',
    amount: 66000,
    method: 'ewallet',
    status: 'completed',
    transactionId: 'txn_abc123',
    createdAt: '2024-01-15T10:00:00Z',
    completedAt: '2024-01-15T10:01:00Z',
  },
  {
    id: 'pay_2',
    orderId: '2',
    amount: 45000,
    method: 'bank_transfer',
    status: 'pending',
    transactionId: 'txn_def456',
    createdAt: '2024-01-14T12:00:00Z',
    completedAt: null,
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

// GET /api/payments/[id] - Get payment status
export async function GET(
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
    const payment = mockPayments.find(p => p.id === id);

    if (!payment) {
      return NextResponse.json(
        { success: false, message: 'Payment not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: payment,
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
