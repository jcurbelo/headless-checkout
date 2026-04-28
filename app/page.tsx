"use client";

import { useEffect, useState } from "react";
import { CrossmintEmbeddedCheckout } from "@crossmint/client-sdk-react-ui";
import { embeddedCheckoutAppearance } from "@/lib/appearance";

type OrderState =
  | { status: "loading" }
  | { status: "ready"; orderId: string; clientSecret: string }
  | { status: "error"; message: string };

export default function Home() {
  const [order, setOrder] = useState<OrderState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    async function createOrder() {
      try {
        const res = await fetch("/api/orders", { method: "POST" });
        const data = await res.json();

        if (cancelled) return;

        if (!res.ok) {
          setOrder({
            status: "error",
            message: data?.error ?? `HTTP ${res.status}`,
          });
          return;
        }

        setOrder({
          status: "ready",
          orderId: data.orderId,
          clientSecret: data.clientSecret,
        });
      } catch (err) {
        if (cancelled) return;
        setOrder({
          status: "error",
          message: err instanceof Error ? err.message : "Unknown error",
        });
      }
    }

    createOrder();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      {order.status === "loading" && (
        <div className="text-white text-sm opacity-60">Creating order...</div>
      )}

      {order.status === "error" && (
        <div className="bg-neutral-900 border border-red-800 rounded-xl p-6 max-w-md w-full text-center">
          <p className="text-red-400 font-semibold mb-1">Order creation failed</p>
          <p className="text-neutral-400 text-sm font-mono">{order.message}</p>
        </div>
      )}

      {order.status === "ready" && (
        <div className="crossmint-checkout-wrapper bg-neutral-900 p-6 rounded-xl max-w-md w-full">
          <CrossmintEmbeddedCheckout
            orderId={order.orderId}
            clientSecret={order.clientSecret}
            appearance={embeddedCheckoutAppearance}
            payment={{
              fiat: {
                enabled: true,
                allowedMethods: { card: true, applePay: false, googlePay: false },
              },
              crypto: { enabled: false },
              receiptEmail: "test@crossmint.com",
            }}
          />
        </div>
      )}
    </div>
  );
}
