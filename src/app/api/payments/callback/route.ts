import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Validation schema
const paymentCallbackSchema = z.object({
  paymentId: z.string(),
  status: z.enum(['success', 'failed', 'pending']),
  transactionId: z.string().optional(),
  message: z.string().optional(),
  signature: z.string().optional(), // For verifying payment gateway
});

// Mock data - in real app this would be in database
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

// POST /api/payments/callback - Payment gateway callback
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = paymentCallbackSchema.parse(body);

    const paymentIndex = mockPayments.findIndex(p => p.id === validated.paymentId);

    if (paymentIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'Payment not found' },
        { status: 404 }
      );
    }

    const payment = mockPayments[paymentIndex];

    // In real app, verify signature here
    // const isValidSignature = verifySignature(body, signature);

    // Update payment status based on callback
    if (validated.status === 'success') {
      mockPayments[paymentIndex] = {
        ...payment,
        status: 'completed',
        transactionId: validated.transactionId || payment.transactionId,
        completedAt: new Date().toISOString(),
      };

      // In real app: Update order status, send notification, etc.
      console.log(`[PAYMENT] Payment ${validated.paymentId} completed for order ${payment.orderId}`);

      return NextResponse.json(
        {
          success: true,
          message: 'Payment confirmed',
          data: mockPayments[paymentIndex],
        },
        { status: 200 }
      );
    } else if (validated.status === 'failed') {
      mockPayments[paymentIndex] = {
        ...payment,
        status: 'failed',
        transactionId: validated.transactionId || payment.transactionId,
      };

      // In real app: Handle failed payment, notify user, etc.
      console.log(`[PAYMENT] Payment ${validated.paymentId} failed: ${validated.message}`);

      return NextResponse.json(
        {
          success: true,
          message: 'Payment failure recorded',
          data: mockPayments[paymentIndex],
        },
        { status: 200 }
      );
    }

    // If pending, just acknowledge
    return NextResponse.json(
      {
        success: true,
        message: 'Callback received',
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: 'Invalid callback data', errors: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
