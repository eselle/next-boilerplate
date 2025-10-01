"use client";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@workspace/ui/components/button";
import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();

  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
  };

  return <Button onClick={logout} variant="ghost">Logout</Button>;
}
