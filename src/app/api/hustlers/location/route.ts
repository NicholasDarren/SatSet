import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Validation schema
const updateLocationSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

// Mock hustler location
const hustlerLocations = new Map<string, { latitude: number; longitude: number; updatedAt: string }>();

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

// PUT /api/hustlers/location - Update hustler location
export async function PUT(request: NextRequest) {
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
        { success: false, message: 'Only hustlers can update location' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validated = updateLocationSchema.parse(body);

    hustlerLocations.set(auth.userId, {
      ...validated,
      updatedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Location updated successfully',
        data: {
          latitude: validated.latitude,
          longitude: validated.longitude,
        },
      },
      { status: 200 }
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
