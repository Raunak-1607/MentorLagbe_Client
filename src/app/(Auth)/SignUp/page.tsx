
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signUp, authClient } from "@/lib/auth-client";
import { toast } from "@heroui/react";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  // Already logged in → go to home
  useEffect(() => {
    if (!isPending && session) {
      router.replace("/");
    }
  }, [isPending, session, router]);

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const password = formData.get("password") as string;
    const image = formData.get("imageUrl") as string;

    setIsLoading(true);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (signUp.email as any)({
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      password,
      phoneNumber: formData.get("phoneNumber") as string,
      role: formData.get("role") as "student" | "tutor",
      ...(image ? { image } : {}),
    });

    setIsLoading(false);

    if (error) {
      toast.danger(error.message || "Could not create your account.");
      return;
    }

    if (data) {
      toast.success("Account created successfully! Welcome to MentorLagbe.");
      router.replace("/");
    }
  };

  const signInGoogle = async () => {
    setIsGoogleLoading(true);
    const { error } = await authClient.signIn.social({
      provider: "google",
      // New Google users go to /onboarding to pick their role & phone number.
      // /onboarding auto-skips to dashboard if they already completed onboarding.
      callbackURL: "/onboarding",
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
          Join MentorLagbe
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0e1d4b]">
          Create your account
        </h1>
        <p className="mt-2 text-slate-600">Choose your role to get started.</p>

        <form className="mt-8 space-y-5" onSubmit={handleSignUp}>
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-sm font-medium text-slate-900"
            >
              Full name
            </label>
            <Input
              id="name"
              name="name"
              placeholder="Your full name"
              className="h-12 bg-slate-50 px-4"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="signup-email"
              className="text-sm font-medium text-slate-900"
            >
              Email
            </label>
            <Input
              id="signup-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              className="h-12 bg-slate-50 px-4"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="signup-password"
              className="text-sm font-medium text-slate-900"
            >
              Password
            </label>
            <Input
              id="signup-password"
              name="password"
              type="password"
              placeholder="At least 8 characters"
              className="h-12 bg-slate-50 px-4"
              minLength={8}
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="phone-number"
              className="text-sm font-medium text-slate-900"
            >
              Phone number
            </label>
            <Input
              id="phone-number"
              name="phoneNumber"
              type="tel"
              placeholder="01XXXXXXXXX"
              className="h-12 bg-slate-50 px-4"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="image-url"
              className="text-sm font-medium text-slate-900"
            >
              Profile image URL{" "}
              <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <Input
              id="image-url"
              name="imageUrl"
              type="url"
              placeholder="https://example.com/photo.jpg"
              className="h-12 bg-slate-50 px-4"
            />
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-slate-900">
              I am a
            </legend>
            <div className="grid grid-cols-2 gap-3">
              <label className="cursor-pointer">
                <input
                  defaultChecked
                  type="radio"
                  name="role"
                  value="student"
                  className="peer sr-only"
                />
                <span className="flex h-12 items-center justify-center rounded-xl border border-slate-200 text-sm font-medium text-slate-700 transition peer-checked:border-indigo-600 peer-checked:bg-indigo-50 peer-checked:text-indigo-700">
                  Student
                </span>
              </label>
              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="tutor"
                  className="peer sr-only"
                />
                <span className="flex h-12 items-center justify-center rounded-xl border border-slate-200 text-sm font-medium text-slate-700 transition peer-checked:border-indigo-600 peer-checked:bg-indigo-50 peer-checked:text-indigo-700">
                  Tutor
                </span>
              </label>
            </div>
          </fieldset>

          <Button
            type="submit"
            disabled={isLoading}
            className="h-12 w-full rounded-xl bg-indigo-700 text-base hover:bg-indigo-800"
          >
            {isLoading ? "Creating account..." : "Create account"}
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
          Already have an account?{" "}
          <Link
            href="/SignIn"
            className="font-semibold text-indigo-700 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </motion.section>
    </main>
  );
}
