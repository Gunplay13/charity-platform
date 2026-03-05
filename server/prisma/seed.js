const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.admin.upsert({
    where: { email: 'admin@charityplatform.org' },
    update: {},
    create: {
      email: 'admin@charityplatform.org',
      password: adminPassword,
      firstName: 'System',
      lastName: 'Administrator',
      role: 'SUPER_ADMIN',
      permissions: ['all'],
    },
  });
  console.log('Created admin:', admin.email);

  // Create sample users
  const userPassword = await bcrypt.hash('password123', 10);
  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: 'john@example.com' },
      update: {},
      create: {
        email: 'john@example.com',
        password: userPassword,
        firstName: 'John',
        lastName: 'Doe',
        isVerified: true,
      },
    }),
    prisma.user.upsert({
      where: { email: 'jane@example.com' },
      update: {},
      create: {
        email: 'jane@example.com',
        password: userPassword,
        firstName: 'Jane',
        lastName: 'Smith',
        isVerified: true,
      },
    }),
  ]);
  console.log('Created users');

  // Create impact stats
  const impactStats = [
    { label: 'Lives Impacted', value: 50000, icon: 'users', order: 1 },
    { label: 'Communities Served', value: 250, icon: 'building', order: 2 },
    { label: 'Volunteers', value: 1500, icon: 'heart', order: 3 },
    { label: 'Countries', value: 45, icon: 'globe', order: 4 },
  ];

  for (const stat of impactStats) {
    await prisma.impactStat.upsert({
      where: { id: stat.label.toLowerCase().replace(' ', '-') },
      update: stat,
      create: { ...stat, id: stat.label.toLowerCase().replace(' ', '-') },
    });
  }
  console.log('Created impact stats');

  // Create board members
  const boardMembers = [
    {
      name: 'Dr. Sarah Mitchell',
      title: 'Executive Director',
      bio: 'Dr. Mitchell has over 20 years of experience in nonprofit leadership and has dedicated her life to improving communities around the world.',
      photo: '/images/board/sarah-mitchell.jpg',
      order: 1,
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      email: 'sarah@charityplatform.org',
    },
    {
      name: 'Michael Chen',
      title: 'Board Chair',
      bio: 'Michael is a successful entrepreneur and philanthropist who has been supporting charitable causes for over 15 years.',
      photo: '/images/board/michael-chen.jpg',
      order: 2,
      linkedin: 'https://linkedin.com',
      email: 'michael@charityplatform.org',
    },
    {
      name: 'Dr. Emily Rodriguez',
      title: 'Vice Chair',
      bio: 'A renowned economist and development expert, Dr. Rodriguez brings valuable insights to our strategic planning.',
      photo: '/images/board/emily-rodriguez.jpg',
      order: 3,
      linkedin: 'https://linkedin.com',
      email: 'emily@charityplatform.org',
    },
    {
      name: 'James Wilson',
      title: 'Treasurer',
      bio: 'James is a CPA with extensive experience in financial management for nonprofit organizations.',
      photo: '/images/board/james-wilson.jpg',
      order: 4,
      linkedin: 'https://linkedin.com',
      email: 'james@charityplatform.org',
    },
    {
      name: 'Amara Johnson',
      title: 'Secretary',
      bio: 'Amara is a legal expert specializing in nonprofit law and corporate governance.',
      photo: '/images/board/amara-johnson.jpg',
      order: 5,
      linkedin: 'https://linkedin.com',
      email: 'amara@charityplatform.org',
    },
  ];

  for (const member of boardMembers) {
    await prisma.boardMember.upsert({
      where: { id: member.name.toLowerCase().replace(/[^a-z0-9]/g, '-') },
      update: member,
      create: { ...member, id: member.name.toLowerCase().replace(/[^a-z0-9]/g, '-') },
    });
  }
  console.log('Created board members');

  // Create campaigns
  const campaigns = [
    {
      title: 'Clean Water Initiative',
      slug: 'clean-water-initiative',
      description: `Our Clean Water Initiative aims to provide access to clean, safe drinking water to communities in developing countries. 

Every dollar counts towards building wells, installing water filtration systems, and training local communities on water management.

**Why This Matters:**
- 2.2 billion people lack access to safely managed drinking water
- Water-related diseases kill 485,000 children under 5 each year
- Clean water enables education (especially for girls) and economic development

**Our Approach:**
1. Conduct thorough assessments of community needs
2. Partner with local organizations and governments
3. Implement sustainable water solutions
4. Train local communities for long-term maintenance
5. Monitor and evaluate impact regularly

Join us in bringing the gift of clean water to those who need it most.`,
      shortDescription: 'Bringing clean, safe drinking water to communities in need',
      goal: 100000,
      raised: 45678.50,
      category: 'Water & Sanitation',
      featured: true,
      status: 'ACTIVE',
      location: 'Sub-Saharan Africa',
      heroImage: '/images/campaigns/clean-water.jpg',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2025-12-31'),
    },
    {
      title: 'Education for All',
      slug: 'education-for-all',
      description: `Education is the foundation of sustainable development. Our Education for All program provides school supplies, scholarships, and educational infrastructure to children in underserved communities.

**Program Components:**
- Scholarship programs for bright students from low-income families
- School supply distribution (books, uniforms, technology)
- Teacher training and support
- School infrastructure improvement
- After-school tutoring and mentorship

**Impact:**
- Over 10,000 children supported annually
- 95% of scholarship recipients complete their education
- 50 schools renovated and equipped

Together, we can give every child the gift of education.`,
      shortDescription: 'Providing education opportunities to children worldwide',
      goal: 75000,
      raised: 32450.00,
      category: 'Education',
      featured: true,
      status: 'ACTIVE',
      location: 'Southeast Asia & Latin America',
      heroImage: '/images/campaigns/education.jpg',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2025-12-31'),
    },
    {
      title: 'Healthcare Access Program',
      slug: 'healthcare-access-program',
      description: `Quality healthcare should be a right, not a privilege. Our Healthcare Access Program brings essential medical services to remote and underserved communities.

**What We Provide:**
- Mobile health clinics
- Vaccination drives
- Maternal and child health services
- Basic medical treatments
- Health education and prevention programs

**Our Reach:**
- 100+ mobile clinic visits per month
- 50,000+ patients served annually
- 15 remote communities with regular access to healthcare

Your donation helps save lives and improve community health outcomes.`,
      shortDescription: 'Bringing essential healthcare to remote communities',
      goal: 150000,
      raised: 89000.25,
      category: 'Healthcare',
      featured: true,
      status: 'ACTIVE',
      location: 'Rural Areas Worldwide',
      heroImage: '/images/campaigns/healthcare.jpg',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2025-12-31'),
    },
    {
      title: 'Emergency Relief Fund',
      slug: 'emergency-relief-fund',
      description: `When disasters strike, immediate action saves lives. Our Emergency Relief Fund enables rapid response to natural disasters, conflicts, and other crises around the world.

**How We Respond:**
- Pre-positioned emergency supplies
- Rapid assessment and deployment teams
- Collaboration with local partners
- Long-term recovery support
- Refugee and displacement assistance

**Recent Responses:**
- Hurricane relief in Central America
- Earthquake response in Turkey
- Flood relief in Pakistan
- Conflict humanitarian aid in Ukraine

Be ready to help when disaster strikes.`,
      shortDescription: 'Rapid response to disasters and crises worldwide',
      goal: 200000,
      raised: 123456.78,
      category: 'Emergency Relief',
      featured: true,
      status: 'ACTIVE',
      location: 'Global',
      heroImage: '/images/campaigns/emergency.jpg',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2025-12-31'),
    },
    {
      title: 'Sustainable Agriculture Project',
      slug: 'sustainable-agriculture-project',
      description: `Empowering communities with sustainable farming practices to achieve food security and economic independence.

**Program Features:**
- Training in sustainable farming techniques
- Distribution of seeds and agricultural tools
- Climate-resilient crop development
- Farmer cooperatives and market access
- Soil restoration and water management

**Goals:**
- 10,000 farmers trained
- 50,000 acres of sustainable farmland
- 30% increase in crop yields
- Carbon footprint reduction

Support sustainable agriculture for a food-secure future.`,
      shortDescription: 'Empowering farmers with sustainable practices',
      goal: 50000,
      raised: 23456.00,
      category: 'Agriculture',
      featured: false,
      status: 'ACTIVE',
      location: 'Africa & South America',
      heroImage: '/images/campaigns/agriculture.jpg',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2025-12-31'),
    },
  ];

  for (const campaign of campaigns) {
    await prisma.campaign.upsert({
      where: { slug: campaign.slug },
      update: campaign,
      create: campaign,
    });
  }
  console.log('Created campaigns');

  // Create donations
  const waterCampaign = await prisma.campaign.findUnique({ where: { slug: 'clean-water-initiative' } });
  const educationCampaign = await prisma.campaign.findUnique({ where: { slug: 'education-for-all' } });
  const healthcareCampaign = await prisma.campaign.findUnique({ where: { slug: 'healthcare-access-program' } });

  const donations = [
    {
      userId: users[0].id,
      campaignId: waterCampaign.id,
      amount: 500,
      paymentMethod: 'STRIPE',
      status: 'COMPLETED',
      isAnonymous: false,
      message: 'Happy to support clean water for everyone!',
    },
    {
      userId: users[1].id,
      campaignId: educationCampaign.id,
      amount: 250,
      paymentMethod: 'PAYPAL',
      status: 'COMPLETED',
      isAnonymous: false,
      message: 'Education changes lives!',
    },
    {
      userId: users[0].id,
      campaignId: healthcareCampaign.id,
      amount: 1000,
      paymentMethod: 'STRIPE',
      status: 'COMPLETED',
      isAnonymous: false,
      message: 'Healthcare is a basic right.',
    },
    {
      userId: null,
      campaignId: waterCampaign.id,
      amount: 100,
      paymentMethod: 'BITCOIN',
      status: 'COMPLETED',
      isAnonymous: true,
      message: null,
    },
    {
      userId: users[1].id,
      campaignId: waterCampaign.id,
      amount: 750,
      paymentMethod: 'STRIPE',
      status: 'COMPLETED',
      isAnonymous: false,
      message: 'Every drop counts!',
    },
  ];

  for (const donation of donations) {
    await prisma.donation.create({ data: donation });
  }
  console.log('Created donations');

  // Create testimonials
  const testimonials = [
    {
      userId: users[0].id,
      name: 'John Doe',
      role: 'Regular Donor',
      content: 'I have been supporting this charity for over 3 years now. The transparency and impact reports make me confident that my donations are making a real difference. Highly recommend!',
      rating: 5,
      isApproved: true,
      isFeatured: true,
    },
    {
      userId: users[1].id,
      name: 'Jane Smith',
      role: 'Monthly Supporter',
      content: 'The monthly giving program is fantastic. I love getting updates about how my contributions are helping. The team is always responsive and grateful.',
      rating: 5,
      isApproved: true,
      isFeatured: true,
    },
    {
      name: 'Maria Garcia',
      role: 'Community Leader',
      content: 'Thanks to the Clean Water Initiative, our village now has access to clean water. Our children are healthier and can attend school regularly. Thank you for changing our lives!',
      rating: 5,
      isApproved: true,
      isFeatured: true,
    },
    {
      name: 'Robert Chen',
      role: 'Volunteer',
      content: 'I have volunteered with this organization on three service trips. The work they do is incredible, and the local communities truly benefit. Proud to be part of this mission.',
      rating: 5,
      isApproved: true,
      isFeatured: false,
    },
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({ data: testimonial });
  }
  console.log('Created testimonials');

  // Create crypto wallets
  const wallets = [
    {
      type: 'ETHEREUM',
      address: '0x742d35Cc6634C0532925a3b844Bc9e7595f7e1E1',
      network: 'mainnet',
      balance: 2.5,
      isActive: true,
    },
    {
      type: 'BITCOIN',
      address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
      network: 'mainnet',
      balance: 0.75,
      isActive: true,
    },
  ];

  for (const wallet of wallets) {
    await prisma.wallet.create({ data: wallet });
  }
  console.log('Created wallets');

  // Create site settings
  const settings = [
    { key: 'siteName', value: 'Charity Platform', description: 'Website name' },
    { key: 'siteDescription', value: 'Making a difference, one donation at a time', description: 'Site tagline' },
    { key: 'contactEmail', value: 'contact@charityplatform.org', description: 'Contact email' },
    { key: 'contactPhone', value: '+1 (555) 123-4567', description: 'Contact phone' },
    { key: 'address', value: '123 Charity Lane, New York, NY 10001', description: 'Organization address' },
    { key: 'facebook', value: 'https://facebook.com/charityplatform', description: 'Facebook URL' },
    { key: 'twitter', value: 'https://twitter.com/charityplatform', description: 'Twitter URL' },
    { key: 'instagram', value: 'https://instagram.com/charityplatform', description: 'Instagram URL' },
    { key: 'linkedin', value: 'https://linkedin.com/company/charityplatform', description: 'LinkedIn URL' },
    { key: 'currency', value: 'USD', description: 'Default currency' },
    { key: 'minimumDonation', value: '1', description: 'Minimum donation amount' },
    { key: 'taxId', value: '12-3456789', description: 'Tax ID for receipts' },
  ];

  for (const setting of settings) {
    await prisma.siteSettings.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }
  console.log('Created site settings');

  // Create sample reports
  const reports = [
    {
      title: 'Annual Report 2023',
      type: 'ANNUAL',
      description: 'Comprehensive overview of our activities, finances, and impact in 2023.',
      fileUrl: '/reports/annual-report-2023.pdf',
      fiscalYear: 2023,
      adminId: admin.id,
    },
    {
      title: 'Q4 2023 Financial Statement',
      type: 'QUARTERLY',
      description: 'Detailed financial report for the fourth quarter of 2023.',
      fileUrl: '/reports/q4-2023-financial.pdf',
      fiscalYear: 2023,
      quarter: 4,
      adminId: admin.id,
    },
    {
      title: 'Impact Report 2023',
      type: 'IMPACT',
      description: 'Measuring the real-world impact of our programs and initiatives.',
      fileUrl: '/reports/impact-report-2023.pdf',
      fiscalYear: 2023,
      adminId: admin.id,
    },
  ];

  for (const report of reports) {
    await prisma.report.create({ data: report });
  }
  console.log('Created reports');

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
