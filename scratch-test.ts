import { prisma } from './src/lib/db';

async function test() {
  try {
    const user = await prisma.user.findUnique({
      where: { email: 'alvin@student.ciputra.ac.id' }
    });
    console.log("DATABASE TEST SUCCESS: Found user:", user);
  } catch (error) {
    console.error("DATABASE TEST FAILED:", error);
  } finally {
    await prisma.$disconnect();
  }
}

test();
