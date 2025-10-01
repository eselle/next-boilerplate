import { createClient } from "@/lib/supabase/server";

export default async function Page() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userData = data && data?.claims

  return (
    <div className="flex items-center justify-center min-h-svh">
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Home</h1>
        {userData && (
          <div>
            <div className="flex flex-col gap-2 items-start">
              <h2 className="font-bold text-2xl mb-4">You are logged in</h2>
              <h3 className="font-bold text-xl mb-4">Your user details</h3>
              <pre className="text-xs font-mono p-3 rounded border max-h-32 overflow-auto">
                {JSON.stringify(userData, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
