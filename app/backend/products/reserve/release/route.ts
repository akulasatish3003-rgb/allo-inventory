import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
  request: Request
) {

  try {

    const body =
      await request.json();

    const {
      productId,
      warehouseId,
    } = body;

    const inventory =
      await prisma.inventory.findFirst({
        where: {
          productId,
          warehouseId,
        },
      });

    if (!inventory) {

      return NextResponse.json({
        success: false,
        error: "Inventory not found",
      });
    }

    if (
      inventory.availableStock <= 0
    ) {

      return NextResponse.json({
        success: false,
        error: "Out of stock",
      });
    }

    await prisma.inventory.update({

      where: {
        id: inventory.id,
      },

      data: {

        reservedStock: {
          increment: 1,
        },

        availableStock: {
          decrement: 1,
        },
      },
    });

    return NextResponse.json({
      success: true,
    });

  } catch (error) {

    console.log(
      "RESERVE ERROR:",
      error
    );

    return NextResponse.json({
      success: false,
      error: "Something went wrong",
    });
  }
}