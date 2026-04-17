import { notFound } from "next/navigation";
import TipForm from "./TipForm";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function TipPage({ params }: { params: { username: string } }) {
  // Try to fetch user from DB if DATABASE_URL is present, otherwise mock it for UI testing
  let streamerExists = false;
  
  if (process.env.DATABASE_URL) {
    try {
      const streamer = await prisma.user.findUnique({
        where: { username: params.username },
      });
      if (streamer) streamerExists = true;
    } catch (e) {
      console.warn("DB connection failed, falling back to mock");
      streamerExists = true; // Fallback to allow UI viewing
    }
  } else {
    streamerExists = true;
  }

  if (!streamerExists) {
    notFound();
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left Side: Branding / Instructions */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Support your favorite <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-stream-green to-stream-blue">
              Creators instantly.
            </span>
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto md:mx-0">
            Send a tip with a custom message that appears live on stream via the OBS alert box.
          </p>
          <div className="hidden md:flex gap-4 items-center">
            <div className="flex -space-x-4">
              {[1,2,3].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-[#0f1115] bg-stream-card flex items-center justify-center text-xs font-bold">
                  S{i}
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500 font-medium">Over 10,000+ tips sent today</p>
          </div>
        </div>

        {/* Right Side: Tip Form */}
        <div className="flex-1 w-full">
          <TipForm username={params.username} />
        </div>

      </div>
    </main>
  );
}
