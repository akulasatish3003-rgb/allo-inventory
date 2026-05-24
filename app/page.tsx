"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [products, setProducts] =
    useState<any[]>([]);

  async function loadProducts() {

    try {

      const res = await fetch(
        "/backend/products"
      );

      const data =
        await res.json();

      setProducts(data);

    } catch (error) {

      console.log(error);

      alert(
        "Failed to load products"
      );
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function reserveProduct(
    productId: string,
    warehouseId: string
  ) {

    await fetch(
      "/backend/reserve",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          productId,
          warehouseId,
        }),
      }
    );

    loadProducts();
  }

  async function releaseProduct(
    productId: string,
    warehouseId: string
  ) {

    await fetch(
      "/backend/release",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          productId,
          warehouseId,
        }),
      }
    );

    loadProducts();
  }

  return (

    <main
      style={{
        padding: "40px",
        backgroundColor: "black",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Arial",
      }}
    >

      <h1
        style={{
          fontSize: "48px",
          marginBottom: "40px",
        }}
      >
        Inventory Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gap: "20px",
        }}
      >

        {products.map((item) => (

          <div
            key={item.id}

            style={{
              border:
                "1px solid #444",

              padding: "25px",

              borderRadius:
                "15px",

              backgroundColor:
                "#111",
            }}
          >

            <h2
              style={{
                fontSize: "32px",
              }}
            >
              {item.productName}
            </h2>

            <p>
              Warehouse:
              {" "}
              {item.warehouseName}
            </p>

            <p>
              Total Stock:
              {" "}
              {item.totalStock}
            </p>

            <p>
              Reserved Stock:
              {" "}
              {item.reservedStock}
            </p>

            <p>
              Available Stock:
              {" "}
              {item.availableStock}
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "20px",
              }}
            >

              <button
                onClick={() =>
                  reserveProduct(
                    item.productId,
                    item.warehouseId
                  )
                }

                style={{
                  padding:
                    "10px 20px",

                  backgroundColor:
                    "blue",

                  color: "white",

                  border: "none",

                  borderRadius:
                    "10px",

                  cursor:
                    "pointer",
                }}
              >
                Reserve
              </button>

              <button
                onClick={() =>
                  releaseProduct(
                    item.productId,
                    item.warehouseId
                  )
                }

                style={{
                  padding:
                    "10px 20px",

                  backgroundColor:
                    "red",

                  color: "white",

                  border: "none",

                  borderRadius:
                    "10px",

                  cursor:
                    "pointer",
                }}
              >
                Release
              </button>

            </div>

          </div>
        ))}

      </div>

    </main>
  );
}