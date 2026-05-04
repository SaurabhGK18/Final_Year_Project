#!/bin/bash

echo "🚀 Setting up MediQueue Backend..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate

# Run database migrations
echo "🗄️ Running database migrations..."
npx prisma migrate dev --name init

# Seed the database
echo "🌱 Seeding database..."
npm run seed

echo "✅ Setup complete!"
echo ""
echo "🔐 Login credentials:"
echo "   Admin: admin@mediqueu.com / admin123"
echo "   Doctor: dr.smith@mediqueu.com / doctor123"
echo "   Patient: patient@mediqueu.com / patient123"
echo ""
echo "🚀 To start the server: npm run dev"
