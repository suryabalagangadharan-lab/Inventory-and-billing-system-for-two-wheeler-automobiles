import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";

async function createAdmin() {
  const existing = await prisma.user.findUnique({
    where: { username: "admin" },
  });

  if (existing) {
    console.log("Admin already exists");
    return;
  }

  const hash = await bcrypt.hash("admin123", 10);

  await prisma.user.create({
    data: {
      name: "Admin",
      username: "admin",
      passwordHash: hash,
      role: "admin",
    },
  });

  console.log("Admin created");
}

createAdmin()
  .catch(console.error)
  .finally(() => process.exit());