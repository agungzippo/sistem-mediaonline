"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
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
    const passwordHash = '$2b$10$EpRnTzVlqHNP0.fUbXUwSO90o/lq9r.e7nC.e8y/i';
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
//# sourceMappingURL=seed.js.map