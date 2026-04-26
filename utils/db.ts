import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const prismaClientSingleton = () => {
    // Prefer DATABASE_URL (pooler, port 6543) and strip pgbouncer=true for the pg driver
    const url = (process.env.DATABASE_URL || process.env.DIRECT_URL || '').replace('?pgbouncer=true', '').replace('&pgbouncer=true', '')
    console.log(`[Prisma] Connecting to: ${url.split('@')[1]}`);
    
    const pool = new Pool({ 
        connectionString: url,
        ssl: { rejectUnauthorized: false }
    });
    const adapter = new PrismaPg(pool);
    return new PrismaClient({ adapter });
};

type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>;

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClientSingleton | undefined;
};

const prisma = globalForPrisma.prisma ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;