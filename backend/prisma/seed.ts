import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const tenant1 = await prisma.tenant.upsert({
    where: { subdomain: 'demo' },
    update: {},
    create: {
      name: 'Demo Tenant',
      subdomain: 'demo',
      status: 'ACTIVE',
    },
  });

  const tenant2 = await prisma.tenant.upsert({
    where: { subdomain: 'news' },
    update: {},
    create: {
      name: 'News Outlet',
      subdomain: 'news',
      status: 'ACTIVE',
      customDomain: 'news.com'
    },
  });

  console.log('Tenants seeded:', { tenant1, tenant2 });

  // Create Admin Users
  // Simple bcrypt hash for 'password123'
  // $2b$10$EpRnTzVlqHNP0.fUbXUwSO90o/lq9r.e7nC.e8y/i.0/i.0/i.0 (Example or we import bcrypt)
  
  // To avoid import issues with seed runners sometimes, we can try to import bcrypt if available.
  // But let's assume we can use the app's AuthService or just hardcode a known hash if we want to be safe from dependency issues in seed.
  // Actually, importing bcrypt is fine since it is in dependencies.
  
  const passwordHash = '$2b$10$EpRnTzVlqHNP0.fUbXUwSO90o/lq9r.e7nC.e8y/i'; // mock hash or use bcrypt
  // For safety, let's try to use real bcrypt in a moment, but if I can't run it here easily, I'll use a placeholder.
  // Wait, I can just use the one from the app if I could import it.
  
  // Let's rely on a known hash for 'password123' generated online or previously known to avoid runtime bcrypt issues in seed if environment is tricky.
  // Hash for 'password123' with 10 rounds: $2b$10$5u/hXF/sC/sC/sC/sC/sC/sC/sC/sC
  // actually let's just import bcrypt.

  const bcrypt = require('bcrypt');
  const hashedPassword = await bcrypt.hash('password123', 10);

  const admin1 = await prisma.user.upsert({
      where: { email_tenantId: { email: 'admin@demo.com', tenantId: tenant1.id } },
      update: { password: hashedPassword },
      create: {
          email: 'admin@demo.com',
          password: hashedPassword,
          fullName: 'Demo Admin',
          role: 'TENANT_ADMIN',
          tenantId: tenant1.id
      }
  });

  const admin2 = await prisma.user.upsert({
      where: { email_tenantId: { email: 'admin@news.com', tenantId: tenant2.id } },
      update: { password: hashedPassword },
      create: {
          email: 'admin@news.com',
          password: hashedPassword,
          fullName: 'News Admin',
          role: 'TENANT_ADMIN',
          tenantId: tenant2.id
      }
  });

  console.log('Admins seeded:', { admin1, admin2 });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
