import { hashPassword } from './utils/auth';
import { prisma } from './prisma';

async function seedCompleteData() {
  console.log('🌱 Starting complete data seeding with proper relations...');

  try {
    // Clear all existing data
    await prisma.bloodStock.deleteMany();
    await prisma.ambulance.deleteMany();
    await prisma.timeSlot.deleteMany();
    await prisma.appointment.deleteMany();
    await prisma.doctor.deleteMany();
    await prisma.user.deleteMany();
    await prisma.speciality.deleteMany();
    await prisma.hospital.deleteMany();
    
    console.log('🗑️ Cleared all existing data');

    // Create Pune hospitals
    const rubyHall = await prisma.hospital.create({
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

    const sahYadri = await prisma.hospital.create({
      data: { 
        name: 'Sahyadri Hospital', 
        city: 'Pune',
        address: 'Sahyadri Super Speciality Hospital, Karve Road, Pune - 411052',
        phone: '+912025451000',
        email: 'info@sahyadrihospital.com',
        latitude: 18.5089,
        longitude: 73.8077
      }
    });

    const jehangir = await prisma.hospital.create({
      data: { 
        name: 'Jehangir Hospital', 
        city: 'Pune',
        address: '32, Sassoon Road, Pune - 411001',
        phone: '+912026122224',
        email: 'info@jehangirhospital.com',
        latitude: 18.5286,
        longitude: 73.8746
      }
    });

    const deenanath = await prisma.hospital.create({
      data: { 
        name: 'Deenanath Mangeshkar Hospital', 
        city: 'Pune',
        address: 'Erandwane, Pune - 411004',
        phone: '+912026727272',
        email: 'info@dmhhospital.com',
        latitude: 18.5074,
        longitude: 73.8077
      }
    });

    const adityaBirla = await prisma.hospital.create({
      data: { 
        name: 'Aditya Birla Memorial Hospital', 
        city: 'Pune',
        address: 'Chinchwad, Pune - 411019',
        phone: '+912030466666',
        email: 'info@abmhospital.com',
        latitude: 18.6298,
        longitude: 73.7997
      }
    });

    const noble = await prisma.hospital.create({
      data: { 
        name: 'Noble Hospital', 
        city: 'Pune',
        address: 'Magarpatta City, Pune - 411013',
        phone: '+912026801800',
        email: 'info@noblehospital.com',
        latitude: 18.4575,
        longitude: 73.8847
      }
    });

    const sancheti = await prisma.hospital.create({
      data: { 
        name: 'Sancheti Hospital', 
        city: 'Pune',
        address: 'Shivajinagar, Pune - 411005',
        phone: '+912025511234',
        email: 'info@sanchetihospital.com',
        latitude: 18.5204,
        longitude: 73.8567
      }
    });

    const poona = await prisma.hospital.create({
      data: { 
        name: 'Poona Hospital', 
        city: 'Pune',
        address: 'Bund Garden Road, Pune - 411001',
        phone: '+912026122222',
        email: 'info@poonahospital.com',
        latitude: 18.5314,
        longitude: 73.8446
      }
    });

    const kem = await prisma.hospital.create({
      data: { 
        name: 'KEM Hospital Pune', 
        city: 'Pune',
        address: 'Rasta Peth, Pune - 411011',
        phone: '+912026122333',
        email: 'info@kemhospitalpune.com',
        latitude: 18.5281,
        longitude: 73.8737
      }
    });

    const hospitals = [rubyHall, sahYadri, jehangir, deenanath, adityaBirla, noble, sancheti, poona, kem];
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
      prisma.speciality.create({ data: { name: 'Oncology' } }),
      prisma.speciality.create({ data: { name: 'Dermatology' } }),
      prisma.speciality.create({ data: { name: 'ENT' } })
    ]);

    console.log('🔬 Created specialities');

    // Create users
    const admin = await prisma.user.create({
      data: {
        name: 'System Admin',
        email: 'admin@mediqueu.com',
        phone: '+919876543210',
        password: await hashPassword('admin123'),
        role: 'ADMIN',
      },
    });

    const patient = await prisma.user.create({
      data: {
        name: 'John Doe',
        email: 'patient@mediqueu.com',
        phone: '+919876543200',
        password: await hashPassword('patient123'),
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

    console.log('👥 Created admin and patients');

    // Create doctors for each hospital
    const doctorMappings = [
      {
        hospital: rubyHall,
        doctors: [
          { name: 'Dr. Amit Shah', speciality: 'Cardiology' },
          { name: 'Dr. Neha Patil', speciality: 'Neurology' },
          { name: 'Dr. Rahul Kulkarni', speciality: 'Orthopedics' },
          { name: 'Dr. Priya Mehta', speciality: 'Dermatology' }
        ]
      },
      {
        hospital: sahYadri,
        doctors: [
          { name: 'Dr. Sneha Joshi', speciality: 'Pediatrics' },
          { name: 'Dr. Aniket Deshmukh', speciality: 'General Medicine' },
          { name: 'Dr. Vikram Pawar', speciality: 'Orthopedics' },
          { name: 'Dr. Meera Kulkarni', speciality: 'Emergency Medicine' }
        ]
      },
      {
        hospital: jehangir,
        doctors: [
          { name: 'Dr. Rohan Kulkarni', speciality: 'Cardiology' },
          { name: 'Dr. Aarti Desai', speciality: 'Neurology' },
          { name: 'Dr. Pooja Kulkarni', speciality: 'Dermatology' },
          { name: 'Dr. Nikhil Patil', speciality: 'Pediatrics' }
        ]
      },
      {
        hospital: deenanath,
        doctors: [
          { name: 'Dr. Rajesh Verma', speciality: 'General Medicine' },
          { name: 'Dr. Anita Iyer', speciality: 'Emergency Medicine' },
          { name: 'Dr. Suresh Kumar', speciality: 'Gynecology' },
          { name: 'Dr. Deepa Singh', speciality: 'Oncology' }
        ]
      },
      {
        hospital: adityaBirla,
        doctors: [
          { name: 'Dr. Arjun Patil', speciality: 'Cardiology' },
          { name: 'Dr. Kavita Nair', speciality: 'Neurology' },
          { name: 'Dr. Manoj Joshi', speciality: 'Orthopedics' },
          { name: 'Dr. Shreya Ghosh', speciality: 'Dermatology' }
        ]
      },
      {
        hospital: noble,
        doctors: [
          { name: 'Dr. Prakash Deshpande', speciality: 'Pediatrics' },
          { name: 'Dr. Anjali Sharma', speciality: 'General Medicine' },
          { name: 'Dr. Ramesh Kumar', speciality: 'Emergency Medicine' },
          { name: 'Dr. Priti Patel', speciality: 'Gynecology' }
        ]
      },
      {
        hospital: sancheti,
        doctors: [
          { name: 'Dr. Ashok Jain', speciality: 'Orthopedics' },
          { name: 'Dr. Renu Sharma', speciality: 'Cardiology' },
          { name: 'Dr. Vikas Patel', speciality: 'Neurology' }
        ]
      },
      {
        hospital: poona,
        doctors: [
          { name: 'Dr. Sanjay Mehta', speciality: 'General Medicine' },
          { name: 'Dr. Aarti Patel', speciality: 'Neurology' },
          { name: 'Dr. Vineet Kumar', speciality: 'Orthopedics' },
          { name: 'Dr. Richa Sharma', speciality: 'Dermatology' }
        ]
      },
      {
        hospital: kem,
        doctors: [
          { name: 'Dr. Kiran Verma', speciality: 'Pediatrics' },
          { name: 'Dr. Tanvi Mehta', speciality: 'General Medicine' },
          { name: 'Dr. Arvind Singh', speciality: 'Emergency Medicine' },
          { name: 'Dr. Priti Patel', speciality: 'Gynecology' }
        ]
      }
    ];

    // Create doctors
    for (const mapping of doctorMappings) {
      console.log(`Creating doctors for ${mapping.hospital.name}...`);
      
      for (const doctorData of mapping.doctors) {
        const speciality = specialities.find(s => s.name === doctorData.speciality);
        if (!speciality) continue;

        const user = await prisma.user.create({
          data: {
            name: doctorData.name,
            email: `${doctorData.name.toLowerCase().replace(/\s+/g, '.').replace('dr.', '')}${mapping.hospital.name.toLowerCase().replace(/\s+/g, '')}@mediqueu.com`,
            phone: `+919876543${Math.floor(Math.random() * 9000) + 1000}`,
            password: await hashPassword('doctor123'),
            role: 'DOCTOR',
          },
        });

        await prisma.doctor.create({
          data: {
            userId: user.id,
            hospitalId: mapping.hospital.id,
            specialityId: speciality.id,
            experience: 5 + Math.floor(Math.random() * 20),
            consultationFee: 300 + Math.floor(Math.random() * 700),
            available: true
          }
        });
      }
    }

    console.log('👨‍⚕️ Created doctors for all hospitals');

    // Create ambulances for each hospital
    const ambulanceData = [
      { hospital: rubyHall, drivers: ['Ramesh Patil', 'Suresh Kumar'], location: 'Pune Central' },
      { hospital: sahYadri, drivers: ['Vikram Singh', 'Anil Joshi'], location: 'Karve Road' },
      { hospital: jehangir, drivers: ['Mahesh Desai', 'Rohit Patel'], location: 'Sassoon Road' },
      { hospital: deenanath, drivers: ['Amit Kumar', 'Sanjay Singh'], location: 'Erandwane' },
      { hospital: adityaBirla, drivers: ['Prakash Sharma', 'Nilesh Patil'], location: 'Chinchwad' },
      { hospital: noble, drivers: ['Ravi Kumar', 'Deepak Joshi'], location: 'Magarpatta' },
      { hospital: sancheti, drivers: ['Manoj Patel', 'Vikas Singh'], location: 'Shivajinagar' },
      { hospital: poona, drivers: ['Anil Kumar', 'Ramesh Singh'], location: 'Bund Garden' },
      { hospital: kem, drivers: ['Pankaj Patel', 'Suresh Kumar'], location: 'Rasta Peth' }
    ];

    for (const data of ambulanceData) {
      for (const driverName of data.drivers) {
        await prisma.ambulance.create({
          data: {
            hospitalId: data.hospital.id,
            driverName,
            phone: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
            status: 'AVAILABLE',
            location: data.location
          }
        });
      }
    }

    console.log('🚑 Created ambulances for all hospitals');

    // Create blood stocks for each hospital
    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

    for (const hospital of hospitals) {
      for (const bloodGroup of bloodGroups) {
        await prisma.bloodStock.create({
          data: {
            hospitalId: hospital.id,
            bloodGroup,
            unitsAvailable: Math.floor(Math.random() * 20) + 5, // 5-24 units
            lastUpdated: new Date()
          }
        });
      }
    }

    console.log('🩸 Created blood stocks for all hospitals');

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

    console.log('✅ Complete database seeding with proper relations finished!');
    console.log('');
    console.log('📝 LOGIN CREDENTIALS:');
    console.log('👨‍💼 Admin: admin@mediqueu.com / admin123');
    console.log('👨‍⚕️ Doctors: Check database for assigned emails');
    console.log('👤 Patients: patient@mediqueu.com / patient123, test@mediqueu.com / 123456');
    console.log('');
    console.log('🏥 PUNE HOSPITALS WITH SERVICES:');
    for (const hospital of hospitals) {
      const ambulanceCount = await prisma.ambulance.count({ where: { hospitalId: hospital.id } });
      const bloodStockCount = await prisma.bloodStock.count({ where: { hospitalId: hospital.id } });
      console.log(`${hospital.name} - ${ambulanceCount} ambulances, ${bloodStockCount} blood types`);
    }
    
  } catch (error) {
    console.error('❌ Seeding error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedCompleteData();
