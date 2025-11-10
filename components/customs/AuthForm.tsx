"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function AuthForm() {
  const session = useSession();
  const router = useRouter();
  const [tab, setTab] = useState<"signup" | "login">("signup");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  async function handleSignUp() {
    startTransition(async () => {
      setError(null);
      try {
        // 1. Create the user
        const res = await fetch("/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });

        if (!res.ok) {
          const data = await res.json();
          setError(data.error || "Failed to create account.");
          return;
        }

        // 2. Sign the new user in
        const signInRes = await signIn("credentials", {
          email: form.email,
          password: form.password,
          redirect: false,
        });

        if (signInRes?.error) {
          setError("Account created, but failed to log in. Please try again.");
        } else {
          router.push("/");
          router.refresh(); // To ensure session is updated
        }
      } catch (e) {
        setError("An unexpected error occurred.");
        console.error(e);
      }
    });
  }

  async function handleLogin() {
    startTransition(async () => {
      setError(null);
      try {
        const res = await signIn("credentials", {
          ...form,
          redirect: false,
        });

        if (res?.error) {
          setError("Invalid email or password.");
        } else if (res?.ok) {
          router.push("/");
          router.refresh(); // To ensure session is updated
        }
      } catch (e) {
        setError("An unexpected error occurred during login.");
        console.error(e);
      }
    });
  }

  const isFormInvalid = !form.email || !form.password || isPending;

  useEffect(() => {
    if (session.status === "authenticated") {
      router.push("/");
    }
  }, [session.status, router]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 mx-auto my-8">
      <Tabs
        value={tab}
        onValueChange={(value) => {
          setTab(value as "signup" | "login");
          setError(null); // Clear errors on tab change
        }}
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="signup">Sign-up</TabsTrigger>
          <TabsTrigger value="login">Login</TabsTrigger>
        </TabsList>
        <TabsContent value="signup">
          <Card>
            <CardHeader>
              <CardTitle>Create an account</CardTitle>
              <CardDescription>
                Enter your email and password to get started.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              {error && (
                <p className="text-red-500 bg-red-100 p-3 rounded-md">
                  {error}
                </p>
              )}
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                  onChange={handleInputChange}
                  value={form.email}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="type your password"
                  required
                  onChange={handleInputChange}
                  value={form.password}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSignUp();
                    }
                  }}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button
                onClick={handleSignUp}
                disabled={isFormInvalid}
                className="w-full"
              >
                {isPending ? `Signing up...` : `Sign-up`}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle>Welcome back</CardTitle>
              <CardDescription>
                Enter your credentials to log in to your account.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              {error && (
                <p className="text-red-500 bg-red-100 p-3 rounded-md">
                  {error}
                </p>
              )}
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                  onChange={handleInputChange}
                  value={form.email}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="type your password"
                  required
                  onChange={handleInputChange}
                  value={form.password}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleLogin();
                    }
                  }}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button
                onClick={handleLogin}
                disabled={isFormInvalid}
                className="w-full"
              >
                {isPending ? `Logging in...` : `Login`}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
