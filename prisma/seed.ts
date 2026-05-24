import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

  console.log(
    "Starting seed..."
  );

  await prisma.inventory.deleteMany();
  await prisma.product.deleteMany();
  await prisma.warehouse.deleteMany();

  const iphone =
    await prisma.product.create({
      data: {
        name: "iPhone 15",
      },
    });

  const samsung =
    await prisma.product.create({
      data: {
        name: "Samsung S24",
      },
    });

  const chennai =
    await prisma.warehouse.create({
      data: {
        name: "Chennai Warehouse",
      },
    });

  const bangalore =
    await prisma.warehouse.create({
      data: {
        name: "Bangalore Warehouse",
      },
    });

  await prisma.inventory.createMany({

    data: [

      {
        productId: iphone.id,
        warehouseId: chennai.id,

        totalStock: 10,
        reservedStock: 0,
        availableStock: 10,
      },

      {
        productId: samsung.id,
        warehouseId: bangalore.id,

        totalStock: 5,
        reservedStock: 0,
        availableStock: 5,
      },
    ],
  });

  console.log(
    "Seed data inserted successfully"
  );
}

main()
  .catch((e) => {

    console.error(
      "ERROR:",
      e
    );
  })
  .finally(async () => {

    await prisma.$disconnect();
  });