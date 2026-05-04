# MediQueue - Hospital Management System

A comprehensive hospital queue management system for seamless appointment booking and reduced waiting times.

## 🏥 Features

- **Patient Registration & Login** - Secure user authentication
- **Appointment Booking** - Multi-step booking process with hospital/doctor selection
- **Queue Management** - Real-time queue tracking and management
- **Blood Bank Management** - Track blood availability across hospitals
- **Ambulance Services** - Manage ambulance availability and requests
- **Admin Dashboard** - Complete system administration
- **Doctor Dashboard** - Manage appointments and patient information
- **Google Maps Integration** - Navigate to hospitals with live directions

## 🚀 Tech Stack

### Backend
- **Node.js** + **Express** - RESTful API
- **Prisma** - Database ORM with SQLite
- **TypeScript** - Type-safe development
- **bcrypt** - Password hashing
- **JWT** - Authentication tokens

### Frontend
- **React** + **TypeScript** - Modern UI development
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library
- **React Router** - Client-side routing

## 📁 Project Structure

```
Final_Year_Project/
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── controllers/     # API route handlers
│   │   ├── routes/         # API routes
│   │   ├── utils/          # Utility functions
│   │   └── server.ts       # Main server file
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── migrations/     # Database migrations
│   └── package.json
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   └── lib/           # API and utilities
│   └── package.json
├── dataset/                # Sample data and seeds
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Setup database:
```bash
npx prisma generate
npx prisma db push
```

5. Seed database with sample data:
```bash
npx ts-node src/seed-complete.ts
```

6. Start backend server:
```bash
npm run dev
```

Backend will run on: http://localhost:5002

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will run on: http://localhost:8086

## 🔐 Default Login Credentials

### Admin
- **Email**: admin@mediqueu.com
- **Password**: admin123

### Patient
- **Email**: patient@mediqueu.com
- **Password**: patient123

### Test User
- **Email**: test@mediqueu.com
- **Password**: 123456

## 📊 Database Schema

The system includes the following main entities:

- **Users** - Patients, doctors, and admins
- **Hospitals** - Hospital information and locations
- **Doctors** - Doctor profiles and specializations
- **Appointments** - Patient appointments and scheduling
- **TimeSlots** - Available appointment time slots
- **BloodStock** - Blood bank inventory
- **Ambulances** - Ambulance fleet management

## 🏥 Hospitals in System

The system includes 9 major hospitals in Pune:

1. Ruby Hall Clinic
2. Sahyadri Hospital
3. Jehangir Hospital
4. Deenanath Mangeshkar Hospital
5. Aditya Birla Memorial Hospital
6. Noble Hospital
7. Sancheti Hospital
8. Poona Hospital
9. KEM Hospital Pune

## 🌐 API Endpoints

### Authentication
- `POST /user_login` - Patient login
- `POST /admin_login` - Admin/Doctor login
- `POST /user_register` - Patient registration

### Data
- `GET /get-hospitals` - Get all hospitals
- `GET /get-specialities` - Get medical specialities
- `GET /get-doctors` - Get doctors by hospital/speciality

### Appointments
- `POST /book-appointment` - Book new appointment
- `GET /user-appointments` - Get user appointments

### Services
- `GET /blood-bank` - Get blood bank data
- `POST /request-ambulance` - Request ambulance

## 🎯 Key Features

### 1. Multi-Role System
- **Patients**: Book appointments, view history
- **Doctors**: Manage appointments, patient info
- **Admin**: Complete system oversight

### 2. Real-time Queue Management
- Live queue tracking
- Estimated wait times
- SMS notifications (configurable)

### 3. Google Maps Integration
- Hospital navigation
- Distance calculation
- Turn-by-turn directions

### 4. Blood Bank Management
- Real-time blood availability
- Emergency blood requests
- Multi-hospital tracking

### 5. Ambulance Services
- Live ambulance tracking
- Emergency dispatch
- Driver management

## 🔧 Development

### Available Scripts

**Backend:**
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
```

**Frontend:**
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

**Database:**
```bash
npx prisma studio      # Open database viewer
npx prisma db push      # Push schema changes
npx prisma migrate dev  # Run migrations
```

## 📱 Mobile Responsiveness

The application is fully responsive and works on:
- Desktop browsers
- Tablets
- Mobile devices

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation and sanitization
- CORS protection

## 🚀 Deployment

### Backend Deployment
1. Build the application: `npm run build`
2. Set production environment variables
3. Start with: `npm start`

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy the `dist` folder to your hosting service

## 📞 Support

For any queries or support:
- **Email**: saurabhkharsade18@gmail.com
- **Phone**: +91 7058179067
- **Location**: JSPM College, Pune, India

## 📄 License

This project is developed as a Final Year Project for educational purposes.

---

**MediQueue** - Smart Hospital Queue Management System
*Transforming healthcare delivery through technology*
