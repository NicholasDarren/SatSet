import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Validation schema
const createMerchantSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  category: z.string(),
  address: z.string(),
  phone: z.string().min(10).optional(),
  openingHours: z.object({
    open: z.string(),
    close: z.string(),
  }).optional(),
});

// Mock data
const mockMerchants = [
  { id: '1', name: 'Warung Nusantara', description: 'Warung Nusantara menyajikan makanan khas Indonesia dengan resep turun-temurun.', category: 'Food', rating: 4.8, location: 'UC Tower', address: 'UC Tower, Lantai Dasar (Zona A)', phone: '021-7654321', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-01T00:00:00Z' },
  { id: '2', name: 'Kopi Kita', description: 'Kopi Kita menghadirkan racikan kopi terbaik dari biji pilihan Nusantara.', category: 'Beverages', rating: 4.6, location: 'Main Building', address: 'Main Building, Lantai 1 (Zona A)', phone: '021-7654322', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-02T00:00:00Z' },
  { id: '3', name: 'Toko Serba Ada', description: 'Menyediakan segala kebutuhan harian Anda mulai dari bahan pokok.', category: 'Items', rating: 4.5, location: 'UC Walk', address: 'UC Walk, Blok B-12 (Zona B)', phone: '021-7654323', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-03T00:00:00Z' },
  { id: '4', name: 'Print Quick', description: 'Jasa cetak cepat dokumen dokumen tugas kuliah, banner, poster.', category: 'Print', rating: 4.7, location: 'Denver Food Court', address: 'Denver Food Court, Kios 3 (Zona B)', phone: '021-7654324', openingHours: { open: '08:00', close: '22:00' }, isOpen: false, createdAt: '2024-01-04T00:00:00Z' },
  { id: '5', name: 'Bakso Mantap', description: 'Bakso sapi asli super lembut dengan kuah kaldu sapi kental.', category: 'Food', rating: 4.9, location: 'Kozko', address: 'Kozko, Ruko No. 5 (Zona C)', phone: '021-7654325', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-05T00:00:00Z' },
  { id: '6', name: 'Teh Manis', description: 'Es teh manis segar berkualitas premium dengan berbagai rasa inovatif.', category: 'Beverages', rating: 4.4, location: 'Hokky', address: 'Hokky, Lantai 1 (Zona C)', phone: '021-7654326', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-06T00:00:00Z' },
  { id: '7', name: 'Nasi Goreng Mas Jo', description: 'Nasi goreng dengan bumbu racikan khas Mas Jo yang kaya rasa.', category: 'Food', rating: 4.3, location: 'UC Tower', address: 'UC Tower, Food Court Lt. 2 (Zona A)', phone: '021-7654327', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-07T00:00:00Z' },
  { id: '8', name: 'Jus Segar', description: 'Jus buah murni 100% dari buah-buahan segar pilihan.', category: 'Beverages', rating: 4.2, location: 'UC Walk', address: 'UC Walk, Lt. Dasar (Zona B)', phone: '021-7654328', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-08T00:00:00Z' },
  { id: '9', name: 'Geprek Bensu', description: 'Kuliner ayam geprek pedas khas Indonesia dengan berbagai tingkat kepedasan.', category: 'Food', rating: 4.7, location: 'Denver Food Court', address: 'Denver Food Court, Kios 1 (Zona B)', phone: '021-7654329', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-09T00:00:00Z' },
  { id: '10', name: 'Chatime', description: 'Minuman boba dan teh susu populer asal Taiwan dengan aneka pilihan rasa.', category: 'Beverages', rating: 4.6, location: 'UC Tower', address: 'UC Tower, Lantai 1 (Zona A)', phone: '021-7654330', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-10T00:00:00Z' },
  { id: '11', name: 'Starbucks', description: 'Menyajikan kopi espresso berkualitas tinggi, minuman frappe, serta kudapan lezat.', category: 'Beverages', rating: 4.8, location: 'Hokky', address: 'Hokky, Lt. Dasar (Zona C)', phone: '021-7654331', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-11T00:00:00Z' },
  { id: '12', name: 'Indomaret Point', description: 'Menyediakan aneka minuman kopi segar, roti hangat, serta kebutuhan belanja harian.', category: 'Items', rating: 4.5, location: 'Main Building', address: 'Main Building, Lobby (Zona A)', phone: '021-7654332', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-12T00:00:00Z' },
  { id: '13', name: 'Fotokopi Murah', description: 'Jasa fotokopi cepat, jilid dokumen, cetak makalah, dan kebutuhan ATK terlengkap.', category: 'Print', rating: 4.4, location: 'UC Walk', address: 'UC Walk, Ruko B-20 (Zona B)', phone: '021-7654333', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-13T00:00:00Z' },
  { id: '14', name: 'Sate Ayam Madura', description: 'Sate ayam khas Madura dengan siraman bumbu kacang gurih.', category: 'Food', rating: 4.6, location: 'Kozko', address: 'Kozko, Blok D No. 8 (Zona C)', phone: '021-7654334', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-14T00:00:00Z' },
  { id: '15', name: 'Ayam Keprabon', description: 'Spesialis ayam geprek dengan racikan bumbu khas Solo, sambal bawang melimpah.', category: 'Food', rating: 4.7, location: 'UC Tower', address: 'UC Tower, Lt. 2 (Zona A)', phone: '021-7654335', openingHours: { open: '08:00', close: '22:00' }, isOpen: true, createdAt: '2024-01-15T00:00:00Z' },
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

// GET /api/merchants - List merchants with filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const rating = searchParams.get('rating');
    const location = searchParams.get('location');

    let filteredMerchants = [...mockMerchants];

    if (category) {
      filteredMerchants = filteredMerchants.filter(
        m => m.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (rating) {
      filteredMerchants = filteredMerchants.filter(
        m => m.rating >= parseFloat(rating)
      );
    }

    if (location) {
      filteredMerchants = filteredMerchants.filter(
        m => m.location.toLowerCase() === location.toLowerCase()
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          merchants: filteredMerchants,
          total: filteredMerchants.length,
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

// POST /api/merchants - Create merchant (merchant only)
export async function POST(request: NextRequest) {
  try {
    const auth = validateToken(request);
    if (!auth) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    if (auth.role !== 'merchant') {
      return NextResponse.json(
        { success: false, message: 'Only merchants can create stores' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validated = createMerchantSchema.parse(body);

    const newMerchant = {
      id: String(mockMerchants.length + 1),
      ...validated,
      description: validated.description || '',
      phone: validated.phone || '',
      rating: 0,
      location: validated.address.split(',')[0] || 'Unknown',
      openingHours: validated.openingHours || { open: '08:00', close: '22:00' },
      isOpen: true,
      createdAt: new Date().toISOString(),
    };

    mockMerchants.push(newMerchant);

    return NextResponse.json(
      {
        success: true,
        message: 'Merchant created successfully',
        data: newMerchant,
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
