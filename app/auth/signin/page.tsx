"use client";

import { Suspense } from "react";
import SignInContent from "./signin-content";

export default function SignIn() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50">
          <div className="animate-spin w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full" />
        </div>
      }
    >
      <SignInContent />
    </Suspense>
  );
}
