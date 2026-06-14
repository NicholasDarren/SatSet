import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';

// Validation schemas
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  phone: z.string().min(10),
  major: z.string().min(2),
  role: z.enum(['customer', 'merchant', 'hustler']).default('customer'),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

const resetPasswordSchema = z.object({
  token: z.string(),
  password: z.string().min(6),
});

import { mockUsers, generateToken, validateToken } from '@/lib/auth-helpers';

const resetTokens = new Map<string, { email: string; expiresAt: Date }>();

// POST /api/auth/register
export async function POST(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const pathParts = url.pathname.split('/');
    const action = pathParts[pathParts.length - 1];

    const body = await request.json();

    switch (action) {
      case 'register': {
        const validated = registerSchema.parse(body);

        // Check if user exists in mockUsers
        const existingMockUser = mockUsers.find(u => u.email === validated.email);
        if (existingMockUser) {
          return NextResponse.json(
            { success: false, message: 'Email already registered' },
            { status: 400 }
          );
        }

        // Try to check database
        try {
          const existingDbUser = await prisma.user.findUnique({
            where: { email: validated.email }
          });
          if (existingDbUser) {
            return NextResponse.json(
              { success: false, message: 'Email already registered' },
              { status: 400 }
            );
          }
        } catch (e) {}

        // Hash password
        const hashedPassword = bcrypt.hashSync(validated.password, 10);

        // Try to save to Prisma database
        let newUserId = String(mockUsers.length + 1);
        try {
          const dbUser = await prisma.user.create({
            data: {
              email: validated.email,
              password: hashedPassword,
              name: validated.name,
              phone: validated.phone,
              major: validated.major,
              role: validated.role.toUpperCase(),
            }
          });
          newUserId = dbUser.id;
        } catch (dbError) {
          console.error("Database registration error, fallback to mock only:", dbError);
        }

        // Save to mockUsers in memory
        const newUser = {
          id: newUserId,
          ...validated,
          password: validated.password, // Keep plain in mock for simple login fallback
          token: generateToken(),
        };
        mockUsers.push(newUser);

        return NextResponse.json(
          {
            success: true,
            message: 'User registered successfully',
            data: {
              user: { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role, phone: newUser.phone, major: newUser.major },
              token: newUser.token,
            },
          },
          { status: 201 }
        );
      }

      case 'login': {
        const validated = loginSchema.parse(body);

        // 1. Try to find the user in the Prisma Database first
        let user = null;
        
        try {
          const dbUser = await prisma.user.findUnique({
            where: { email: validated.email }
          });
          
          if (dbUser) {
            // Verify password using bcryptjs
            const passwordMatch = bcrypt.compareSync(validated.password, dbUser.password);
            if (passwordMatch) {
              user = {
                id: dbUser.id,
                email: dbUser.email,
                name: dbUser.name,
                role: dbUser.role.toLowerCase(),
                phone: dbUser.phone || '',
                major: dbUser.major || '',
                token: generateToken(),
              };
            }
          }
        } catch (dbError) {
          console.error("Database auth error:", dbError);
        }

        // 2. Fallback to mockUsers if not found/matched in database
        if (!user) {
          const mockUser = mockUsers.find(
            u => u.email === validated.email && u.password === validated.password
          );
          
          if (mockUser) {
            user = {
              ...mockUser,
              token: generateToken(),
            };
          }
        }

        if (!user) {
          return NextResponse.json(
            { success: false, message: 'Invalid email or password' },
            { status: 401 }
          );
        }

        // Sync with mockUsers so they can be validated on subsequent requests
        const existingMockIdx = mockUsers.findIndex(u => u.email === user.email);
        const mockUserObj = {
          id: user.id,
          email: user.email,
          password: validated.password,
          name: user.name,
          major: user.major,
          phone: user.phone,
          role: user.role,
          token: user.token,
        };
        if (existingMockIdx !== -1) {
          mockUsers[existingMockIdx] = mockUserObj;
        } else {
          mockUsers.push(mockUserObj);
        }

        return NextResponse.json(
          {
            success: true,
            message: 'Login successful',
            data: {
              user: { id: user.id, email: user.email, name: user.name, role: user.role, phone: user.phone || '', major: user.major || '' },
              token: user.token,
            },
          },
          { status: 200 }
        );
      }

      case 'logout': {
        const auth = validateToken(request);
        if (!auth) {
          return NextResponse.json(
            { success: false, message: 'Unauthorized' },
            { status: 401 }
          );
        }

        const user = mockUsers.find(u => u.id === auth.userId);
        if (user) {
          user.token = '';
        }

        return NextResponse.json(
          { success: true, message: 'Logged out successfully' },
          { status: 200 }
        );
      }

      case 'forgot-password': {
        const validated = forgotPasswordSchema.parse(body);

        const user = mockUsers.find(u => u.email === validated.email);
        if (!user) {
          // Don't reveal that user doesn't exist
          return NextResponse.json(
            { success: true, message: 'If email exists, reset link has been sent' },
            { status: 200 }
          );
        }

        // Generate reset token
        const resetToken = generateToken();
        const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
        resetTokens.set(resetToken, { email: user.email, expiresAt });

        // In real app, send email here
        console.log(`[MOCK] Reset token for ${user.email}: ${resetToken}`);

        return NextResponse.json(
          { success: true, message: 'If email exists, reset link has been sent' },
          { status: 200 }
        );
      }

      case 'reset-password': {
        const validated = resetPasswordSchema.parse(body);

        const tokenData = resetTokens.get(validated.token);
        if (!tokenData || tokenData.expiresAt < new Date()) {
          return NextResponse.json(
            { success: false, message: 'Invalid or expired reset token' },
            { status: 400 }
          );
        }

        const user = mockUsers.find(u => u.email === tokenData.email);
        if (!user) {
          return NextResponse.json(
            { success: false, message: 'User not found' },
            { status: 404 }
          );
        }

        user.password = validated.password;
        user.token = generateToken();
        resetTokens.delete(validated.token);

        return NextResponse.json(
          {
            success: true,
            message: 'Password reset successfully',
            data: { token: user.token },
          },
          { status: 200 }
        );
      }

      case 'become-hustler': {
        const { email, name, phone, major } = body;
        if (!email) {
          return NextResponse.json(
            { success: false, message: 'Email is required' },
            { status: 400 }
          );
        }

        // Try updating in mockUsers in-memory
        const mockUser = mockUsers.find(u => u.email === email);
        if (mockUser) {
          mockUser.role = 'hustler';
          if (name) mockUser.name = name;
          if (phone) mockUser.phone = phone;
          if (major) mockUser.major = major;
        }

        // Try updating in Prisma database
        try {
          const dbUser = await prisma.user.findUnique({
            where: { email }
          });
          if (dbUser) {
            await prisma.user.update({
              where: { email },
              data: { 
                role: 'HUSTLER',
                name: name || dbUser.name,
                phone: phone || dbUser.phone,
                major: major || dbUser.major,
              }
            });
            
            // Also create a corresponding Hustler record if it doesn't exist
            await prisma.hustler.upsert({
              where: { userId: dbUser.id },
              update: {},
              create: {
                userId: dbUser.id,
                vehicleType: null,
                licensePlate: null,
                isOnline: false,
              }
            });
          }
        } catch (dbError) {
          console.error("Database become-hustler error:", dbError);
        }

        return NextResponse.json(
          {
            success: true,
            message: 'Successfully enrolled as a Hustler',
            data: { role: 'hustler' }
          },
          { status: 200 }
        );
      }

      default:
        return NextResponse.json(
          { success: false, message: 'Invalid auth action' },
          { status: 400 }
        );
    }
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
