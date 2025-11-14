"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";
import Dataloading from "./Dataloading";

export default function LoginLayout({ children }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin/auth/signin"); // FIX: replace prevents back button loop
    }
  }, [status]);

  if (status === "loading") {
    return (
      <div className="full-h flex flex-center">
        <div className="loading-bar">
          <Dataloading />
        </div>
      </div>
    );
  }

  if (!session) {
    return null; // No flicker
  }

  return <>{children}</>;
}
