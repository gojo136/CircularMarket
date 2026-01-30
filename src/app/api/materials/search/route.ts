import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';
import { findMatches } from '@/lib/matching';

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const token = getTokenFromRequest(request);
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }
    
    // Get user for matching
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const type = searchParams.get('type');
    const qualityGrade = searchParams.get('qualityGrade');
    
    // Build search query
    const where: any = { 
      status: 'AVAILABLE',
      generatorId: { not: decoded.userId }, // Exclude user's own materials
    };
    
    if (type) where.type = type.toUpperCase();
    if (qualityGrade) where.qualityGrade = qualityGrade;
    if (query) {
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
      ];
    }
    
    // Get materials
    const materials = await prisma.material.findMany({
      where,
      include: {
        generator: {
          select: { name: true, phone: true, lat: true, lng: true, address: true, verified: true }
        }
      },
      take: 50, // Limit for performance
    });
    
    // Convert to format expected by matching algorithm
    const convertedMaterials = materials.map(m => ({
      ...m,
      location: { lat: m.lat, lng: m.lng, address: m.address },
      generatorId: m.generator
    }));
    
    const convertedUser = {
      ...user,
      location: { lat: user.lat, lng: user.lng, address: user.address }
    };
    
    // Apply matching algorithm
    const matches = findMatches(convertedMaterials, convertedUser);
    
    return NextResponse.json({
      matches: matches.slice(0, 20), // Return top 20 matches
      total: matches.length,
    });
  } catch (error) {
    console.error('Search materials error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}