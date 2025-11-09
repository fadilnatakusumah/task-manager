import { AuthForm } from "@/components/customs/AuthForm";
import React from "react";

function AuthPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="container max-w-6xl px-10 mx-auto">
        <AuthForm />
      </div>
    </main>
  );
}

export default AuthPage;
