// ============================================================
// SATSET App - Seed Data
// Sample data untuk development
// ============================================================

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const UserRole = {
  CUSTOMER: 'CUSTOMER',
  MERCHANT: 'MERCHANT',
  HUSTLER: 'HUSTLER',
  hustler: 'HUSTLER',
} as const;

const MerchantType = {
  FOOD: 'FOOD',
  GOODS: 'GOODS',
  PRINT: 'PRINT',
} as const;

const OrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  PREPARING: 'PREPARING',
  PICKED_UP: 'PICKED_UP',
  ON_THE_WAY: 'ON_THE_WAY',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
} as const;

const PaymentStatus = {
  PENDING: 'PENDING',
  PAID: 'PAID',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED',
} as const;

const PaymentMethod = {
  CASH: 'CASH',
  E_WALLET: 'E_WALLET',
  BANK_TRANSFER: 'BANK_TRANSFER',
  QRIS: 'QRIS',
} as const;

const NotificationType = {
  ORDER_STATUS: 'ORDER_STATUS',
  PROMO: 'PROMO',
  SYSTEM: 'SYSTEM',
  CHAT: 'CHAT',
} as const;

const VehicleType = {
  MOTORCYCLE: 'MOTORCYCLE',
  CAR: 'CAR',
  BICYCLE: 'BICYCLE',
} as const;

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');
  const hashedPassword = bcrypt.hashSync('password123', 10);

  // ============================================================
  // CLEAN UP EXISTING DATA
  // ============================================================
  await prisma.orderItem.deleteMany();
  await prisma.chat.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.review.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.order.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.merchant.deleteMany();
  await prisma.hustler.deleteMany();
  await prisma.user.deleteMany();
  await prisma.promo.deleteMany();

  console.log('🧹 Existing data cleaned');

  // ============================================================
  // USERS
  // ============================================================
  const budi = await prisma.user.create({
    data: {
      email: 'budi@student.ciputra.ac.id',
      password: hashedPassword,
      name: 'Budi',
      phone: '081234567890',
      major: 'Teknik Informatika',
      role: UserRole.HUSTLER,
      address: 'Jl. Merdeka No. 123, Jakarta Selatan',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=budi',
    },
  });

  const alvin = await prisma.user.create({
    data: {
      email: 'alvin@student.ciputra.ac.id',
      password: hashedPassword,
      name: 'Alvin',
      phone: '081234567801',
      major: 'Teknik Informatika',
      role: UserRole.HUSTLER,
      address: 'Jl. CitraLand No. 10, Surabaya',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alvin',
    },
  });

  const greg = await prisma.user.create({
    data: {
      email: 'greg@student.ciputra.ac.id',
      password: hashedPassword,
      name: 'Greg',
      phone: '081234567802',
      major: 'Teknik Informatika',
      role: UserRole.HUSTLER,
      address: 'Jl. CitraLand No. 11, Surabaya',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=greg',
    },
  });

  const kai = await prisma.user.create({
    data: {
      email: 'kai@student.ciputra.ac.id',
      password: hashedPassword,
      name: 'Kai',
      phone: '081234567803',
      major: 'Teknik Informatika',
      role: UserRole.CUSTOMER,
      address: 'Jl. CitraLand No. 12, Surabaya',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kai',
    },
  });

  const meivan = await prisma.user.create({
    data: {
      email: 'meivan@student.ciputra.ac.id',
      password: hashedPassword,
      name: 'Meivan',
      phone: '081234567804',
      major: 'Teknik Informatika',
      role: UserRole.CUSTOMER,
      address: 'Jl. CitraLand No. 13, Surabaya',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=meivan',
    },
  });

  const customer = budi;


  const merchantUser1 = await prisma.user.create({
    data: {
      email: 'warung@merchant.com',
      password: hashedPassword,
      name: 'Warung Nusantara',
      phone: '081234567891',
      role: UserRole.MERCHANT,
      address: 'Jl. Asia Afrika No. 45, Jakarta Selatan',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=warung',
    },
  });

  const merchantUser2 = await prisma.user.create({
    data: {
      email: 'kopi@merchant.com',
      password: hashedPassword,
      name: 'Kopi Kita',
      phone: '081234567892',
      role: UserRole.MERCHANT,
      address: 'Jl. Senopati No. 88, Jakarta Selatan',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kopi',
    },
  });

  const merchantUser3 = await prisma.user.create({
    data: {
      email: 'serbaada@merchant.com',
      password: hashedPassword,
      name: 'Toko Serba Ada',
      phone: '081234567893',
      role: UserRole.MERCHANT,
      address: 'Jl. Kemang Raya No. 12, Jakarta Selatan',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=toko',
    },
  });

  const merchantUser4 = await prisma.user.create({
    data: {
      email: 'printquick@merchant.com',
      password: hashedPassword,
      name: 'Print Quick',
      phone: '081234567894',
      role: UserRole.MERCHANT,
      address: 'Jl. Margonda No. 10, Depok',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=printquick',
    },
  });

  const merchantUser5 = await prisma.user.create({
    data: {
      email: 'bakso@merchant.com',
      password: hashedPassword,
      name: 'Bakso Mantap',
      phone: '081234567895',
      role: UserRole.MERCHANT,
      address: 'Jl. Tebet Raya No. 54, Jakarta Selatan',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bakso',
    },
  });

  const merchantUser6 = await prisma.user.create({
    data: {
      email: 'tehmanis@merchant.com',
      password: hashedPassword,
      name: 'Teh Manis',
      phone: '081234567896',
      role: UserRole.MERCHANT,
      address: 'Jl. Fatmawati No. 3, Jakarta Selatan',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tehmanis',
    },
  });

  const merchantUser7 = await prisma.user.create({
    data: {
      email: 'nasigoreng@merchant.com',
      password: hashedPassword,
      name: 'Nasi Goreng Mas Jo',
      phone: '081234567897',
      role: UserRole.MERCHANT,
      address: 'Jl. Bendungan Hilir No. 45, Jakarta Pusat',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nasigoreng',
    },
  });

  const merchantUser8 = await prisma.user.create({
    data: {
      email: 'jussegar@merchant.com',
      password: hashedPassword,
      name: 'Jus Segar',
      phone: '081234567898',
      role: UserRole.MERCHANT,
      address: 'UC Walk, Lt. Dasar (Zona B)',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jus',
    },
  });

  const merchantUser9 = await prisma.user.create({
    data: {
      email: 'bensu@merchant.com',
      password: hashedPassword,
      name: 'Geprek Bensu',
      phone: '081234567909',
      role: UserRole.MERCHANT,
      address: 'Denver Food Court, Kios 1 (Zona B)',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bensu',
    },
  });

  const merchantUser10 = await prisma.user.create({
    data: {
      email: 'chatime@merchant.com',
      password: hashedPassword,
      name: 'Chatime',
      phone: '081234567910',
      role: UserRole.MERCHANT,
      address: 'UC Tower, Lantai 1 (Zona A)',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chatime',
    },
  });

  const merchantUser11 = await prisma.user.create({
    data: {
      email: 'starbucks@merchant.com',
      password: hashedPassword,
      name: 'Starbucks',
      phone: '081234567911',
      role: UserRole.MERCHANT,
      address: 'Hokky, Lt. Dasar (Zona C)',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=starbucks',
    },
  });

  const merchantUser12 = await prisma.user.create({
    data: {
      email: 'indomaret@merchant.com',
      password: hashedPassword,
      name: 'Indomaret Point',
      phone: '081234567912',
      role: UserRole.MERCHANT,
      address: 'Main Building, Lobby (Zona A)',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=indomaret',
    },
  });

  const merchantUser13 = await prisma.user.create({
    data: {
      email: 'fotokopi@merchant.com',
      password: hashedPassword,
      name: 'Fotokopi Murah',
      phone: '081234567913',
      role: UserRole.MERCHANT,
      address: 'UC Walk, Ruko B-20 (Zona B)',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=fotokopi',
    },
  });

  const merchantUser14 = await prisma.user.create({
    data: {
      email: 'sate@merchant.com',
      password: hashedPassword,
      name: 'Sate Ayam Madura',
      phone: '081234567914',
      role: UserRole.MERCHANT,
      address: 'Kozko, Blok D No. 8 (Zona C)',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sate',
    },
  });

  const merchantUser15 = await prisma.user.create({
    data: {
      email: 'keprabon@merchant.com',
      password: hashedPassword,
      name: 'Ayam Keprabon',
      phone: '081234567915',
      role: UserRole.MERCHANT,
      address: 'UC Tower, Lt. 2 (Zona A)',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=keprabon',
    },
  });

  const hustlerUser = await prisma.user.create({
    data: {
      email: 'hustler@student.ciputra.ac.id',
      password: hashedPassword,
      name: 'Andi Wijaya',
      phone: '081234567899',
      major: 'Sistem Informasi',
      role: UserRole.hustler,
      address: 'Jl. Gatot Subroto No. 90, Jakarta Selatan',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=andi',
    },
  });

  const hustlerUser2 = await prisma.user.create({
    data: {
      email: 'hustler2@student.ciputra.ac.id',
      password: hashedPassword,
      name: 'Dewi Lestari',
      phone: '081234567800',
      major: 'Teknik Elektro',
      role: UserRole.hustler,
      address: 'Jl. Thamrin No. 50, Jakarta Pusat',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dewi',
    },
  });

  console.log('✅ Users created');

  // ============================================================
  const foodMerchant = await prisma.merchant.create({
    data: {
      id: '1',
      userId: merchantUser1.id,
      name: 'Warung Nusantara',
      type: 'Makanan',
      description: 'Warung Nusantara menyajikan makanan khas Indonesia dengan resep turun-temurun. Dibuat dengan bahan-bahan segar dan penuh cinta.',
      address: 'UC Tower, Lantai Dasar (Zona A)',
      phone: '021-7654321',
      rating: 4.8,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
      deliveryFee: 5000,
      minOrder: 15000,
    },
  });

  const merchant2 = await prisma.merchant.create({
    data: {
      id: '2',
      userId: merchantUser2.id,
      name: 'Kopi Kita',
      type: 'Minuman',
      description: 'Kopi Kita menghadirkan racikan kopi terbaik dari biji pilihan Nusantara, diseduh dengan penuh dedikasi.',
      address: 'Main Building, Lantai 1 (Zona A)',
      phone: '021-7654322',
      rating: 4.6,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800',
      deliveryFee: 5000,
      minOrder: 10000,
    },
  });

  const merchant3 = await prisma.merchant.create({
    data: {
      id: '3',
      userId: merchantUser3.id,
      name: 'Toko Serba Ada',
      type: 'Barang',
      description: 'Menyediakan segala kebutuhan harian Anda mulai dari bahan pokok, perlengkapan mandi, hingga camilan lengkap.',
      address: 'UC Walk, Blok B-12 (Zona B)',
      phone: '021-7654323',
      rating: 4.5,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800',
      deliveryFee: 8000,
      minOrder: 25000,
    },
  });

  const printMerchant = await prisma.merchant.create({
    data: {
      id: '4',
      userId: merchantUser4.id,
      name: 'Print Quick',
      type: 'Print',
      description: 'Jasa cetak cepat dokumen dokumen tugas kuliah, banner, poster berkualitas premium dengan mesin cetak modern.',
      address: 'Denver Food Court, Kios 3 (Zona B)',
      phone: '021-7654324',
      rating: 4.7,
      isOpen: false,
      image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=800',
      deliveryFee: 8000,
      minOrder: 5000,
    },
  });

  const merchant5 = await prisma.merchant.create({
    data: {
      id: '5',
      userId: merchantUser5.id,
      name: 'Bakso Mantap',
      type: 'Makanan',
      description: 'Bakso sapi asli super lembut dengan kuah kaldu sapi kental yang gurih dan nikmat dinikmati selagi hangat.',
      address: 'Kozko, Ruko No. 5 (Zona C)',
      phone: '021-7654325',
      rating: 4.9,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
      deliveryFee: 12000,
      minOrder: 20000,
    },
  });

  const merchant6 = await prisma.merchant.create({
    data: {
      id: '6',
      userId: merchantUser6.id,
      name: 'Teh Manis',
      type: 'Minuman',
      description: 'Es teh manis segar berkualitas premium dengan berbagai rasa inovatif yang menyegarkan dahaga Anda.',
      address: 'Hokky, Lantai 1 (Zona C)',
      phone: '021-7654326',
      rating: 4.4,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800',
      deliveryFee: 12000,
      minOrder: 8000,
    },
  });

  const merchant7 = await prisma.merchant.create({
    data: {
      id: '7',
      userId: merchantUser7.id,
      name: 'Nasi Goreng Mas Jo',
      type: 'Makanan',
      description: 'Nasi goreng dengan bumbu racikan khas Mas Jo yang kaya rasa, dijamin bikin ketagihan.',
      address: 'UC Tower, Food Court Lt. 2 (Zona A)',
      phone: '021-7654327',
      rating: 4.3,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
      deliveryFee: 5000,
      minOrder: 12000,
    },
  });

  const merchant8 = await prisma.merchant.create({
    data: {
      id: '8',
      userId: merchantUser8.id,
      name: 'Jus Segar',
      type: 'Minuman',
      description: 'Jus buah murni 100% dari buah-buahan segar pilihan untuk menjaga kesehatan dan kesegaran tubuh Anda.',
      address: 'UC Walk, Lt. Dasar (Zona B)',
      phone: '021-7654328',
      rating: 4.2,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800',
      deliveryFee: 8000,
      minOrder: 10000,
    },
  });

  const merchant9 = await prisma.merchant.create({
    data: {
      id: '9',
      userId: merchantUser9.id,
      name: 'Geprek Bensu',
      type: 'Makanan',
      description: 'Kuliner ayam geprek pedas khas Indonesia dengan berbagai tingkat kepedasan dan topping yang lezat.',
      address: 'Denver Food Court, Kios 1 (Zona B)',
      phone: '021-7654329',
      rating: 4.7,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=800',
      deliveryFee: 8000,
      minOrder: 15000,
    },
  });

  const merchant10 = await prisma.merchant.create({
    data: {
      id: '10',
      userId: merchantUser10.id,
      name: 'Chatime',
      type: 'Minuman',
      description: 'Minuman boba dan teh susu populer asal Taiwan dengan aneka pilihan rasa dan topping segar.',
      address: 'UC Tower, Lantai 1 (Zona A)',
      phone: '021-7654330',
      rating: 4.6,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=800',
      deliveryFee: 5000,
      minOrder: 12000,
    },
  });

  const merchant11 = await prisma.merchant.create({
    data: {
      id: '11',
      userId: merchantUser11.id,
      name: 'Starbucks',
      type: 'Minuman',
      description: 'Menyajikan kopi espresso berkualitas tinggi, minuman frappe, serta kudapan lezat dengan standar internasional.',
      address: 'Hokky, Lt. Dasar (Zona C)',
      phone: '021-7654331',
      rating: 4.8,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800',
      deliveryFee: 12000,
      minOrder: 25000,
    },
  });

  const merchant12 = await prisma.merchant.create({
    data: {
      id: '12',
      userId: merchantUser12.id,
      name: 'Indomaret Point',
      type: 'Barang',
      description: 'Menyediakan aneka minuman kopi segar, roti hangat, serta kebutuhan belanja harian praktis Anda.',
      address: 'Main Building, Lobby (Zona A)',
      phone: '021-7654332',
      rating: 4.5,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800',
      deliveryFee: 5000,
      minOrder: 10000,
    },
  });

  const merchant13 = await prisma.merchant.create({
    data: {
      id: '13',
      userId: merchantUser13.id,
      name: 'Fotokopi Murah',
      type: 'Print',
      description: 'Jasa fotokopi cepat, jilid dokumen, cetak makalah, dan kebutuhan ATK terlengkap untuk menunjang tugas kuliah.',
      address: 'UC Walk, Ruko B-20 (Zona B)',
      phone: '021-7654333',
      rating: 4.4,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=800',
      deliveryFee: 8000,
      minOrder: 3000,
    },
  });

  const merchant14 = await prisma.merchant.create({
    data: {
      id: '14',
      userId: merchantUser14.id,
      name: 'Sate Ayam Madura',
      type: 'Makanan',
      description: 'Sate ayam khas Madura dengan siraman bumbu kacang gurih dan kecap manis legendaris.',
      address: 'Kozko, Blok D No. 8 (Zona C)',
      phone: '021-7654334',
      rating: 4.6,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800',
      deliveryFee: 12000,
      minOrder: 15000,
    },
  });

  const merchant15 = await prisma.merchant.create({
    data: {
      id: '15',
      userId: merchantUser15.id,
      name: 'Ayam Keprabon',
      type: 'Makanan',
      description: 'Spesialis ayam geprek dengan racikan bumbu khas Solo, sambal bawang melimpah, dan keju mozarella meleleh.',
      address: 'UC Tower, Lt. 2 (Zona A)',
      phone: '021-7654335',
      rating: 4.7,
      isOpen: true,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
      deliveryFee: 5000,
    },
  });

  console.log('✅ Merchants created');

  // ============================================================
  // MENU ITEMS - WARUNG NUSANTARA (Merchant 1)
  // ============================================================
  const foodItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'menu-1',
        merchantId: foodMerchant.id,
        name: 'Nasi Goreng Spesial',
        description: 'Nasi goreng dengan telur, ayam, dan sayuran',
        price: 25000,
        category: 'Makanan Utama',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'menu-2',
        merchantId: foodMerchant.id,
        name: 'Mie Goreng Jawa',
        description: 'Mie goreng dengan bumbu khas Jawa',
        price: 22000,
        category: 'Makanan Utama',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'menu-3',
        merchantId: foodMerchant.id,
        name: 'Ayam Geprek',
        description: 'Ayam crispy dengan sambal pedas',
        price: 20000,
        category: 'Makanan Utama',
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400',
        isAvailable: false,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'menu-4',
        merchantId: foodMerchant.id,
        name: 'Sate Ayam',
        description: 'Sate ayam dengan bumbu kacang',
        price: 28000,
        category: 'Makanan Utama',
        image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'menu-5',
        merchantId: foodMerchant.id,
        name: 'Es Teh Manis',
        description: 'Teh manis dingin segar',
        price: 5000,
        category: 'Minuman',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'menu-6',
        merchantId: foodMerchant.id,
        name: 'Es Jeruk',
        description: 'Jeruk peras dingin',
        price: 7000,
        category: 'Minuman',
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'menu-7',
        merchantId: foodMerchant.id,
        name: 'Kopi Hitam',
        description: 'Kopi hitam kental',
        price: 8000,
        category: 'Minuman',
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'menu-8',
        merchantId: foodMerchant.id,
        name: 'Cappuccino',
        description: 'Kopi susu dengan busa',
        price: 12000,
        category: 'Minuman',
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
        isAvailable: false,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'menu-9',
        merchantId: foodMerchant.id,
        name: 'Es Krim Vanila',
        description: 'Es krim vanila lembut',
        price: 10000,
        category: 'Dessert',
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'menu-10',
        merchantId: foodMerchant.id,
        name: 'Pudding Coklat',
        description: 'Pudding coklat lembut',
        price: 12000,
        category: 'Dessert',
        image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - PRINT QUICK (Merchant 4)
  // ============================================================
  const printItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'print-1',
        merchantId: printMerchant.id,
        name: 'Print Hitam Putih A4',
        description: 'Cetak dokumen hitam putih kertas A4',
        price: 200,
        category: 'Dokumen',
        image: 'https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'print-2',
        merchantId: printMerchant.id,
        name: 'Print Warna A4',
        description: 'Cetak dokumen warna kertas A4',
        price: 500,
        category: 'Dokumen',
        image: 'https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'print-3',
        merchantId: printMerchant.id,
        name: 'Print Foto 4R',
        description: 'Cetak foto ukuran 4R premium',
        price: 3000,
        category: 'Foto',
        image: 'https://images.unsplash.com/photo-1545611876-ff1d45960d68?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'print-4',
        merchantId: printMerchant.id,
        name: 'Jilid Soft Cover',
        description: 'Jilid dokumen soft cover',
        price: 5000,
        category: 'Jilid',
        image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'print-5',
        merchantId: printMerchant.id,
        name: 'Banner Customize',
        description: 'Banner custom size hingga 1x2 meter',
        price: 50000,
        category: 'Banner',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - KOPI KITA (Merchant 2)
  // ============================================================
  const kopiItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'kopi-1',
        merchantId: merchant2.id,
        name: 'Kopi Susu Gula Aren',
        description: 'Espresso blend khas Kopi Kita dengan susu segar dan sirup gula aren premium.',
        price: 18000,
        category: 'Kopi Utama',
        image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'kopi-2',
        merchantId: merchant2.id,
        name: 'Caramel Macchiato',
        description: 'Perpaduan seimbang espresso, susu steamed, sirup vanilla, dan sirup caramel lezat.',
        price: 22000,
        category: 'Kopi Utama',
        image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'kopi-3',
        merchantId: merchant2.id,
        name: 'Matcha Latte Ice',
        description: 'Matcha bubuk khas Jepang premium dengan susu segar dingin yang creamy.',
        price: 20000,
        category: 'Non-Kopi',
        image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - TOKO SERBA ADA (Merchant 3)
  // ============================================================
  const barangItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'barang-1',
        merchantId: merchant3.id,
        name: 'Beras Premium 5kg',
        description: 'Beras putih pulen berkualitas super, bersih, dan higienis untuk keluarga.',
        price: 75000,
        category: 'Bahan Pokok',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'barang-2',
        merchantId: merchant3.id,
        name: 'Minyak Goreng 2L',
        description: 'Minyak goreng kelapa sawit jernih kualitas terbaik untuk masakan sehat.',
        price: 35000,
        category: 'Bahan Pokok',
        image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - BAKSO MANTAP (Merchant 5)
  // ============================================================
  const baksoItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'bakso-1',
        merchantId: merchant5.id,
        name: 'Bakso Urat Double',
        description: 'Dua porsi bakso urat super besar dengan kuah kaldu sapi pekat gurih alami.',
        price: 25000,
        category: 'Bakso',
        image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'bakso-2',
        merchantId: merchant5.id,
        name: 'Bakso Mercon Pedas',
        description: 'Bakso jumbo dengan isi cabai rawit melimpah yang siap menguji nyali pedas Anda.',
        price: 28000,
        category: 'Bakso',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - TEH MANIS (Merchant 6)
  // ============================================================
  const tehItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'teh-1',
        merchantId: merchant6.id,
        name: 'Teh Manis Original Ice',
        description: 'Es teh manis segar dengan racikan daun teh melati pilihan yang wangi.',
        price: 4000,
        category: 'Teh Tradisional',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'teh-2',
        merchantId: merchant6.id,
        name: 'Milk Tea Boba',
        description: 'Es teh susu manis premium dengan boba kenyal rasa caramel manis.',
        price: 15000,
        category: 'Teh Varian',
        image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - NASI GORENG MAS JO (Merchant 7)
  // ============================================================
  const nasgorItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'nasgor-1',
        merchantId: merchant7.id,
        name: 'Nasi Goreng Gila',
        description: 'Nasi goreng dengan topping sosis, bakso, ayam suwir pedas gila yang melimpah.',
        price: 20000,
        category: 'Nasi Goreng',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'nasgor-2',
        merchantId: merchant7.id,
        name: 'Kwetiau Goreng Spesial',
        description: 'Kwetiau kenyal digoreng dengan kecap manis premium, telur orak-arik, dan sayuran.',
        price: 20000,
        category: 'Mie & Kwetiau',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - JUS SEGAR (Merchant 8)
  // ============================================================
  const jusItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'jus-1',
        merchantId: merchant8.id,
        name: 'Jus Alpukat Mentega',
        description: 'Jus dari buah alpukat mentega premium segar disajikan dengan susu cokelat melingkar.',
        price: 15000,
        category: 'Jus Tunggal',
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'jus-2',
        merchantId: merchant8.id,
        name: 'Jus Anti-Oxidant',
        description: 'Kombinasi jus buah apel manis dan wortel segar pilihan kaya vitamin.',
        price: 18000,
        category: 'Jus Kombinasi',
        image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - GEPREK BENSU (Merchant 9)
  // ============================================================
  const bensuItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'bensu-1',
        merchantId: merchant9.id,
        name: 'Paket Geprek Bensu',
        description: 'Nasi, Ayam Geprek crispy dengan pilihan level pedas 1-15.',
        price: 20000,
        category: 'Ayam Geprek',
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'bensu-2',
        merchantId: merchant9.id,
        name: 'Paket Geprek Bensu Blenger',
        description: 'Paket Geprek Bensu dengan lelehan keju mozzarella dan telur dadar orak-arik.',
        price: 28000,
        category: 'Ayam Geprek',
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - CHATIME (Merchant 10)
  // ============================================================
  const chatimeItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'chatime-1',
        merchantId: merchant10.id,
        name: 'Chatime Milk Tea (L)',
        description: 'Teh susu signature Chatime yang manis, creamy dan segar dengan topping pearl.',
        price: 25000,
        category: 'Milk Tea',
        image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'chatime-2',
        merchantId: merchant10.id,
        name: 'Mango Green Tea (L)',
        description: 'Jasmine green tea segar dengan sari buah mangga manis alami.',
        price: 22000,
        category: 'Fruit Tea',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - STARBUCKS (Merchant 11)
  // ============================================================
  const starbucksItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'starbucks-1',
        merchantId: merchant11.id,
        name: 'Caramel Macchiato (Tall)',
        description: 'Perpaduan susu sirup vanila dan espresso segar dengan saus karamel gurih di atasnya.',
        price: 52000,
        category: 'Espresso Beverages',
        image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'starbucks-2',
        merchantId: merchant11.id,
        name: 'Green Tea Frappuccino (Tall)',
        description: 'Minuman blender susu, matcha premium dan es batu khas Starbucks dengan whipped cream.',
        price: 55000,
        category: 'Frappuccino',
        image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - INDOMARET POINT (Merchant 12)
  // ============================================================
  const indomaretItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'indo-1',
        merchantId: merchant12.id,
        name: 'Roti Kasur Coklat',
        description: 'Roti kasur lembut isi pasta coklat manis yang melimpah.',
        price: 15000,
        category: 'Roti & Kue',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'indo-2',
        merchantId: merchant12.id,
        name: 'Yummy Choice Bento Chicken',
        description: 'Nasi bento dengan potongan chicken katsu krispi dan saus manis gurih.',
        price: 25000,
        category: 'Makanan Siap Saji',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - FOTOKOPI MURAH (Merchant 13)
  // ============================================================
  const fotokopiItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'foto-1',
        merchantId: merchant13.id,
        name: 'Print Dokumen A4 Hitam Putih (per lembar)',
        description: 'Layanan print dokumen standar tugas kuliah kertas A4 HVS 70/80gsm.',
        price: 250,
        category: 'Print Jasa',
        image: 'https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'foto-2',
        merchantId: merchant13.id,
        name: 'Jilid Mika Standard',
        description: 'Jilid tugas/makalah/laporan dengan cover plastik mika bening depan dan kertas bufalo belakang.',
        price: 4000,
        category: 'Jilid Jasa',
        image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - SATE AYAM MADURA (Merchant 14)
  // ============================================================
  const sateItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'sate-1',
        merchantId: merchant14.id,
        name: 'Porsi Sate Ayam (10 Tusuk) + Nasi',
        description: 'Sate daging ayam bakar empuk lengkap dengan bumbu kacang pekat khas Madura, bawang goreng, dan nasi.',
        price: 23000,
        category: 'Makanan Utama',
        image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'sate-2',
        merchantId: merchant14.id,
        name: 'Lontong Porsi',
        description: 'Lontong daun pisang lembut sebagai pelengkap sate.',
        price: 5000,
        category: 'Tambahan',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
        isAvailable: true,
      },
    }),
  ]);

  // ============================================================
  // MENU ITEMS - AYAM KEPRABON (Merchant 15)
  // ============================================================
  const keprabonItems = await Promise.all([
    prisma.menuItem.create({
      data: {
        id: 'keprabon-1',
        merchantId: merchant15.id,
        name: 'Paket Geprek Blenger',
        description: 'Nasi, ayam geprek disiram telur orak-arik dan dilapisi lelehan keju mozarella bakar.',
        price: 29000,
        category: 'Geprek Spesial',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
        isAvailable: true,
      },
    }),
    prisma.menuItem.create({
      data: {
        id: 'keprabon-2',
        merchantId: merchant15.id,
        name: 'Paket Geprek Madas',
        description: 'Nasi dan ayam geprek dengan bumbu Sambal Madas (Manis Pedas khas Keprabon).',
        price: 21000,
        category: 'Geprek Biasa',
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400',
        isAvailable: true,
      },
    }),
  ]);

  console.log('✅ Menu items created');

  // ============================================================
  // hustlerS
  // ============================================================
  const hustlerBudi = await prisma.hustler.create({
    data: {
      userId: budi.id,
      vehicleType: 'MOTORCYCLE',
      licensePlate: 'L 1234 AB',
      isOnline: false,
      currentLat: -7.2856,
      currentLng: 112.6312,
      rating: 4.9,
    },
  });

  const hustlerAlvin = await prisma.hustler.create({
    data: {
      userId: alvin.id,
      vehicleType: 'MOTORCYCLE',
      licensePlate: 'L 5678 CD',
      isOnline: false,
      currentLat: -7.2856,
      currentLng: 112.6312,
      rating: 4.8,
    },
  });

  const hustlerGreg = await prisma.hustler.create({
    data: {
      userId: greg.id,
      vehicleType: 'MOTORCYCLE',
      licensePlate: 'L 9012 EF',
      isOnline: false,
      currentLat: -7.2856,
      currentLng: 112.6312,
      rating: 4.7,
    },
  });

  const hustler1 = await prisma.hustler.create({
    data: {
      userId: hustlerUser.id,
      vehicleType: null,
      licensePlate: null,
      isOnline: true,
      currentLat: -6.2088,
      currentLng: 106.8456,
      rating: 4.8,
    },
  });

  const hustler2 = await prisma.hustler.create({
    data: {
      userId: hustlerUser2.id,
      vehicleType: null,
      licensePlate: null,
      isOnline: true,
      currentLat: -6.1751,
      currentLng: 106.8650,
      rating: 4.6,
    },
  });

  console.log('✅ hustlers created');

  // ============================================================
  // PROMOS
  // ============================================================
  await prisma.promo.create({
    data: {
      code: 'HEMAT10',
      description: 'Diskon 10% untuk pembelian minimal Rp 50.000',
      discountType: 'PERCENTAGE',
      discountValue: 10,
      minOrder: 50000,
      maxDiscount: 15000,
      startDate: new Date('2026-01-01'),
      endDate: new Date('2026-12-31'),
      isActive: true,
    },
  });

  await prisma.promo.create({
    data: {
      code: 'FREEDELIVERY',
      description: 'Gratis ongkir untuk area Jakarta Selatan',
      discountType: 'FIXED',
      discountValue: 5000,
      minOrder: 25000,
      maxDiscount: null,
      startDate: new Date('2026-04-01'),
      endDate: new Date('2026-04-30'),
      isActive: true,
    },
  });

  console.log('✅ Promos created');

  // ============================================================
  // ORDERS - VARIOUS STATUS (Alvin-only, ORD-20260431-001 and ORD-20260431-002)
  // ============================================================

  // Order 1: DELIVERED / COMPLETED (Kai → Alvin)
  const order1 = await prisma.order.create({
    data: {
      id: 'ORD-20260431-001',
      orderNumber: 'ORD-20260431-001',
      customerId: kai.id,
      merchantId: foodMerchant.id,
      hustlerId: hustlerAlvin.id,
      status: OrderStatus.DELIVERED,
      subtotal: 47000,
      deliveryFee: 5000,
      total: 52000,
      paymentMethod: PaymentMethod.CASH,
      paymentStatus: PaymentStatus.PAID,
      deliveryAddress: 'Zona A - UC Tower, Lt. 12',
      notes: 'Tolong sambalnya dipisah ya!',
      estimatedTime: new Date('2026-06-06T20:30:00Z'),
      createdAt: new Date('2026-06-06T19:30:00Z'),
    },
  });

  await prisma.orderItem.createMany({
    data: [
      { orderId: order1.id, menuItemId: 'menu-1', quantity: 1, price: 25000 },
      { orderId: order1.id, menuItemId: 'menu-2', quantity: 1, price: 22000 },
    ],
  });

  await prisma.payment.create({
    data: {
      orderId: order1.id,
      method: PaymentMethod.CASH,
      amount: 52000,
      status: PaymentStatus.PAID,
      transactionId: 'TXN-001-KAI',
    },
  });

  await prisma.review.create({
    data: {
      orderId: order1.id,
      userId: kai.id,
      rating: 5,
      comment: 'Cepat dan tepat, terima kasih Alvin!',
    },
  });

  // Order 2: DELIVERED / COMPLETED
  const order2 = await prisma.order.create({
    data: {
      id: 'ORD-20260431-002',
      orderNumber: 'ORD-20260431-002',
      customerId: greg.id,
      merchantId: merchant2.id,
      hustlerId: hustlerAlvin.id,
      status: OrderStatus.DELIVERED,
      subtotal: 36000,
      deliveryFee: 5000,
      total: 41000,
      paymentMethod: PaymentMethod.E_WALLET,
      paymentStatus: PaymentStatus.PAID,
      deliveryAddress: 'Zona C - Kozko Blok B6',
      notes: 'Kopinya agak manis ya kak.',
      estimatedTime: new Date('2026-06-06T18:30:00Z'),
      createdAt: new Date('2026-06-06T17:30:00Z'),
    },
  });

  await prisma.orderItem.createMany({
    data: [
      { orderId: order2.id, menuItemId: 'kopi-1', quantity: 2, price: 18000 },
    ],
  });

  await prisma.payment.create({
    data: {
      orderId: order2.id,
      method: PaymentMethod.E_WALLET,
      amount: 41000,
      status: PaymentStatus.PAID,
      transactionId: 'TXN-885-AREN',
    },
  });

  await prisma.review.create({
    data: {
      orderId: order2.id,
      userId: greg.id,
      rating: 5,
      comment: 'Kopi mantap, masih segar!',
    },
  });

  console.log('✅ Orders created');

  // ============================================================
  // CHATS
  // ============================================================
  await prisma.chat.createMany({
    data: [
      // Order 1 Chats (Alvin & Kai)
      {
        orderId: order1.id,
        senderId: alvin.id,
        message: 'Halo kak, saya sedang menuju ke Warung Nusantara untuk mengambil pesanan Anda.',
        createdAt: new Date('2026-06-06T19:35:00Z'),
      },
      {
        orderId: order1.id,
        senderId: kai.id,
        message: 'Oke mas, ditunggu ya.',
        createdAt: new Date('2026-06-06T19:37:00Z'),
      },
      {
        orderId: order1.id,
        senderId: alvin.id,
        message: 'Ini makanannya sudah saya ambil kak, sedang otw ke lokasi.',
        createdAt: new Date('2026-06-06T19:40:00Z'),
      },
      {
        orderId: order1.id,
        senderId: kai.id,
        message: 'Saya sudah di depan lobby ya mas, warna baju oranye',
        createdAt: new Date('2026-06-06T19:42:00Z'),
      },
      // Order 2 Chats (Alvin & Greg)
      {
        orderId: order2.id,
        senderId: alvin.id,
        message: 'Halo kak Greg, pesanan kopi sedang saya belikan ya.',
        createdAt: new Date('2026-06-06T17:35:00Z'),
      },
      {
        orderId: order2.id,
        senderId: greg.id,
        message: 'Sedang mengantre di Kopi Kita, mohon ditunggu sebentar ya mas',
        createdAt: new Date('2026-06-06T17:40:00Z'),
      },
    ],
  });

  console.log('✅ Chats created');

  // ============================================================
  // NOTIFICATIONS
  // ============================================================
  await prisma.notification.createMany({
    data: [
      {
        userId: kai.id,
        title: 'Pesanan Selesai',
        body: 'Pesanan ORD-20260431-001 telah sampai di tujuan',
        type: NotificationType.ORDER_STATUS,
        isRead: false,
      },
      {
        userId: greg.id,
        title: 'Pesanan Selesai',
        body: 'Pesanan ORD-20260431-002 telah sampai di tujuan',
        type: NotificationType.ORDER_STATUS,
        isRead: false,
      },
    ],
  });

  console.log('✅ Notifications created');

  // ============================================================
  // SUMMARY
  // ============================================================
  const userCount = await prisma.user.count();
  const merchantCount = await prisma.merchant.count();
  const menuItemCount = await prisma.menuItem.count();
  const hustlerCount = await prisma.hustler.count();
  const orderCount = await prisma.order.count();
  const promoCount = await prisma.promo.count();
  const chatCount = await prisma.chat.count();
  const notifCount = await prisma.notification.count();

  console.log('\n📊 Seed Summary:');
  console.log(`   Users: ${userCount}`);
  console.log(`   Merchants: ${merchantCount}`);
  console.log(`   Menu Items: ${menuItemCount}`);
  console.log(`   hustlers: ${hustlerCount}`);
  console.log(`   Orders: ${orderCount}`);
  console.log(`   Promos: ${promoCount}`);
  console.log(`   Chats: ${chatCount}`);
  console.log(`   Notifications: ${notifCount}`);
  console.log('\n✅ Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
