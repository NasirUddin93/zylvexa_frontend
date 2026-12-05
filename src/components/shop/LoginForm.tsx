"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema } from "@/lib/schemas/shop";

type LoginValues = z.infer<typeof loginSchema>;

export function LoginForm({ redirectTo = "/account" }: { redirectTo?: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { login: "", password: "" },
  });

  async function onSubmit(values: LoginValues) {
    setServerError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const json = (await res.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
      fieldErrors?: Record<string, string[]>;
    } | null;

    if (!res.ok || !json?.ok) {
      if (json?.fieldErrors) {
        for (const [k, msgs] of Object.entries(json.fieldErrors)) {
          if (k === "login" || k === "password") {
            form.setError(k, { message: msgs[0] });
          }
        }
      }
      setServerError(json?.error ?? "Invalid credentials.");
      return;
    }

    window.dispatchEvent(new Event("zylvexa:auth-updated"));
    window.dispatchEvent(new Event("zylvexa:cart-updated"));
    const safeTarget = redirectTo.startsWith("/") ? redirectTo : "/account";
    router.push(safeTarget);
    router.refresh();
  }

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle className="text-2xl">Customer Sign In</CardTitle>
        <CardDescription>Sign in with your email or phone number to manage orders and checkout.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {serverError ? (
            <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {serverError}
            </div>
          ) : null}

          <div className="space-y-1.5">
            <Label htmlFor="login">Email or Phone Number</Label>
            <Input id="login" {...form.register("login")} autoComplete="username" />
            {form.formState.errors.login ? (
              <p className="text-xs text-destructive">{form.formState.errors.login.message}</p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link href="/account/forgot-password" className="text-xs text-brand hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input id="password" type="password" {...form.register("password")} autoComplete="current-password" />
            {form.formState.errors.password ? (
              <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>
            ) : null}
          </div>

          <Button type="submit" size="lg" disabled={form.formState.isSubmitting} className="w-full">
            {form.formState.isSubmitting ? "Signing in…" : "Sign In"}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          New to Zylvexa Shop?{" "}
          <Link
            href={`/account/register${redirectTo !== "/account" ? `?redirect=${encodeURIComponent(redirectTo)}` : ""}`}
            className="font-semibold text-brand hover:underline"
          >
            Create an account
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
