# MediQueue Backend

Backend API for the MediQueue Hospital Queue Management System.

## Features

- User authentication (Patients, Doctors, Admins)
- Hospital and doctor management
- Appointment booking with queue numbers
- Role-based dashboards
- Real-time queue management
- JWT-based authentication
- PostgreSQL database with Prisma ORM

## Tech Stack

- Node.js with TypeScript
- Express.js
- Prisma ORM
- PostgreSQL
- JWT Authentication
- bcryptjs for password hashing

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mediqueu-backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Update .env with your database credentials
```

4. Generate Prisma client:
```bash
npm run generate
```

5. Run database migrations:
```bash
npm run migrate
```

6. Seed the database:
```bash
npm run seed
```

7. Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:5000`.

## Environment Variables

```env
DATABASE_URL="postgresql://username:password@localhost:5432/mediqueu_db"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=5000
NODE_ENV="development"
```

## API Endpoints

### Authentication
- `POST /user_login` - Patient login
- `POST /admin_login` - Admin/Doctor login
- `POST /user_register` - Patient registration

### Data
- `GET /get-hospitals` - Get all hospitals
- `GET /get-specialities` - Get all specialities
- `GET /get-doctors?hospital=X&speciality=Y` - Get doctors by hospital and speciality
- `GET /get-slots?doctor=X&date=Y` - Get available time slots

### Appointments
- `POST /appointment` - Create appointment (Patient only)
- `GET /user_app` - Get user appointments (Patient only)
- `GET /admin/` - Get admin dashboard (Admin only)
- `PUT /admin/appointment/:id/status` - Update appointment status (Admin only)
- `GET /doctor/` - Get doctor dashboard (Doctor only)

## Default Login Credentials

After seeding the database:

- **Admin**: admin@mediqueu.com / admin123
- **Doctor**: dr.smith@mediqueu.com / doctor123
- **Patient**: patient@mediqueu.com / patient123

## Database Schema

The application uses the following main entities:

- **Users**: Patients, Doctors, and Admins
- **Hospitals**: Medical facilities
- **Specialities**: Medical specializations
- **Doctors**: Doctor profiles linked to users
- **Appointments**: Patient appointments with queue numbers
- **TimeSlots**: Available appointment time slots

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run migrate` - Run database migrations
- `npm run generate` - Generate Prisma client
- `npm run seed` - Seed database with sample data

## Deployment

1. Build the application:
```bash
npm run build
```

2. Set production environment variables

3. Start the server:
```bash
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License
