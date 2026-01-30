import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';
import { generateJourneyHash } from '@/lib/blockchain';

export async function POST(request: NextRequest) {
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
    
    const { title, type, quantity, unit, qualityGrade, description, images, price, location } = await request.json();
    
    // Generate journey hash
    const journeyHash = generateJourneyHash(decoded.userId, Date.now());
    
    // Create material
    const material = await prisma.material.create({
      data: {
        title,
        type: type.toUpperCase(),
        quantity: parseFloat(quantity),
        unit,
        qualityGrade,
        description,
        images,
        price: parseFloat(price),
        lat: location.lat,
        lng: location.lng,
        address: location.address,
        generatorId: decoded.userId,
        journeyHash,
        journeySteps: {
          create: {
            step: 'COLLECTION',
            location: location.address,
            actor: decoded.userId,
            hash: journeyHash,
          }
        }
      },
      include: {
        journeySteps: true
      }
    });
    
    return NextResponse.json({
      message: 'Material listed successfully',
      material,
    });
  } catch (error) {
    console.error('Create material error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const type = searchParams.get('type');
    const qualityGrade = searchParams.get('qualityGrade');
    const status = searchParams.get('status') || 'AVAILABLE';
    
    const where: any = { status: status.toUpperCase() };
    if (type) where.type = type.toUpperCase();
    if (qualityGrade) where.qualityGrade = qualityGrade;
    
    const materials = await prisma.material.findMany({
      where,
      include: {
        generator: {
          select: { name: true, phone: true, lat: true, lng: true, address: true, verified: true }
        }
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    });
    
    const total = await prisma.material.count({ where });
    
    return NextResponse.json({
      materials,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get materials error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}