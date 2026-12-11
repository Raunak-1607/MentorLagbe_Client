"use client";

import Image from "next/image";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ease = [0.22, 1, 0.36, 1] as const;
const headingWords = "Find your ideal tutor or mentorship batch today".split(" ");

const Hero = () => {
  return (
    <section className="bg-[#f0f1ff] px-4 py-8 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className="mb-3 sm:mb-4 text-xs sm:text-sm font-semibold tracking-[0.18em] text-indigo-700 uppercase"
          >
            Learn with confidence
          </motion.p>

          <h1 className="text-3xl font-bold tracking-tight text-[#0e1d4b] sm:text-5xl lg:text-6xl leading-tight">
            {headingWords.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="mr-[0.26em] inline-block overflow-hidden align-bottom"
              >
                <motion.span
                  initial={{ opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 + index * 0.055,
                    ease,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease }}
            className="mt-4 sm:mt-6 max-w-lg text-sm sm:text-lg leading-relaxed text-slate-600"
          >
            Search verified tutors by subject, class level and mode, then apply
            in one simple step.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.58, ease }}
            action="/AllTuition"
            className="mt-6 sm:mt-8 flex max-w-xl flex-col gap-2.5 sm:gap-3 rounded-2xl border border-indigo-100 bg-white p-2.5 sm:p-3 shadow-sm sm:flex-row"
          >
            <label htmlFor="tutor-search" className="sr-only">
              Search a subject or tutor
            </label>
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-400" />
              <Input
                id="tutor-search"
                name="search"
                placeholder="Search a subject or tutor"
                className="h-11 sm:h-12 border-0 bg-transparent pl-11 text-sm sm:text-base shadow-none focus-visible:ring-0"
              />
            </div>
            <Button
              type="submit"
              className="h-11 sm:h-12 rounded-xl bg-indigo-700 px-5 sm:px-6 text-sm sm:text-base hover:bg-indigo-800"
            >
              Browse tuitions
            </Button>
          </motion.form>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          className="relative min-h-64 sm:min-h-80 lg:min-h-96 overflow-hidden rounded-2xl sm:rounded-3xl bg-indigo-700 shadow-lg"
        >
          <Image
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85"
            alt="Tutor helping a student learn"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-linear-to-r from-indigo-800/85 via-indigo-700/40 to-transparent" />
          <div className="absolute -top-16 -right-12 size-52 rounded-full bg-indigo-950/45" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55, ease }}
            className="absolute right-4 bottom-4 left-4 sm:right-auto sm:bottom-6 sm:left-6 rounded-2xl bg-white/95 p-4 sm:p-5 shadow-lg backdrop-blur sm:max-w-xs"
          >
            <p className="text-xs sm:text-sm font-semibold text-indigo-700">Personal guidance</p>
            <p className="mt-1 text-sm sm:text-base font-bold text-slate-900 leading-snug">
              Learn from people who understand your goals.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
