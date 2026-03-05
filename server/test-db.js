require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function testConnection() {
  try {
    await prisma.$connect();
    console.log('✅ Database connected successfully!');
    
    // Test a simple query
    const userCount = await prisma.user.count();
    console.log(`Users in database: ${userCount}`);
    
    const adminCount = await prisma.admin.count();
    console.log(`Admins in database: ${adminCount}`);
    
    await prisma.$disconnect();
    process.exit(0);
  } catch (error) {
    console.log('❌ Database connection failed!');
    console.log('Error:', error.message);
    process.exit(1);
  }
}

testConnection();
