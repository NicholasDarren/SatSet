import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Validation schemas
const createPaymentSchema = z.object({
  orderId: z.string(),
  method: z.enum(['ewallet', 'bank_transfer', 'credit_card', 'cod']),
  amount: z.number().positive(),
});

const paymentCallbackSchema = z.object({
  paymentId: z.string(),
  status: z.enum(['success', 'failed', 'pending']),
  transactionId: z.string().optional(),
  message: z.string().optional(),
});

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

// POST /api/payments/create - Create payment
export async function POST(request: NextRequest) {
  try {
    const auth = validateToken(request);
    if (!auth) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validated = createPaymentSchema.parse(body);

    // Check if payment already exists for this order
    const existingPayment = mockPayments.find(p => p.orderId === validated.orderId);
    if (existingPayment && existingPayment.status === 'completed') {
      return NextResponse.json(
        { success: false, message: 'Payment already completed for this order' },
        { status: 400 }
      );
    }

    const newPayment = {
      id: `pay_${mockPayments.length + 1}`,
      orderId: validated.orderId,
      amount: validated.amount,
      method: validated.method,
      status: 'pending',
      transactionId: `txn_${Math.random().toString(36).substring(2, 15)}`,
      createdAt: new Date().toISOString(),
      completedAt: null,
    };

    mockPayments.push(newPayment);

    return NextResponse.json(
      {
        success: true,
        message: 'Payment created successfully',
        data: {
          paymentId: newPayment.id,
          transactionId: newPayment.transactionId,
          amount: newPayment.amount,
          method: newPayment.method,
          status: newPayment.status,
          paymentUrl: `https://payment.satset.com/pay/${newPayment.id}`, // Mock URL
        },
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
