import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seedSimple() {
  try {
    console.log('🌱 Starting simple seed...');
    
    // Create one hospital
    const hospital = await prisma.hospital.create({
      data: { 
        name: 'Ruby Hall Clinic', 
        city: 'Pune',
        address: '21, Sassoon Road, Pune - 411001',
        phone: '+912026128800',
        email: 'info@rubyhall.com',
        latitude: 18.5362,
        longitude: 73.8777
      }
    });
    
    console.log('✅ Created hospital:', hospital.name);
    
    // Create one ambulance
    const ambulance = await prisma.ambulance.create({
      data: {
        hospitalId: hospital.id,
        driverName: 'Ramesh Patil',
        phone: '+919876543210',
        status: 'AVAILABLE',
        location: 'Pune Central'
      }
    });
    
    console.log('✅ Created ambulance:', ambulance.driverName);
    
    // Create one blood stock
    const bloodStock = await prisma.bloodStock.create({
      data: {
        hospitalId: hospital.id,
        bloodGroup: 'A+',
        unitsAvailable: 10,
        lastUpdated: new Date()
      }
    });
    
    console.log('✅ Created blood stock:', bloodStock.bloodGroup);
    
    console.log('🎉 Simple seed completed!');
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedSimple();
