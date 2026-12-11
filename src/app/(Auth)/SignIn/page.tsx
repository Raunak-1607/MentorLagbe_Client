"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "@heroui/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient, signIn } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const dashboardPath = {
  student: "/dashboard/student",
  tutor: "/dashboard/Tutor",
  admin: "/dashboard/admin",
};

export default function SignInPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  // If the user is already logged in, redirect them to their dashboard immediately
  useEffect(() => {
    if (isPending) return;
    if (!session) return;

    const callbackUrl =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("callbackUrl")
        : null;

    const role = session.user.role;
    const dest =
      role === "tutor" || role === "admin"
        ? dashboardPath[role]
        : dashboardPath.student;

    router.replace(callbackUrl || dest);
  }, [isPending, session, router]);

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setIsLoading(true);

    const { data, error } = await signIn.email({
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    });

    setIsLoading(false);
    if (error) {
      toast.danger(error.message || "Email or password is incorrect.");
      return;
    }

    if (data) {
      const role = data.user.role;
      const defaultDestination =
        role === "tutor" || role === "admin"
          ? dashboardPath[role]
          : dashboardPath.student;

      const callbackUrl =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("callbackUrl")
          : null;

      toast.success("You have signed in successfully.");
      router.replace(callbackUrl || defaultDestination);
    }
  };

  const signInGoogle = async () => {
    setIsGoogleLoading(true);
    const callbackUrl =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("callbackUrl")
        : null;

    const { error } = await authClient.signIn.social({
      provider: "google",
      // /onboarding auto-skips to dashboard if they already completed onboarding.
      // This handles both new users (need role pick) and returning users (redirected immediately).
      callbackURL: callbackUrl || "/onboarding",
    });

    if (error) {
      setIsGoogleLoading(false);
      toast.danger(error.message || "Could not sign in with Google. Please try again.");
    }
  };

  return (
    <main className="flex flex-1 items-center justify-center bg-[#f0f1ff] px-5 py-12 sm:px-8">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md rounded-3xl border border-indigo-100 bg-white p-7 shadow-sm sm:p-9"
      >
        <p className="text-sm font-semibold tracking-[0.18em] text-indigo-700 uppercase">
          Welcome back
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0e1d4b]">
          Sign in to MentorLagbe
        </h1>
        <p className="mt-2 text-slate-600">
          Continue your learning journey with your account.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSignIn}>
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-slate-900"
            >
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              className="h-12 bg-slate-50 px-4"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-900"
            >
              Password
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              className="h-12 bg-slate-50 px-4"
              required
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="h-12 w-full rounded-xl bg-indigo-700 text-base hover:bg-indigo-800"
          >
            {isLoading ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          OR
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={signInGoogle}
          disabled={isGoogleLoading}
          className="h-12 w-full rounded-xl border-indigo-200 text-base text-indigo-700 hover:bg-indigo-50"
        >
          <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          {isGoogleLoading ? "Redirecting..." : "Continue with Google"}
        </Button>

        <p className="mt-7 text-center text-sm text-slate-600">
          New here?{" "}
          <Link
            href="/SignUp"
            className="font-semibold text-indigo-700 hover:underline"
          >
            Create an account
          </Link>
        </p>
      </motion.section>
    </main>
  );
}
