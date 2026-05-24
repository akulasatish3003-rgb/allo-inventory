import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {

  try {

    const inventory =
      await prisma.inventory.findMany({

        include: {
          product: true,
          warehouse: true,
        },

      });

    const formattedData =
      inventory.map((item) => ({

        id: item.id,

        productId:
          item.productId,

        warehouseId:
          item.warehouseId,

        productName:
          item.product.name,

        warehouseName:
          item.warehouse.name,

        totalStock:
          item.totalStock,

        reservedStock:
          item.reservedStock,

        availableStock:
          item.availableStock,

      }));

    return NextResponse.json(
      formattedData
    );

  } catch (error) {

    console.log(
      "PRODUCT FETCH ERROR:",
      error
    );

    return NextResponse.json(
      []
    );
  }
}