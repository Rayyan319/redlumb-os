import { supabase } from "@/lib/supabase";

export default async function TestPage() {
  const { data, error } = await supabase.auth.getSession();

  return (
    <main className="flex min-h-screen items-center justify-center bg-black text-white">
      <div>
        <h1 className="text-3xl font-bold">Supabase Connected ✅</h1>

        <pre className="mt-6">
          {JSON.stringify({ data, error }, null, 2)}
        </pre>
      </div>
    </main>
  );
}
