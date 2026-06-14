import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Fetch merchant from database
    const merchant = await prisma.merchant.findUnique({
      where: { id },
      include: {
        menuItems: true,
      },
    });

    if (!merchant) {
      return NextResponse.json(
        { success: false, message: 'Merchant tidak ditemukan' },
        { status: 404 }
      );
    }

    // Group menu items by category
    const categoriesMap: { [key: string]: any[] } = {};

    merchant.menuItems.forEach((item) => {
      const categoryName = item.category || 'Lainnya';
      if (!categoriesMap[categoryName]) {
        categoriesMap[categoryName] = [];
      }
      categoriesMap[categoryName].push({
        id: item.id,
        name: item.name,
        description: item.description || '',
        price: item.price,
        category: categoryName,
        image: item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
        isAvailable: item.isAvailable,
      });
    });

    const menuCategories = Object.keys(categoriesMap).map((cat) => ({
      category: cat,
      items: categoriesMap[cat],
    }));

    // Construct mock reviews
    const mockReviews = [
      { id: "1", userName: "Budi S.", rating: 5, comment: "Enak banget! Pelayanan juga cepat.", date: "2 hari lalu" },
      { id: "2", userName: "Siti R.", rating: 4, comment: "Rasanya mantap, tapi pengiriman agak lama.", date: "1 minggu lalu" },
      { id: "3", userName: "Ahmad D.", rating: 5, comment: "Suka banget sama menunya!", date: "2 minggu lalu" },
    ];

    // Format the response
    const formattedData = {
      id: merchant.id,
      name: merchant.name,
      type: merchant.type,
      rating: merchant.rating,
      deliveryFee: merchant.deliveryFee,
      minOrder: merchant.minOrder,
      address: merchant.address,
      deliveryTime: "25-35 menit", // Standard delivery time estimate
      image: merchant.image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
      isOpen: merchant.isOpen,
      description: merchant.description || '',
      menuCategories,
      reviews: mockReviews,
    };

    return NextResponse.json({
      success: true,
      data: formattedData,
    });
  } catch (error) {
    console.error('Error fetching merchant details:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
