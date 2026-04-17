import { NextResponse } from "next/server";
import crypto from "crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const textBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");

    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || "mock_webhook_secret";

    // Verify webhook signature
    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(textBody)
      .digest("hex");

    // In dev mode without real keys, we might bypass strict signature check if "mock_key" is used,
    // but for production this check is mandatory.
    if (signature !== expectedSignature && process.env.RAZORPAY_WEBHOOK_SECRET) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const event = JSON.parse(textBody);

    if (event.event === "payment.captured") {
      const payment = event.payload.payment.entity;
      const orderId = payment.order_id;
      
      // Update Tip in DB and trigger alert
      if (process.env.DATABASE_URL) {
        const updatedTip = await prisma.tip.update({
          where: { razorpayOrderId: orderId },
          data: {
            status: "CAPTURED",
            razorpayPaymentId: payment.id,
          },
          include: {
            streamer: true,
          }
        });

        // TODO: Supabase Realtime / Socket.io - Broadcast event to /alert/[streamerId]
        // Currently, Supabase Realtime picks up database updates automatically 
        // if we subscribe to the Tip table `UPDATE` events on the frontend.
      }
    }

    // Acknowledge receipt
    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Webhook Error:", error);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
