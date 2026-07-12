import { PrismaClient } from "@prisma/client";

const logLevels =
  process.env.NODE_ENV === "production"
    ? ["error", "warn"]
    : ["query", "info", "warn", "error"];



const globalForPrisma = globalThis;

if (!globalForPrisma.__prisma) {
  globalForPrisma.__prisma = new PrismaClient({
    log: logLevels,
    errorFormat: process.env.NODE_ENV === "production" ? "minimal" : "pretty",
  });
}

const prisma = globalForPrisma.__prisma;


export const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("Database connected successfully");

    
    await prisma.assetTagCounter.upsert({
      where: { id: 1 },
      update: {},
      create: { id: 1, counter: 0 },
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    
    process.exit(1);
  }
};


export const disconnectDB = async () => {
  await prisma.$disconnect();
  console.log(" Database disconnected");
};

export default prisma;