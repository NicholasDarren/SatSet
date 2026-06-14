import { NextRequest } from 'next/server';

export const mockUsers = [
  { id: '1', email: 'customer@student.ciputra.ac.id', password: 'password123', name: 'Test User', major: 'Informatics', phone: '081234567890', role: 'customer', token: 'token_abc123' },
  { id: '2', email: 'merchant@ciputra.ac.id', password: 'password123', name: 'Test Merchant', major: 'International Business Management', phone: '081234567891', role: 'merchant', token: 'token_def456' },
  { id: '3', email: 'hustler@student.ciputra.ac.id', password: 'password123', name: 'Test Hustler', major: 'Information System for Business', phone: '081234567892', role: 'hustler', token: 'token_ghi789' },
];

export function generateToken(): string {
  return `token_${Math.random().toString(36).substring(2, 15)}`;
}

export function validateToken(request: NextRequest): { userId: string; role: string } | null {
  const authHeader = request.headers.get('authorization');
  const token = authHeader?.replace('Bearer ', '');
  
  if (token) {
    const user = mockUsers.find(u => u.token === token);
    if (user) return { userId: user.id, role: user.role };
  }
  
  const customUserId = request.headers.get('x-user-id');
  if (customUserId) {
    const customUserRole = request.headers.get('x-user-role') || 'customer';
    return { userId: customUserId, role: customUserRole };
  }

  return null;
}
