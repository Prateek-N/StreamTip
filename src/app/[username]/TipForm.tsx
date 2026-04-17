"use client";

import { useState } from "react";
import { DollarSign, MessageSquare, User, Zap } from "lucide-react";

export default function TipForm({ username }: { username: string }) {
  const [amount, setAmount] = useState<number>(100);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const predefinedAmounts = [50, 100, 500, 1000];

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch("/api/tips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, username, name, message }),
      });
      
      const data = await res.json();
      
      if (data.error) {
        alert(data.error);
        return;
      }

      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
        alert("Failed to load Razorpay SDK. Please check your connection.");
        return;
      }

      const options = {
        key: data.keyId, // "mock_key" if env is not set
        amount: data.amount,
        currency: "INR",
        name: "StreamTip India",
        description: `Tip to ${username}`,
        order_id: data.orderId,
        handler: function (response: any) {
          alert(`Success! Payment ID: ${response.razorpay_payment_id}`);
          // Next step would be fetching the status, but webhook handles the real DB update and Alert
        },
        prefill: {
          name: name || "Anonymous",
        },
        theme: {
          color: "#10b981", // stream-green
        },
      };

      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card p-8 w-full max-w-md mx-auto mt-12 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-stream-green/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
      
      <div className="text-center mb-8 relative z-10">
        <div className="w-24 h-24 bg-stream-card border-2 border-stream-green mx-auto rounded-full mb-4 flex items-center justify-center font-bold text-3xl shadow-[0_0_15px_rgba(16,185,129,0.3)]">
          {username.charAt(0).toUpperCase()}
        </div>
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Support @{username}
        </h1>
        <p className="text-sm text-gray-400 mt-2 flex items-center justify-center gap-1">
          <Zap className="w-4 h-4 text-stream-green" /> 100% of tips go to the creator!
        </p>
      </div>

      <form onSubmit={handlePayment} className="space-y-6 relative z-10">
        {/* Amount Selection */}
        <div>
          <label className="block text-sm font-medium mb-3 text-gray-300">Select Amount (₹)</label>
          <div className="grid grid-cols-4 gap-3 mb-4">
            {predefinedAmounts.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setAmount(amt)}
                className={`py-2 rounded-xl border transition-all duration-200 ${
                  amount === amt
                    ? "border-stream-green bg-stream-green/10 text-stream-green font-bold shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                    : "border-stream-border bg-black/30 text-gray-400 hover:border-gray-500"
                }`}
              >
                ₹{amt}
              </button>
            ))}
          </div>
          <div className="relative">
            <span className="absolute left-4 top-3.5 text-gray-400">₹</span>
            <input
              type="number"
              min="1"
              required
              value={amount || ""}
              onChange={(e) => setAmount(Number(e.target.value))}
              placeholder="Custom Amount..."
              className="glass-input w-full pl-8"
            />
          </div>
        </div>

        {/* Name Input */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-300">Your Name</label>
          <div className="relative">
            <User className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Anonymous Viewer"
              className="glass-input w-full pl-12"
            />
          </div>
        </div>

        {/* Message Input */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-300">Message (Triggers Alert)</label>
          <div className="relative">
            <MessageSquare className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Keep up the great stream!"
              className="glass-input w-full pl-12 py-3 resize-none"
            />
          </div>
        </div>

        {/* Pay Button */}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2 mt-4"
        >
          {loading ? (
            <span className="animate-pulse">Processing...</span>
          ) : (
            <>
              <DollarSign className="w-5 h-5" />
              Pay ₹{amount} with UPI
            </>
          )}
        </button>
      </form>
    </div>
  );
}
