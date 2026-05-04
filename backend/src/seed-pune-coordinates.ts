import { hashPassword } from './utils/auth';
import { prisma } from './prisma';

async function seedPuneHospitalsWithCoordinates() {
  console.log('🌱 Starting Pune hospital seeding with coordinates...');

  try {
    // Clear all existing data
    await prisma.bloodStock.deleteMany();
    await prisma.ambulance.deleteMany();
    await prisma.appointment.deleteMany();
    await prisma.timeSlot.deleteMany();
    await prisma.doctor.deleteMany();
    await prisma.user.deleteMany();
    await prisma.speciality.deleteMany();
    await prisma.hospital.deleteMany();
    
    console.log('🗑️ Cleared existing data');

    // Create Pune hospitals with real coordinates
    const hospitals = await Promise.all([
      prisma.hospital.create({
        data: { 
          name: 'Ruby Hall Clinic', 
          city: 'Pune',
          address: '21, Sassoon Road, Pune - 411001',
          phone: '+912026128800',
          email: 'info@rubyhall.com',
          latitude: 18.5362,
          longitude: 73.8777
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Sahyadri Hospital', 
          city: 'Pune',
          address: 'Sahyadri Super Speciality Hospital, Karve Road, Pune - 411052',
          phone: '+912025451000',
          email: 'info@sahyadrihospital.com',
          latitude: 18.5089,
          longitude: 73.8077
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Jehangir Hospital', 
          city: 'Pune',
          address: '32, Sassoon Road, Pune - 411001',
          phone: '+912026122224',
          email: 'info@jehangirhospital.com',
          latitude: 18.5286,
          longitude: 73.8746
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Deenanath Mangeshkar Hospital', 
          city: 'Pune',
          address: 'Erandwane, Pune - 411004',
          phone: '+912026727272',
          email: 'info@dmhhospital.com',
          latitude: 18.5074,
          longitude: 73.8077
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Aditya Birla Memorial Hospital', 
          city: 'Pune',
          address: 'Chinchwad, Pune - 411019',
          phone: '+912030466666',
          email: 'info@abmhospital.com',
          latitude: 18.6298,
          longitude: 73.7997
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Noble Hospital', 
          city: 'Pune',
          address: 'Magarpatta City, Pune - 411013',
          phone: '+912026801800',
          email: 'info@noblehospital.com',
          latitude: 18.4575,
          longitude: 73.8847
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Sancheti Hospital', 
          city: 'Pune',
          address: 'Shivajinagar, Pune - 411005',
          phone: '+912025511234',
          email: 'info@sanchetihospital.com',
          latitude: 18.5204,
          longitude: 73.8567
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'Poona Hospital', 
          city: 'Pune',
          address: 'Bund Garden Road, Pune - 411001',
          phone: '+912026122222',
          email: 'info@poonahospital.com',
          latitude: 18.5314,
          longitude: 73.8446
        }
      }),
      prisma.hospital.create({
        data: { 
          name: 'KEM Hospital Pune', 
          city: 'Pune',
          address: 'Rasta Peth, Pune - 411011',
          phone: '+912026122333',
          email: 'info@kemhospitalpune.com',
          latitude: 18.5281,
          longitude: 73.8737
        }
      })
    ]);

    console.log('🏥 Created Pune hospitals with coordinates');

    // Create specialities
    const specialities = await Promise.all([
      prisma.speciality.create({ data: { name: 'Cardiology' } }),
      prisma.speciality.create({ data: { name: 'Neurology' } }),
      prisma.speciality.create({ data: { name: 'Orthopedics' } }),
      prisma.speciality.create({ data: { name: 'Pediatrics' } }),
      prisma.speciality.create({ data: { name: 'General Medicine' } }),
      prisma.speciality.create({ data: { name: 'Emergency Medicine' } }),
      prisma.speciality.create({ data: { name: 'Gynecology' } }),
      prisma.speciality.create({ data: { name: 'Oncology' } }),
      prisma.speciality.create({ data: { name: 'Dermatology' } }),
      prisma.speciality.create({ data: { name: 'ENT' } })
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

    console.log('👥 Created users');

    // Create doctors for each hospital (3-5 per hospital)
    const doctorNames = [
      'Dr. Arjun Patel', 'Dr. Priya Sharma', 'Dr. Rahul Verma', 'Dr. Anita Desai', 'Dr. Vikram Singh',
      'Dr. Meera Joshi', 'Dr. Amit Kumar', 'Dr. Sneha Reddy', 'Dr. Rohan Gupta', 'Dr. Kavita Nair',
      'Dr. Sanjay Mehta', 'Dr. Pooja Iyer', 'Dr. Karan Singh', 'Dr. Divya Patel', 'Dr. Ramesh Kumar',
      'Dr. Anjali Sharma', 'Dr. Mohan Joshi', 'Dr. Neha Gupta', 'Dr. Rajesh Verma', 'Dr. Sunita Reddy',
      'Dr. Deepak Singh', 'Dr. Aarti Patel', 'Dr. Vineet Kumar', 'Dr. Richa Sharma', 'Dr. Manoj Joshi',
      'Dr. Kiran Verma', 'Dr. Tanvi Mehta', 'Dr. Arvind Singh', 'Dr. Priti Patel', 'Dr. Nikhil Kumar',
      'Dr. Swati Joshi', 'Dr. Amitabh Singh', 'Dr. Renu Sharma', 'Dr. Vikas Patel', 'Dr. Meera Kumar',
      'Dr. Rajiv Singh', 'Dr. Anjali Mehta', 'Dr. Prakash Joshi', 'Dr. Kavita Singh', 'Dr. Suresh Patel'
    ];

    let doctorIndex = 0;
    for (let i = 0; i < hospitals.length; i++) {
      const numDoctors = 3 + Math.floor(Math.random() * 3); // 3-5 doctors per hospital
      
      for (let j = 0; j < numDoctors && doctorIndex < doctorNames.length; j++) {
        const doctor = await prisma.user.create({
          data: {
            name: doctorNames[doctorIndex],
            email: `dr${doctorIndex}@mediqueu.com`,
            phone: `+919876543${doctorIndex.toString().padStart(3, '0')}`,
            password: doctorPassword,
            role: 'DOCTOR',
          },
        });

        await prisma.doctor.create({
          data: {
            userId: doctor.id,
            hospitalId: hospitals[i].id,
            specialityId: specialities[doctorIndex % specialities.length].id,
            experience: 5 + (doctorIndex % 15),
            consultationFee: 300 + (doctorIndex % 700),
            available: true
          }
        });

        doctorIndex++;
      }
    }

    console.log('👨‍⚕️ Created doctors for all hospitals');

    // Generate time slots for the next 7 days for each doctor
    const timeSlots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];
    
    const doctorProfiles = await prisma.doctor.findMany();
    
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

    console.log('✅ Pune hospital database seeding with coordinates completed!');
    console.log('');
    console.log('📝 LOGIN CREDENTIALS:');
    console.log('👨‍💼 Admin: admin@mediqueu.com / admin123');
    console.log('👨‍⚕️ Doctors: dr0@mediqueu.com / doctor123 (and many more)');
    console.log('👤 Patients: patient@mediqueu.com / patient123, test@mediqueu.com / 123456');
    console.log('');
    console.log('🏥 PUNE HOSPITALS WITH COORDINATES:');
    hospitals.forEach((hospital, index) => {
      console.log(`${index + 1}. ${hospital.name} (${hospital.latitude}, ${hospital.longitude})`);
    });
    
  } catch (error) {
    console.error('❌ Seeding error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedPuneHospitalsWithCoordinates();
