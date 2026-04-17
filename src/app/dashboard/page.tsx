import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function DashboardPage() {
  // Mock data for Phase 2 UI scaffolding
  const todayEarnings = 1500;
  const thisMonthEarnings = 12500;
  const recentTips = [
    { id: 1, name: "Rahul Sharma", amount: 500, msg: "Great stream today!", time: "2 mins ago" },
    { id: 2, name: "Anonymous", amount: 1000, msg: "Keep it up!", time: "1 hour ago" },
    { id: 3, name: "GamerBoy99", amount: 150, msg: "Loved that clutch", time: "3 hours ago" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Overview
        </h1>
        <p className="text-gray-400 mt-1">Track your tips and earnings in real-time.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6">
          <p className="text-gray-400 text-sm font-medium">Earnings Today</p>
          <h2 className="text-3xl font-bold text-white mt-2">₹{todayEarnings}</h2>
          <div className="mt-2 text-stream-green text-sm flex items-center gap-1">
            <span>+15% from yesterday</span>
          </div>
        </div>
        <div className="glass-card p-6">
          <p className="text-gray-400 text-sm font-medium">Earnings This Month</p>
          <h2 className="text-3xl font-bold text-white mt-2">₹{thisMonthEarnings}</h2>
        </div>
        <div className="glass-card p-6 bg-gradient-to-br from-stream-green/10 to-transparent border-stream-green/30">
          <p className="text-gray-400 text-sm font-medium">Available for Payout</p>
          <h2 className="text-3xl font-bold text-stream-green mt-2">₹{thisMonthEarnings}</h2>
          <button className="mt-4 px-4 py-2 bg-stream-green/20 text-stream-green font-medium rounded-lg hover:bg-stream-green/30 transition-colors w-full">
            Request Payout
          </button>
        </div>
      </div>

      <div className="glass-card p-0 overflow-hidden">
        <div className="p-6 border-b border-stream-border">
          <h3 className="text-xl font-bold">Recent Tips</h3>
        </div>
        <div className="divide-y divide-stream-border">
          {recentTips.map((tip) => (
            <div key={tip.id} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
              <div>
                <h4 className="font-semibold text-white text-lg">{tip.name} <span className="text-gray-500 font-normal text-sm ml-2">{tip.time}</span></h4>
                <p className="text-gray-400 text-sm mt-1">"{tip.msg}"</p>
              </div>
              <div className="text-stream-green font-bold text-xl">
                +₹{tip.amount}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
