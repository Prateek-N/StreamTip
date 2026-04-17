import TipAlert from "./TipAlert";

export default function AlertPage({ params }: { params: { streamerId: string } }) {
  // Pass explicit public environment variables to the client component for Supabase connection
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

  return (
    <main className="min-h-screen bg-transparent p-0 m-0 overflow-hidden">
      <TipAlert 
        streamerId={params.streamerId} 
        supabaseUrl={supabaseUrl}
        supabaseAnonKey={supabaseAnonKey}
      />
    </main>
  );
}
