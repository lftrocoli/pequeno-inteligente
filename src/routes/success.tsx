import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { trackPurchase } from "@/lib/tracking";

export const Route = createFileRoute("/success")({
  head: () => ({
    meta: [
      { title: "Compra confirmada — Pequeno Inteligente" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SuccessPage,
});

function SuccessPage() {
  useEffect(() => {
    const url = typeof window !== "undefined" ? new URL(window.location.href) : null;
    const value = Number(url?.searchParams.get("value") ?? 29.9);
    const currency = url?.searchParams.get("currency") ?? "BRL";
    const orderId = url?.searchParams.get("order_id") ?? undefined;
    trackPurchase({
      content_name: "Kit Pequeno Inteligente",
      content_type: "product",
      value,
      currency,
      ...(orderId ? { order_id: orderId } : {}),
    });
  }, []);

  return (
    <main className="min-h-screen bg-hero px-5 py-16 text-center">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-card">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-500 text-3xl text-white">
          ✓
        </div>
        <h1 className="mt-4 text-2xl font-black text-foreground">Compra confirmada!</h1>
        <p className="mt-3 text-sm text-foreground/80">
          Você receberá o acesso ao Kit Pequeno Inteligente no seu e-mail em instantes.
        </p>
      </div>
    </main>
  );
}
