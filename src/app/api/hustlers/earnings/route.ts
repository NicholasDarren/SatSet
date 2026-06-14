import { NextRequest, NextResponse } from 'next/server';

// Mock earnings data
interface MockEarnings {
  [key: string]: {
    hustlerId: string;
    summary: { today: number; week: number; month: number; total: number };
    transactions: { id: string; orderId: string; amount: number; type: string; createdAt: string }[];
    stats: { totalDeliveries: number; averageRating: number; completionRate: number };
  };
}

const mockEarnings: MockEarnings = {
  '3': {
    hustlerId: '3',
    summary: {
      today: 150000,
      week: 750000,
      month: 3000000,
      total: 15000000,
    },
    transactions: [
      {
        id: 'txn_1',
        orderId: '101',
        amount: 25000,
        type: 'delivery',
        createdAt: '2024-01-15T14:00:00Z',
      },
      {
        id: 'txn_2',
        orderId: '102',
        amount: 18000,
        type: 'delivery',
        createdAt: '2024-01-15T12:00:00Z',
      },
      {
        id: 'txn_3',
        orderId: '103',
        amount: 32000,
        type: 'delivery',
        createdAt: '2024-01-15T10:00:00Z',
      },
    ],
    stats: {
      totalDeliveries: 450,
      averageRating: 4.8,
      completionRate: 98.5,
    },
  },
};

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

// GET /api/hustlers/earnings - Get hustler earnings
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
        { success: false, message: 'Only hustlers can view earnings' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || 'today'; // today, week, month, all

    const earnings = mockEarnings[auth.userId];
    if (!earnings) {
      return NextResponse.json(
        { success: false, message: 'Earnings data not found' },
        { status: 404 }
      );
    }

    // Filter transactions by period
    const now = new Date();
    let filteredTransactions = earnings.transactions;

    if (period === 'today') {
      const today = now.toISOString().split('T')[0];
      filteredTransactions = earnings.transactions.filter(
        t => t.createdAt.split('T')[0] === today
      );
    } else if (period === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      filteredTransactions = earnings.transactions.filter(
        t => new Date(t.createdAt) >= weekAgo
      );
    } else if (period === 'month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      filteredTransactions = earnings.transactions.filter(
        t => new Date(t.createdAt) >= monthAgo
      );
    }

    const totalAmount = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);

    return NextResponse.json(
      {
        success: true,
        data: {
          summary: earnings.summary,
          transactions: filteredTransactions,
          stats: earnings.stats,
          periodTotal: totalAmount,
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
