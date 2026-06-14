import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { validateToken } from '@/lib/auth-helpers';

// Helper to map merchant/order type to frontend category
const mapType = (type: string | null): string => {
  if (!type) return 'Custom';
  const lower = type.toLowerCase();
  if (lower.includes('makan') || lower.includes('food')) return 'Food';
  if (lower.includes('minum') || lower.includes('beverage') || lower.includes('kopi')) return 'Beverages';
  if (lower.includes('barang') || lower.includes('item') || lower.includes('package')) return 'Package';
  if (lower.includes('print')) return 'Print';
  return 'Custom';
};

// Helper to get category gradient color
const getGradientColor = (mappedType: string): string => {
  switch (mappedType) {
    case 'Food':
      return 'from-orange-500 to-orange-600';
    case 'Beverages':
      return 'from-blue-500 to-blue-600';
    case 'Package':
      return 'from-green-500 to-green-600';
    case 'Print':
      return 'from-purple-500 to-purple-600';
    default:
      return 'from-pink-500 to-pink-600';
  }
};

// Helper to format relative time
function formatRelativeTime(dateInput: Date | string): string {
  const date = new Date(dateInput);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
  
  if (diffMins < 1) return 'Baru saja';
  if (diffMins < 60) return `${diffMins} mnt lalu`;
  if (diffHrs < 24) return `${diffHrs} jam lalu`;
  
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}

// GET /api/chat - Get list of active chat rooms
export async function GET(request: NextRequest) {
  try {
    const auth = validateToken(request);
    if (!auth) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const mode = request.nextUrl.searchParams.get('mode') || 'customer';

    if (mode === 'hustler') {
      // Find Hustler record associated with this user
      const hustler = await prisma.hustler.findUnique({
        where: { userId: auth.userId },
      });

      if (!hustler) {
        return NextResponse.json({ success: true, data: [] });
      }

      // Find all orders where this hustler is delivering
      const orders = await prisma.order.findMany({
        where: { hustlerId: hustler.id },
        include: {
          customer: {
            select: {
              name: true,
              avatar: true,
            },
          },
          merchant: {
            select: {
              type: true,
            },
          },
          chats: {
            orderBy: { createdAt: 'desc' },
            take: 1,
          },
        },
        orderBy: { updatedAt: 'desc' },
      });

      const chatRooms = orders.map((order) => {
        const hasChats = order.chats.length > 0;
        const lastChat = hasChats ? order.chats[0] : null;
        const partnerName = order.customer?.name || 'Customer';
        const orderCategory = mapType(order.merchant?.type || null);
        
        return {
          orderId: order.id,
          orderNumber: order.orderNumber,
          name: partnerName,
          type: orderCategory,
          lastMessage: lastChat ? lastChat.message : 'Belum ada pesan',
          time: lastChat ? formatRelativeTime(lastChat.createdAt) : formatRelativeTime(order.updatedAt),
          unread: 0,
          avatar: partnerName.charAt(0).toUpperCase(),
          color: getGradientColor(orderCategory),
        };
      });

      return NextResponse.json({ success: true, data: chatRooms });
    } else {
      // Customer Mode
      // Find all orders placed by this customer that have an assigned driver (hustler)
      const orders = await prisma.order.findMany({
        where: {
          customerId: auth.userId,
          hustlerId: { not: null },
        },
        include: {
          hustler: {
            include: {
              user: {
                select: {
                  name: true,
                  avatar: true,
                },
              },
            },
          },
          merchant: {
            select: {
              type: true,
            },
          },
          chats: {
            orderBy: { createdAt: 'desc' },
            take: 1,
          },
        },
        orderBy: { updatedAt: 'desc' },
      });

      const chatRooms = orders.map((order) => {
        const hasChats = order.chats.length > 0;
        const lastChat = hasChats ? order.chats[0] : null;
        const partnerName = order.hustler?.user?.name || 'Hustler';
        const orderCategory = mapType(order.merchant?.type || null);

        return {
          orderId: order.id,
          orderNumber: order.orderNumber,
          name: partnerName,
          type: orderCategory,
          lastMessage: lastChat ? lastChat.message : 'Belum ada pesan',
          time: lastChat ? formatRelativeTime(lastChat.createdAt) : formatRelativeTime(order.updatedAt),
          unread: 0,
          avatar: partnerName.charAt(0).toUpperCase(),
          color: getGradientColor(orderCategory),
        };
      });

      return NextResponse.json({ success: true, data: chatRooms });
    }
  } catch (error) {
    console.error('Error fetching chat list:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
