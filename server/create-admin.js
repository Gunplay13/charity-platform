const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function createAdmin() {
  try {
    const password = await bcrypt.hash('admin123', 10);
    
    const admin = await prisma.admin.upsert({
      where: { email: 'admin@charityplatform.org' },
      update: {
        password: password,
        role: 'SUPER_ADMIN',
        permissions: ['all'],
        isActive: true
      },
      create: {
        email: 'admin@charityplatform.org',
        password: password,
        firstName: 'Admin',
        lastName: 'User',
        role: 'SUPER_ADMIN',
        permissions: ['all'],
        isActive: true
      }
    });
    
    console.log('Admin created/updated successfully!');
    console.log('Email:', admin.email);
    console.log('Role:', admin.role);
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();
