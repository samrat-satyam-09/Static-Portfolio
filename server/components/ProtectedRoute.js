"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";
import Dataloading from "@/components/Dataloading";

export default function ProtectedRoute({ children }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin/auth/signin"); // smooth redirect
    }
  }, [status]); // FIXED: router removed to avoid hydration loop

  if (status === "loading") {
    return (
      <div className="flex flex-center full-h">
        <Dataloading />
      </div>
    );
  }

  if (!session) return null; // prevent rendering before redirect

  return <>{children}</>;
}
