import { hashPassword } from './utils/auth';
import { prisma } from './prisma';

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create hospitals
  const hospitals = await Promise.all([
    prisma.hospital.upsert({
      where: { name: 'City General Hospital' },
      update: {},
      create: {
        name: 'City General Hospital',
        address: '123 Main St, City',
        phone: '+1234567890',
        email: 'info@citygeneral.com',
      },
    }),
    prisma.hospital.upsert({
      where: { name: 'Memorial Medical Center' },
      update: {},
      create: {
        name: 'Memorial Medical Center',
        address: '456 Oak Ave, City',
        phone: '+1234567891',
        email: 'info@memorial.com',
      },
    }),
    prisma.hospital.upsert({
      where: { name: 'St. Mary\'s Hospital' },
      update: {},
      create: {
        name: 'St. Mary\'s Hospital',
        address: '789 Pine Rd, City',
        phone: '+1234567892',
        email: 'info@stmarys.com',
      },
    }),
  ]);

  // Create specialities
  const specialities = await Promise.all([
    prisma.speciality.upsert({
      where: { name: 'Cardiology' },
      update: {},
      create: { name: 'Cardiology' },
    }),
    prisma.speciality.upsert({
      where: { name: 'Neurology' },
      update: {},
      create: { name: 'Neurology' },
    }),
    prisma.speciality.upsert({
      where: { name: 'Orthopedics' },
      update: {},
      create: { name: 'Orthopedics' },
    }),
    prisma.speciality.upsert({
      where: { name: 'Pediatrics' },
      update: {},
      create: { name: 'Pediatrics' },
    }),
    prisma.speciality.upsert({
      where: { name: 'General Medicine' },
      update: {},
      create: { name: 'General Medicine' },
    }),
  ]);

  // Create admin user
  const adminPassword = await hashPassword('admin123');
  const admin = await prisma.user.upsert({
    where: { email: 'admin@mediqueu.com' },
    update: {},
    create: {
      name: 'System Admin',
      email: 'admin@mediqueu.com',
      phone: '+1234567890',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Create doctors
  const doctorPassword = await hashPassword('doctor123');
  const doctors = await Promise.all([
    prisma.user.upsert({
      where: { email: 'dr.smith@mediqueu.com' },
      update: {},
      create: {
        name: 'Dr. John Smith',
        email: 'dr.smith@mediqueu.com',
        phone: '+1234567891',
        password: doctorPassword,
        role: 'DOCTOR',
      },
    }),
    prisma.user.upsert({
      where: { email: 'dr.jones@mediqueu.com' },
      update: {},
      create: {
        name: 'Dr. Sarah Jones',
        email: 'dr.jones@mediqueu.com',
        phone: '+1234567892',
        password: doctorPassword,
        role: 'DOCTOR',
      },
    }),
    prisma.user.upsert({
      where: { email: 'dr.wilson@mediqueu.com' },
      update: {},
      create: {
        name: 'Dr. Michael Wilson',
        email: 'dr.wilson@mediqueu.com',
        phone: '+1234567893',
        password: doctorPassword,
        role: 'DOCTOR',
      },
    }),
  ]);

  // Create doctor profiles
  await Promise.all([
    prisma.doctor.upsert({
      where: { userId: doctors[0].id },
      update: {},
      create: {
        userId: doctors[0].id,
        hospitalId: hospitals[0].id,
        specialityId: specialities[0].id, // Cardiology
        experience: 15,
        consultationFee: 150.00,
      },
    }),
    prisma.doctor.upsert({
      where: { userId: doctors[1].id },
      update: {},
      create: {
        userId: doctors[1].id,
        hospitalId: hospitals[1].id,
        specialityId: specialities[1].id, // Neurology
        experience: 12,
        consultationFee: 200.00,
      },
    }),
    prisma.doctor.upsert({
      where: { userId: doctors[2].id },
      update: {},
      create: {
        userId: doctors[2].id,
        hospitalId: hospitals[2].id,
        specialityId: specialities[2].id, // Orthopedics
        experience: 10,
        consultationFee: 175.00,
      },
    }),
  ]);

  // Create sample patient
  const patientPassword = await hashPassword('patient123');
  const patient = await prisma.user.upsert({
    where: { email: 'patient@mediqueu.com' },
    update: {},
    create: {
      name: 'John Doe',
      email: 'patient@mediqueu.com',
      phone: '+1234567894',
      password: patientPassword,
      role: 'PATIENT',
    },
  });

  // Generate time slots for doctors for the next 7 days
  const timeSlots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];
  
  for (const doctor of doctors) {
    const doctorProfile = await prisma.doctor.findUnique({
      where: { userId: doctor.id },
    });

    if (doctorProfile) {
      for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
        const date = new Date();
        date.setDate(date.getDate() + dayOffset);
        
        for (const time of timeSlots) {
          await prisma.timeSlot.upsert({
            where: {
              doctorId_date_time: {
                doctorId: doctorProfile.id,
                date,
                time,
              },
            },
            update: {},
            create: {
              doctorId: doctorProfile.id,
              date,
              time,
              isAvailable: true,
            },
          });
        }
      }
    }
  }

  console.log('✅ Database seeding completed!');
  console.log('📝 Login credentials:');
  console.log('   Admin: admin@mediqueu.com / admin123');
  console.log('   Doctor: dr.smith@mediqueu.com / doctor123');
  console.log('   Patient: patient@mediqueu.com / patient123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
