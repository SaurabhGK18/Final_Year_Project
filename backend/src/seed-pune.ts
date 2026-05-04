import { hashPassword } from './utils/auth';
import { prisma } from './prisma';

async function seedPuneData() {
  console.log('🌱 Starting Pune hospital database seeding...');

  try {
    // Clear existing data
    await prisma.bloodStock.deleteMany();
    await prisma.ambulance.deleteMany();
    await prisma.appointment.deleteMany();
    await prisma.timeSlot.deleteMany();
    await prisma.doctor.deleteMany();
    await prisma.user.deleteMany();
    await prisma.speciality.deleteMany();
    await prisma.hospital.deleteMany();
    
    console.log('🗑️ Cleared existing data');

    // Create Pune hospitals
    const hospitals = await Promise.all([
      prisma.hospital.create({
        data: { 
          name: 'Ruby Hall Clinic', 
          address: '21, Sassoon Road, Pune - 411001',
          phone: '+912026128800',
          email: 'info@rubyhall.com'
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Sahyadri Hospital', 
          address: 'Sahyadri Super Speciality Hospital, Karve Road, Pune - 411052',
          phone: '+912025451000',
          email: 'info@sahyadrihospital.com'
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Jehangir Hospital', 
          address: '32, Sassoon Road, Pune - 411001',
          phone: '+912026122224',
          email: 'info@jehangirhospital.com'
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Aditya Birla Memorial Hospital', 
          address: 'Chinchwad, Pune - 411019',
          phone: '+912030466666',
          email: 'info@abmhospital.com'
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Deenanath Mangeshkar Hospital', 
          address: 'Erandwane, Pune - 411004',
          phone: '+912026727272',
          email: 'info@dmhhospital.com'
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Columbia Asia Hospital Pune', 
          address: 'Kharadi, Pune - 411014',
          phone: '+912030456789',
          email: 'info@columbiaasia.com'
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Noble Hospital', 
          address: 'Magarpatta City, Pune - 411013',
          phone: '+912026801800',
          email: 'info@noblehospital.com'
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Sancheti Hospital', 
          address: 'Shivajinagar, Pune - 411005',
          phone: '+912025511234',
          email: 'info@sanchetihospital.com'
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Poona Hospital', 
          address: 'Bund Garden Road, Pune - 411001',
          phone: '+912026122222',
          email: 'info@poonahospital.com'
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'KEM Hospital Pune', 
          address: 'Rasta Peth, Pune - 411011',
          phone: '+912026122333',
          email: 'info@kemhospitalpune.com'
        }
      })
    ]);

    console.log('🏥 Created Pune hospitals');

    // Create specialities
    const specialities = await Promise.all([
      prisma.speciality.create({ data: { name: 'Cardiology' } }),
      prisma.speciality.create({ data: { name: 'Neurology' } }),
      prisma.speciality.create({ data: { name: 'Orthopedics' } }),
      prisma.speciality.create({ data: { name: 'Pediatrics' } }),
      prisma.speciality.create({ data: { name: 'General Medicine' } }),
      prisma.speciality.create({ data: { name: 'Emergency Medicine' } }),
      prisma.speciality.create({ data: { name: 'Gynecology' } }),
      prisma.speciality.create({ data: { name: 'Oncology' } })
    ]);

    console.log('🔬 Created specialities');

    // Create users
    const adminPassword = await hashPassword('admin123');
    const doctorPassword = await hashPassword('doctor123');
    const patientPassword = await hashPassword('patient123');
    
    const admin = await prisma.user.create({
      data: {
        name: 'System Admin',
        email: 'admin@mediqueu.com',
        phone: '+919876543210',
        password: adminPassword,
        role: 'ADMIN',
      },
    });

    // Create doctors for each hospital
    const doctors = [];
    for (let i = 0; i < hospitals.length; i++) {
      const doctor = await prisma.user.create({
        data: {
          name: `Dr. ${['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'][i]}`,
          email: `dr.${['smith', 'johnson', 'williams', 'brown', 'jones', 'garcia', 'miller', 'davis', 'rodriguez', 'martinez'][i]}@mediqueu.com`,
          phone: `+9198765432${i + 1}`,
          password: doctorPassword,
          role: 'DOCTOR',
        },
      });

      const doctorProfile = await prisma.doctor.create({
        data: {
          userId: doctor.id,
          hospitalId: hospitals[i].id,
          specialityId: specialities[i % specialities.length].id,
          experience: 5 + (i * 2),
          consultationFee: 500 + (i * 100),
          available: true
        }
      });

      doctors.push(doctor);
    }

    // Create patients
    const patient = await prisma.user.create({
      data: {
        name: 'John Doe',
        email: 'patient@mediqueu.com',
        phone: '+919876543200',
        password: patientPassword,
        role: 'PATIENT',
      },
    });

    const testUser = await prisma.user.create({
      data: {
        name: 'Test User',
        email: 'test@mediqueu.com',
        phone: '+919876543201',
        password: await hashPassword('123456'),
        role: 'PATIENT',
      },
    });

    console.log('👥 Created users and doctors');

    // Create blood stocks for all hospitals
    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
    
    for (const hospital of hospitals) {
      for (const bloodGroup of bloodGroups) {
        await prisma.bloodStock.create({
          data: {
            hospitalId: hospital.id,
            bloodGroup: bloodGroup,
            unitsAvailable: Math.floor(Math.random() * 20) + 5, // 5-25 units
          }
        });
      }
    }

    console.log('🩸 Created blood stocks');

    // Create ambulances for all hospitals
    for (let i = 0; i < hospitals.length; i++) {
      const ambulanceCount = Math.floor(Math.random() * 3) + 2; // 2-4 ambulances per hospital
      
      for (let j = 0; j < ambulanceCount; j++) {
        await prisma.ambulance.create({
          data: {
            hospitalId: hospitals[i].id,
            driverName: `Driver ${i}-${j + 1}`,
            phone: `+919876543${i}${j}00`,
            status: j === 0 ? 'AVAILABLE' : 'BUSY',
            location: `${hospitals[i].name} - Premises`
          }
        });
      }
    }

    console.log('🚑 Created ambulances');

    // Generate time slots for the next 7 days for each doctor
    const timeSlots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];
    
    // Get doctor profiles to access correct doctor IDs
    const doctorProfiles = await prisma.doctor.findMany({
      include: { user: true }
    });
    
    for (const doctorProfile of doctorProfiles) {
      for (let day = 0; day < 7; day++) {
        const date = new Date();
        date.setDate(date.getDate() + day);
        date.setHours(0, 0, 0, 0);
        
        for (const time of timeSlots) {
          await prisma.timeSlot.create({
            data: {
              doctorId: doctorProfile.id,
              date: date,
              time: time,
              isAvailable: Math.random() > 0.3 // 70% availability
            }
          });
        }
      }
    }

    console.log('⏰ Created time slots');

    console.log('✅ Pune hospital database seeding completed!');
    console.log('');
    console.log('📝 LOGIN CREDENTIALS:');
    console.log('👨‍💼 Admin: admin@mediqueu.com / admin123');
    console.log('👨‍⚕️ Doctors: dr.smith@mediqueu.com / doctor123 (and 9 more)');
    console.log('👤 Patients: patient@mediqueu.com / patient123, test@mediqueu.com / 123456');
    console.log('');
    console.log('🏥 PUNE HOSPITALS:');
    hospitals.forEach((hospital, index) => {
      console.log(`${index + 1}. ${hospital.name}`);
    });
    
  } catch (error) {
    console.error('❌ Seeding error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedPuneData();
