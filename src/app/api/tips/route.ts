import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, username, message, name } = body;

    if (!amount || !username) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 1. Resolve streamer ID from username
    let streamerId = "mock_streamer_id";
    if (process.env.DATABASE_URL) {
      const streamer = await prisma.user.findUnique({
        where: { username },
      });
      if (!streamer) {
        return NextResponse.json({ error: "Streamer not found" }, { status: 404 });
      }
      streamerId = streamer.id;
    }

    // Amount is in rupees. Razorpay accepts paise.
    const amountPaise = amount * 100;
    const platformFeePaise = Math.round(amountPaise * 0.05); // 5% fee

    // 2. Create Razorpay Order
    let orderId = `order_mock_${Date.now()}`;
    
    if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
      const razorpay = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
      });

      const orderOptions = {
        amount: amountPaise,
        currency: "INR",
        receipt: `receipt_${Date.now()}`,
      };

      const order = await razorpay.orders.create(orderOptions);
      orderId = order.id;
    }

    // 3. Save pending tip to DB
    if (process.env.DATABASE_URL) {
      await prisma.tip.create({
        data: {
          razorpayOrderId: orderId,
          streamerId,
          amountPaise,
          platformFeePaise,
          tipperName: name || "Anonymous Viewer",
          message,
        }
      });
    }

    return NextResponse.json({ orderId, amount: amountPaise, keyId: process.env.RAZORPAY_KEY_ID || "mock_key" });
  } catch (error) {
    console.error("Razorpay Error:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
