import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// GET /api/orders - List orders from database
// Supports: ?userId=, ?hustlerId=, ?status=
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const hustlerId = searchParams.get('hustlerId');
    const status = searchParams.get('status');

    // Build the where clause
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};

    // At least one of userId, hustlerId, or status=PENDING is required
    if (!userId && !hustlerId && status !== 'PENDING') {
      return NextResponse.json(
        { success: false, message: 'userId or hustlerId is required' },
        { status: 400 }
      );
    }

    if (userId) {
      where.customerId = userId;
    }

    if (hustlerId) {
      // When filtering by hustlerId we need to resolve the Hustler record's id
      // The hustlerId param is the User.id, but Order.hustlerId references Hustler.id
      const hustlerRecord = await prisma.hustler.findUnique({
        where: { userId: hustlerId },
      });
      if (hustlerRecord) {
        where.hustlerId = hustlerRecord.id;
      } else {
        // No hustler record — return empty
        return NextResponse.json(
          { success: true, data: { orders: [], total: 0 } },
          { status: 200 }
        );
      }
    }

    // Apply status filter
    if (status === 'ACTIVE') {
      where.status = { notIn: ['DELIVERED', 'CANCELLED'] };
    } else if (status === 'PENDING') {
      where.status = 'PENDING';
      where.hustlerId = null;
    } else if (status) {
      where.status = status;
    }

    const orders = await prisma.order.findMany({
      where,
      include: {
        merchant: true,
        customer: true,
        hustler: {
          include: {
            user: true,
          },
        },
        items: {
          include: {
            menuItem: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          orders,
          total: orders.length,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/orders - Create new order in database
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      customerId,
      merchantId,
      items,
      subtotal,
      deliveryFee,
      total,
      deliveryZone,
      deliveryPlace,
      paymentMethod,
      notes,
    } = body;

    if (!customerId) {
      return NextResponse.json(
        { success: false, message: 'customerId is required' },
        { status: 400 }
      );
    }

    // Generate unique order number in the format ORD-YYYYMMDD-XXX
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const dateStr = `${year}${month}${day}`;

    const totalCount = await prisma.order.count();
    const orderNum = String(totalCount + 1).padStart(3, '0');
    const orderNumber = `ORD-${dateStr}-${orderNum}`;

    // Create the order inside a prisma transaction
    const newOrder = await prisma.$transaction(async (tx) => {
      const createdOrder = await tx.order.create({
        data: {
          orderNumber,
          customerId,
          merchantId: merchantId || '1', // fallback to merchant 1 if not provided
          status: 'PENDING',
          subtotal: parseFloat(subtotal) || 0,
          deliveryFee: parseFloat(deliveryFee) || 0,
          total: parseFloat(total) || 0,
          paymentMethod,
          paymentStatus: 'PENDING',
          deliveryAddress: `Zona ${deliveryZone}${deliveryPlace ? ` — ${deliveryPlace}` : ''}`,
          notes: notes || null,
        },
      });

      // Create order items
      if (items && items.length > 0) {
        // Find a fallback menuItem if none is matched
        let defaultMenuItemId = 'menu-1';
        if (merchantId) {
          const firstMenu = await tx.menuItem.findFirst({
            where: { merchantId },
          });
          if (firstMenu) {
            defaultMenuItemId = firstMenu.id;
          }
        }

        await tx.orderItem.createMany({
          data: items.map((item: { menuItemId?: string; quantity?: number; price?: number; notes?: string }) => ({
            orderId: createdOrder.id,
            menuItemId: item.menuItemId || defaultMenuItemId,
            quantity: parseInt(String(item.quantity)) || 1,
            price: parseFloat(String(item.price)) || 0,
            notes: item.notes || null,
          })),
        });
      }

      return createdOrder;
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Order created successfully',
        data: newOrder,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
