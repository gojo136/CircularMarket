const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const seedData = async () => {
  try {
    // Clear existing data
    await prisma.notification.deleteMany({});
    await prisma.transaction.deleteMany({});
    await prisma.journeyStep.deleteMany({});
    await prisma.material.deleteMany({});
    await prisma.user.deleteMany({});
    
    console.log('Cleared existing data');
    
    // Create demo users
    const hashedPassword = await bcrypt.hash('demo123', 12);
    
    const users = await prisma.user.createMany({
      data: [
        {
          name: 'Rajesh Kumar',
          email: 'generator@demo.com',
          password: hashedPassword,
          role: 'WASTE_GENERATOR',
          phone: '+91 9876543210',
          lat: 28.6139,
          lng: 77.2090,
          address: 'Connaught Place, New Delhi, India',
          verified: true,
        },
        {
          name: 'Priya Sharma',
          email: 'recycler@demo.com',
          password: hashedPassword,
          role: 'RECYCLER',
          phone: '+91 9876543211',
          lat: 19.0760,
          lng: 72.8777,
          address: 'Bandra, Mumbai, Maharashtra, India',
          verified: true,
        },
        {
          name: 'Amit Patel',
          email: 'manufacturer@demo.com',
          password: hashedPassword,
          role: 'MANUFACTURER',
          phone: '+91 9876543212',
          lat: 18.5204,
          lng: 73.8567,
          address: 'Pune, Maharashtra, India',
          verified: true,
        },
        {
          name: 'Sunita Devi',
          email: 'worker@demo.com',
          password: hashedPassword,
          role: 'INFORMAL_WORKER',
          phone: '+91 9876543213',
          lat: 12.9716,
          lng: 77.5946,
          address: 'Bangalore, Karnataka, India',
          verified: false,
        },
      ]
    });
    
    console.log('Created demo users');
    
    // Get created users
    const createdUsers = await prisma.user.findMany();
    
    // Create demo materials
    const materials = [
      {
        title: 'Clean Plastic Bottles (PET)',
        type: 'PLASTIC',
        quantity: 500,
        unit: 'kg',
        qualityGrade: 'A',
        description: 'High-quality PET bottles, cleaned and sorted. Collected from office buildings.',
        images: ['https://via.placeholder.com/400x300?text=Plastic+Bottles+1'],
        price: 15,
        lat: 28.6139,
        lng: 77.2090,
        address: 'Connaught Place, New Delhi, India',
        generatorId: createdUsers[0].id,
        journeyHash: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
      },
      {
        title: 'Mixed Metal Scraps',
        type: 'METAL',
        quantity: 200,
        unit: 'kg',
        qualityGrade: 'B',
        description: 'Assorted metal scraps including aluminum cans, steel parts, and copper wires.',
        images: ['https://via.placeholder.com/400x300?text=Metal+Scraps+1'],
        price: 25,
        lat: 19.0760,
        lng: 72.8777,
        address: 'Bandra, Mumbai, Maharashtra, India',
        generatorId: createdUsers[1].id,
        journeyHash: 'b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7',
      },
    ];
    
    for (const materialData of materials) {
      await prisma.material.create({
        data: {
          ...materialData,
          journeySteps: {
            create: {
              step: 'COLLECTION',
              location: materialData.address,
              actor: materialData.generatorId,
              hash: materialData.journeyHash,
            }
          }
        }
      });
    }
    
    console.log('Created demo materials');
    
    console.log('✅ Seed data created successfully!');
    console.log('\\nDemo Credentials:');
    console.log('Waste Generator: generator@demo.com / demo123');
    console.log('Recycler: recycler@demo.com / demo123');
    console.log('Manufacturer: manufacturer@demo.com / demo123');
    console.log('Informal Worker: worker@demo.com / demo123');
    
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    await prisma.$disconnect();
  }
};

// Run the seed function
if (require.main === module) {
  seedData();
}

module.exports = seedData;