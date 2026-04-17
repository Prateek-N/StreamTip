import Link from "next/link";
import { ArrowRight, Zap, Shield, DollarSign } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-stream-green/10 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-stream-blue/10 rounded-full blur-[100px] -ml-32 -mb-32 pointer-events-none" />

      {/* Navigation */}
      <nav className="w-full h-20 flex items-center justify-between px-8 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-stream-green flex justify-center items-center font-black text-black text-xl shadow-[0_0_15px_rgba(16,185,129,0.5)]">
            ST
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 tracking-tight">
            Stream<span className="text-stream-green">Tip</span>
          </span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="text-gray-300 hover:text-white font-medium transition-colors">
            Login
          </Link>
          <Link href="/dashboard" className="btn-primary flex items-center gap-2 py-2.5">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 z-10 mt-12 md:mt-24 mb-32">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-stream-green/30 text-stream-green text-sm font-semibold mb-8 animate-fade-in-up">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-stream-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-stream-green"></span>
          </span>
          India's Ultimate Tipping Platform
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight max-w-4xl tracking-tight">
          Monetize your stream <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-stream-green to-stream-blue">
            without limits.
          </span>
        </h1>
        
        <p className="mt-6 text-xl text-gray-400 max-w-2xl">
          Instantly accept UPI tips and engage your viewers with real-time OBS alerts. 
          Zero hassle, instant payouts, and incredibly low platform fees.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link href="/dashboard" className="btn-primary text-lg flex items-center justify-center gap-2 px-8 py-4">
            Start Earning Now <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/@vizva" className="glass-card flex items-center justify-center gap-2 px-8 py-4 text-white hover:bg-white/5 transition-colors font-medium">
            View Live Demo
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-stream-card/30 border-t border-stream-border py-24 z-10 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8">
            <div className="w-12 h-12 rounded-xl bg-stream-green/20 flex items-center justify-center mb-6">
              <Zap className="w-6 h-6 text-stream-green" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Real-time OBS Alerts</h3>
            <p className="text-gray-400 leading-relaxed">
              Instantly recognize your supporters live on stream with customized, bouncing glass-effect notifications powered by Supabase Realtime.
            </p>
          </div>
          
          <div className="glass-card p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-stream-blue/10 rounded-full blur-2xl -mr-10 -mt-10" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-stream-blue/20 flex items-center justify-center mb-6">
                <DollarSign className="w-6 h-6 text-stream-blue" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">UPI Instantly</h3>
              <p className="text-gray-400 leading-relaxed">
                Accept payments via GPay, PhonePe, Paytm, and local cards using secure Razorpay integration. 
              </p>
            </div>
          </div>

          <div className="glass-card p-8">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-6">
              <Shield className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Lowest 5% Fee</h3>
            <p className="text-gray-400 leading-relaxed">
              Keep 95% of everything you earn. Our transparent platform fee routes your earnings to your linked account securely.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
