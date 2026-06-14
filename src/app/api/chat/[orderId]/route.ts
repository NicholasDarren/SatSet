import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { validateToken } from '@/lib/auth-helpers';

// Validation schemas
const sendMessageSchema = z.object({
  message: z.string().min(1).max(1000),
  type: z.enum(['text', 'image', 'location']).default('text'),
});

// GET /api/chat/[orderId] - Get chat history from DB
export async function GET(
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

    const { orderId } = await params;

    // Verify order exists in database and user has access
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        hustler: true,
      },
    });

    if (!order) {
      return NextResponse.json(
        { success: false, message: 'Order not found' },
        { status: 404 }
      );
    }

    // Check if user is part of this order
    const isCustomer = order.customerId === auth.userId;
    const isHustler = order.hustler?.userId === auth.userId;
    const isMerchant = order.merchantId === auth.userId;
    const hasAccess = isCustomer || isHustler || isMerchant || auth.role === 'admin';

    if (!hasAccess) {
      return NextResponse.json(
        { success: false, message: 'Access denied' },
        { status: 403 }
      );
    }

    // Get chats from DB
    const dbChats = await prisma.chat.findMany({
      where: { orderId },
      orderBy: { createdAt: 'asc' },
    });

    const messages = dbChats.map((c) => {
      let senderRole: 'customer' | 'merchant' | 'driver' = 'customer';
      if (order.hustler && c.senderId === order.hustler.userId) {
        senderRole = 'driver';
      } else if (c.senderId === order.merchantId) {
        senderRole = 'merchant';
      }
      return {
        id: c.id,
        orderId: c.orderId,
        senderId: c.senderId,
        senderRole,
        message: c.message,
        type: 'text',
        read: true,
        createdAt: c.createdAt.toISOString(),
      };
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          messages,
          total: messages.length,
          unreadCount: 0,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching chat history from DB:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/chat/[orderId] - Send message to DB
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

    const { orderId } = await params;

    // Verify order exists and user has access
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        hustler: true,
      },
    });

    if (!order) {
      return NextResponse.json(
        { success: false, message: 'Order not found' },
        { status: 404 }
      );
    }

    // Check if user is part of this order
    const isCustomer = order.customerId === auth.userId;
    const isHustler = order.hustler?.userId === auth.userId;
    const isMerchant = order.merchantId === auth.userId;
    const hasAccess = isCustomer || isHustler || isMerchant || auth.role === 'admin';

    if (!hasAccess) {
      return NextResponse.json(
        { success: false, message: 'Access denied' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validated = sendMessageSchema.parse(body);

    // Create the message in DB
    const newChat = await prisma.chat.create({
      data: {
        orderId,
        senderId: auth.userId,
        message: validated.message.trim(),
      },
    });

    let senderRole: 'customer' | 'merchant' | 'driver' = 'customer';
    if (order.hustler && newChat.senderId === order.hustler.userId) {
      senderRole = 'driver';
    } else if (newChat.senderId === order.merchantId) {
      senderRole = 'merchant';
    }

    const newMessage = {
      id: newChat.id,
      orderId,
      senderId: newChat.senderId,
      senderRole,
      message: newChat.message,
      type: validated.type,
      read: false,
      createdAt: newChat.createdAt.toISOString(),
    };

    console.log(`[CHAT DB] New message in order ${orderId}: ${validated.message}`);

    return NextResponse.json(
      {
        success: true,
        message: 'Message sent successfully',
        data: newMessage,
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
    console.error('Error sending chat message to DB:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
