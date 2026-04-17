"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { DollarSign } from "lucide-react";

interface InitialProps {
  streamerId: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
}

export default function AlertBox({ streamerId, supabaseUrl, supabaseAnonKey }: InitialProps) {
  const [activeAlert, setActiveAlert] = useState<{ name: string; amount: number; message: string } | null>(null);

  useEffect(() => {
    // Only connect if we have a real supabase URL
    if (!supabaseUrl || !supabaseAnonKey) {
      console.warn("Realtime Disabled: Missing Supabase credentials in ENV.");
      // Demo loop for testing visually
      const interval = setInterval(() => {
        setActiveAlert({ name: "Demo User", amount: 1500, message: "This is a demo alert since DB is not connected!" });
        setTimeout(() => setActiveAlert(null), 5000);
      }, 10000);
      return () => clearInterval(interval);
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'Tip',
          filter: `streamerId=eq.${streamerId}`,
        },
        (payload) => {
          const newTip = payload.new as any;
          if (newTip.status === "CAPTURED") {
            // Queue system could be implemented here for multiple tips at once
            setActiveAlert({
              name: newTip.tipperName,
              amount: newTip.amountPaise / 100, // Convert paise to rupees
              message: newTip.message || "",
            });

            // Auto-hide alert after 5 seconds (can be fetched from AlertSettings model)
            setTimeout(() => {
              setActiveAlert(null);
            }, 5000);
            
            // TTS could trigger here
            // const msg = new SpeechSynthesisUtterance(`${newTip.tipperName} donated ${newTip.amountPaise / 100} rupees. ${newTip.message}`);
            // window.speechSynthesis.speak(msg);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [streamerId, supabaseUrl, supabaseAnonKey]);

  if (!activeAlert) return null;

  return (
    <div className="w-screen h-screen flex items-end justify-center pb-24 overflow-hidden transparent-bg">
      <div className="animate-bounce-in flex flex-col items-center max-w-xl mx-auto drop-shadow-2xl">
        <div className="relative">
          <DollarSign className="w-32 h-32 text-stream-green absolute -top-16 -left-12 opacity-50 animate-pulse" />
          <div className="glass-card animate-glow border-2 border-stream-green p-6 text-center z-10 relative bg-black/80">
            <h1 className="text-4xl font-extrabold text-white uppercase tracking-widest drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]">
              {activeAlert.name}
            </h1>
            <p className="text-3xl text-stream-green font-bold mt-2">
              Tipped ₹{activeAlert.amount}
            </p>
          </div>
        </div>
        
        {activeAlert.message && (
          <div className="mt-6 glass-card p-4 text-2xl font-medium text-white italic text-center max-w-lg mx-auto bg-black/60 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            "{activeAlert.message}"
          </div>
        )}
      </div>
      
      <style jsx>{`
        .transparent-bg {
          background-color: transparent !important;
        }
        @keyframes bounce-in {
          0% { transform: translateY(100vh) scale(0.3); opacity: 0; }
          50% { transform: translateY(-20px) scale(1.05); opacity: 1; }
          70% { transform: translateY(10px) scale(0.9); }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        .animate-bounce-in {
          animation: bounce-in 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        @keyframes glow {
          0% { box-shadow: 0 0 10px rgba(16,185,129,0.2); }
          50% { box-shadow: 0 0 30px rgba(16,185,129,0.8); }
          100% { box-shadow: 0 0 10px rgba(16,185,129,0.2); }
        }
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
