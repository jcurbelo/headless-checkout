import { NextResponse } from "next/server";

const CROSSMINT_API_KEY = process.env.NEXT_PUBLIC_CROSSMINT_API_KEY ?? "";
const CROSSMINT_API_BASE = "https://staging.crossmint.com/api/2022-06-09";
const COLLECTION_ID = process.env.NEXT_PUBLIC_CROSSMINT_COLLECTION_ID ?? "";

export async function POST() {
  if (!CROSSMINT_API_KEY) {
    return NextResponse.json(
      { error: "NEXT_PUBLIC_CROSSMINT_API_KEY is not set" },
      { status: 500 },
    );
  }

  if (!COLLECTION_ID) {
    return NextResponse.json(
      { error: "NEXT_PUBLIC_CROSSMINT_COLLECTION_ID is not set" },
      { status: 500 },
    );
  }

  const res = await fetch(`${CROSSMINT_API_BASE}/orders`, {
    method: "POST",
    headers: {
      "x-api-key": CROSSMINT_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      payment: {
        method: "card",
        currency: "usd",
        receiptEmail: "test@crossmint.com",
      },
      lineItems: {
        collectionLocator: `crossmint:${COLLECTION_ID}`,
        callData: { totalPrice: "0.001", quantity: 1 },
      },
      recipient: {
        walletAddress: "0xa064b2E2B6f9CEaC2c60a81369aeC35C0FBe467F",
      },
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json(
      { error: data?.message ?? "Failed to create order", details: data },
      { status: res.status },
    );
  }

  const orderId: string = data.order?.orderId;
  const clientSecret: string = data.clientSecret;

  if (!orderId || !clientSecret) {
    return NextResponse.json(
      { error: "Unexpected response shape from Crossmint", details: data },
      { status: 500 },
    );
  }

  return NextResponse.json({ orderId, clientSecret });
}
