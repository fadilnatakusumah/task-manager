"use client";
import { AppWindowIcon, CodeIcon } from "lucide-react";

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
import { useState, useTransition } from "react";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export function AuthForm() {
  const router = useRouter();
  const [tab, setTab] = useState<"signup" | "login">("signup");
  const [errors, setErrors] = useState<any | null>(null);
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  async function signUp() {
    startTransition(async () => {
      try {
        const res = await signIn("credentials", form);
        router.push("/");
      } catch (error) {
        setErrors(error);
      }
    });
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-6 mx-auto">
      <Tabs
        value={tab}
        onValueChange={(value) => setTab(value as "signup" | "login")}
      >
        <TabsList>
          <TabsTrigger value="signup">Sign-up</TabsTrigger>
          <TabsTrigger value="login">Login</TabsTrigger>
        </TabsList>
        <TabsContent value="signup">
          <Card>
            {errors && <p className="text-red-500">{String(errors)}</p>}
            <CardContent className="grid gap-6">
              <div className="grid gap-3">
                <Label htmlFor="tabs-demo-email">Email</Label>
                <Input
                  id="tabs-demo-email"
                  placeholder="7C2lK@example.com"
                  required
                  onChange={(evt) =>
                    setForm((prev) => ({ ...prev, email: evt.target.value }))
                  }
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="tabs-demo-password">Password</Label>
                <Input
                  id="tabs-demo-password"
                  placeholder="****"
                  type="password"
                  required
                  onChange={(evt) =>
                    setForm((prev) => ({
                      ...prev,
                      password: evt.target.value,
                    }))
                  }
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={signUp} disabled={isPending}>
                {isPending ? `Signing up...` : `Sign-up`}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle>Password</CardTitle>
              <CardDescription>
                Change your password here. After saving, you&apos;ll be logged
                out.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-3">
                <Label htmlFor="tabs-demo-current">Current password</Label>
                <Input id="tabs-demo-current" type="password" />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="tabs-demo-new">New password</Label>
                <Input id="tabs-demo-new" type="password" />
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save password</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
