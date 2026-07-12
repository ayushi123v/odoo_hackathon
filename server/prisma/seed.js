import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding AssetFlow demo data...");

  const adminHash = await bcrypt.hash("Admin@1234", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@assetflow.com" },
    update: {},
    create: {
      name: "System Admin",
      email: "admin@assetflow.com",
      passwordHash: adminHash,
      role: "ADMIN",
      status: "ACTIVE",
    },
  });
  console.log("✅ Admin created:", admin.email);

  const itDept = await prisma.department.upsert({
    where: { name: "IT Department" },
    update: {},
    create: {
      name: "IT Department",
      description: "Information Technology",
      status: "ACTIVE",
    },
  });
  console.log("✅ Department created:", itDept.name);

  const electronics = await prisma.assetCategory.upsert({
    where: { name: "Electronics" },
    update: {},
    create: {
      name: "Electronics",
      description: "Laptops, monitors, peripherals",
      customFields: { warrantyPeriod: "months", voltage: "string" },
    },
  });

  const furniture = await prisma.assetCategory.upsert({
    where: { name: "Furniture" },
    update: {},
    create: {
      name: "Furniture",
      description: "Desks, chairs, cabinets",
    },
  });

  const vehicles = await prisma.assetCategory.upsert({
    where: { name: "Vehicles" },
    update: {},
    create: {
      name: "Vehicles",
      description: "Company cars and vans",
    },
  });
  console.log("✅ Categories created");

  const managerHash = await bcrypt.hash("Manager@1234", 12);
  const manager = await prisma.user.upsert({
    where: { email: "manager@assetflow.com" },
    update: {},
    create: {
      name: "Asset Manager",
      email: "manager@assetflow.com",
      passwordHash: managerHash,
      role: "ASSET_MANAGER",
      departmentId: itDept.id,
      status: "ACTIVE",
    },
  });
  console.log("✅ Asset Manager created:", manager.email);

  const headHash = await bcrypt.hash("Head@1234", 12);
  const deptHead = await prisma.user.upsert({
    where: { email: "head@assetflow.com" },
    update: {},
    create: {
      name: "Department Head",
      email: "head@assetflow.com",
      passwordHash: headHash,
      role: "DEPARTMENT_HEAD",
      departmentId: itDept.id,
      status: "ACTIVE",
    },
  });

  await prisma.department.update({
    where: { id: itDept.id },
    data: { headId: deptHead.id },
  });
  console.log("✅ Department Head created:", deptHead.email);

  const empHash = await bcrypt.hash("Employee@1234", 12);
  const employee = await prisma.user.upsert({
    where: { email: "employee@assetflow.com" },
    update: {},
    create: {
      name: "John Employee",
      email: "employee@assetflow.com",
      passwordHash: empHash,
      role: "EMPLOYEE",
      departmentId: itDept.id,
      status: "ACTIVE",
    },
  });
  console.log("✅ Employee created:", employee.email);

  await prisma.assetTagCounter.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, counter: 0 },
  });

  const laptop = await prisma.asset.upsert({
    where: { assetTag: "AF-0001" },
    update: {},
    create: {
      assetTag: "AF-0001",
      name: "Dell Laptop XPS 15",
      categoryId: electronics.id,
      serialNumber: "DL-XPS-2024-001",
      status: "AVAILABLE",
      condition: "NEW",
      location: "IT Storage Room",
      acquisitionDate: new Date("2024-01-15"),
      acquisitionCost: 85000,
      isBookable: false,
      notes: "Primary development laptop",
    },
  });

  const conferenceRoom = await prisma.asset.upsert({
    where: { assetTag: "AF-0002" },
    update: {},
    create: {
      assetTag: "AF-0002",
      name: "Conference Room B2",
      categoryId: furniture.id,
      status: "AVAILABLE",
      condition: "GOOD",
      location: "Floor 2",
      isBookable: true,
      notes: "Seats 10 people, projector included",
    },
  });

  await prisma.assetTagCounter.update({
    where: { id: 1 },
    data: { counter: 2 },
  });

  console.log("✅ Sample assets created");

  console.log(`
🎉 Seed complete! Demo accounts:
───────────────────────────────────────────────────────────
Role             Email                      Password
───────────────────────────────────────────────────────────
Admin            admin@assetflow.com        Admin@1234
Asset Manager    manager@assetflow.com      Manager@1234
Department Head  head@assetflow.com         Head@1234
Employee         employee@assetflow.com     Employee@1234
───────────────────────────────────────────────────────────
  `);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });