import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// GET /api/orders/[id] - Get order detail from database
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const order = await prisma.order.findUnique({
      where: { id },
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
    });

    if (!order) {
      return NextResponse.json(
        { success: false, message: 'Order not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: order,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching order details:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/orders/[id] - Update order status and/or hustlerId in database
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, hustlerId } = body;

    // At least one of status or hustlerId must be provided
    if (!status && !hustlerId) {
      return NextResponse.json(
        { success: false, message: 'status or hustlerId is required' },
        { status: 400 }
      );
    }

    // Build update data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updateData: any = {};
    if (status) {
      updateData.status = status.toUpperCase();
    }
    if (hustlerId) {
      // hustlerId param is User.id — resolve to Hustler.id
      const hustlerRecord = await prisma.hustler.findUnique({
        where: { userId: hustlerId },
      });
      if (hustlerRecord) {
        updateData.hustlerId = hustlerRecord.id;
      } else {
        return NextResponse.json(
          { success: false, message: 'Hustler record not found for given userId' },
          { status: 404 }
        );
      }
    }

    // Try to find if order exists by id
    let existingOrder = await prisma.order.findUnique({ where: { id } });

    if (!existingOrder) {
      // Fallback: try finding by orderNumber
      existingOrder = await prisma.order.findUnique({ where: { orderNumber: id } });
      if (existingOrder) {
        const updatedOrder = await prisma.order.update({
          where: { orderNumber: id },
          data: updateData,
          include: {
            merchant: true,
            customer: true,
            hustler: {
              include: { user: true },
            },
            items: {
              include: { menuItem: true },
            },
          },
        });
        return NextResponse.json({ success: true, data: updatedOrder });
      }
      return NextResponse.json(
        { success: false, message: 'Order not found in database' },
        { status: 404 }
      );
    }

    const updatedOrder = await prisma.order.update({
      where: { id },
      data: updateData,
      include: {
        merchant: true,
        customer: true,
        hustler: {
          include: { user: true },
        },
        items: {
          include: { menuItem: true },
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Order updated successfully',
        data: updatedOrder,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating order:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
