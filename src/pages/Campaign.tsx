import Header from "@/components/Landing/Header";
import Footer from "@/components/Landing/Footer";
import {
  Sparkles,
  Target,
  TrendingDown,
  CalendarDays,
  Table2,
  LineChart,
  Heart,
  Shield,
  ArrowDownUp,
  DollarSign,
  Zap,
  Percent,
  CheckCircle2,
  ChevronDown,
  Info,
  Clock,
  Coins,
  Gift,
  Star,
  Users,
  Briefcase,
  Award,
} from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";

const Campaign = () => {
  const [isSnowballOpen, setIsSnowballOpen] = useState(true);
  const [isAvalancheOpen, setIsAvalancheOpen] = useState(true);
  return (
    <div className="min-h-screen bg-gradient-subtle text-foreground">
      <Header />
      <main className="py-16">
        <div className="container mx-auto px-4 flex justify-center">
          <div className="relative max-w-[804px] w-full space-y-10 overflow-hidden">
            <div className="pointer-events-none absolute -inset-x-20 -top-10 h-64 bg-gradient-radial from-emerald-300/35 via-emerald-100/0 to-transparent blur-3xl" />

            <section className="relative rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 px-10 py-12 shadow-elegant overflow-hidden">
              <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-emerald-200/60 blur-3xl" />
              <div className="absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-cyan-200/50 blur-3xl" />

              <div className="relative grid gap-10 md:grid-cols-[minmax(0,1.4fr),minmax(0,1fr)] items-stretch">
                <div className="space-y-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-800">
                    <Sparkles className="h-3 w-3 text-emerald-500" />
                    Debt Freedom • Indiegogo
                  </div>

                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
                    <span className="block text-slate-900">Take Control of Your</span>
                    <span className="block text-slate-900">Debt.</span>
                    <span className="mt-2 inline-block bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                      For Real.
                    </span>
                  </h1>

                  <div className="space-y-2 text-base md:text-lg text-slate-700 leading-relaxed">
                    <p>Debt isn’t just a number on a screen.</p>
                    <p>It’s stress in the background of your life.</p>
                    <p>You make payments every month.</p>
                    <p>You’re responsible.</p>
                    <p>You’re trying.</p>
                    <p className="font-semibold text-slate-900">But the balance barely moves.</p>
                  </div>
                </div>

                <div className="flex items-stretch">
                  <div className="relative w-full rounded-3xl bg-emerald-50 border border-emerald-200 px-6 pt-8 pb-6 text-sm md:text-base text-slate-900 shadow-elegant overflow-hidden">
                    <div className="absolute top-4 left-6 h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg">
                      <Target className="h-5 w-5 text-white" />
                    </div>
                    <div className="mt-10 space-y-3">
                      <p className="font-semibold tracking-wide text-emerald-900 uppercase text-xs md:text-[11px]">
                        The questions that keep you up at night
                      </p>
                      <ul className="space-y-2">
                        {[
                          "Am I paying the right debt first?",
                          "Am I wasting money on interest?",
                          "How long will this actually take?",
                        ].map((q, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                            </div>
                            <span className="font-bold">{q}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="pt-2 text-slate-800">
                        It’s waking up at night wondering how you’ll make it through another month.
                        That uncertainty is exhausting.
                      </p>

                      <div className="mt-14 rounded-2xl bg-gradient-to-t from-emerald-100 via-emerald-50/60 to-transparent border border-emerald-200 overflow-hidden">
                        <img
                          src="https://owino.app/lovable-uploads/41de47ed-b46e-4405-af99-a79202a87dde.png"
                          alt="Person feeling overwhelmed by debt and bills"
                          className="w-full h-40 md:h-48 object-cover opacity-90"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* System is rigged / Why Owino exists */}
            <section className="relative grid gap-8 rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50 via-white to-rose-50 px-8 py-10 shadow-elegant md:grid-cols-[1.2fr,0.8fr]">
              <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-600">
                  When debt becomes a trap
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Millions feel trapped</span>
                  <span>
                    {" "}
                    — not because they’re irresponsible, but because the system is designed to keep them paying interest forever.
                    Minimum payments barely touch the principal. Balances shrink painfully slowly. Motivation collapses.
                  </span>
                </p>
                <img
                  src="/man-in-debt.jpg"
                  alt="Person sitting with bills, feeling the weight of debt"
                  className="mt-6 mx-auto w-2/3 h-auto object-contain object-center rounded-2xl"
                />
                <p>Owino exists to change that.</p>
              </div>
              <div className="space-y-3 rounded-2xl bg-rose-50/95 border border-rose-200 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">
                  The Problem Isn’t Effort. It’s Strategy.
                </p>
                <p className="text-sm md:text-base text-foreground leading-relaxed">
                  Owino is built for one purpose: to help people to tackle their debt with clarity, confidence, and dignity.
                </p>
                <ul className="space-y-1.5 text-sm md:text-base text-slate-800 list-disc list-inside">
                  <li>Not by lecturing.</li>
                  <li>Not by shaming.</li>
                  <li>Not by telling you to “just budget better.”</li>
                </ul>
                <p className="text-sm md:text-base text-rose-900 leading-relaxed font-medium">
                  But by giving you something you’ve never had before:
                </p>
                <p className="text-sm md:text-base font-semibold text-rose-800 leading-relaxed">
                  A clear, automated, step‑by‑step path out of debt — one that adapts to your life, not the other way around.
                </p>
                <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                  <li>Most people don’t lack discipline.</li>
                  <li>They lack a clear, adaptive system.</li>
                </ul>
              </div>
            </section>

            {/* What Makes Owino Different */}
            <section className="relative rounded-3xl border border-blue-500/25 bg-gradient-to-b from-background via-background to-blue-50/10 px-8 py-6 shadow-elegant">
              <div className="grid gap-8 md:grid-cols-[1.2fr,0.8fr] items-start">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                    <Target className="h-3 w-3 text-blue-600" />
                    What Makes Owino Different
                  </div>
                  <ul className="space-y-1.5 text-base md:text-lg text-slate-800 leading-relaxed list-disc list-inside">
                    <li>Owino is not a budgeting app.</li>
                    <li>It’s not a calculator.</li>
                    <li>It’s not a spreadsheet.</li>
                    <li>It’s not a motivational quote generator.</li>
                  </ul>
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs md:text-sm font-semibold tracking-wide text-blue-700">
                    <Sparkles className="h-3 w-3 text-blue-500" />
                    <span>Precision debt‑elimination engine</span>
                  </div>
                  <ul className="space-y-2 text-sm md:text-base text-foreground">
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-400" />
                      <span>Calculates the optimal payment for every debt</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-400" />
                      <span>Adapts instantly when life or your budget changes</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-400" />
                      <span>Shows your exact debt‑free date</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-400" />
                      <span>Tracks every dollar of interest saved</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-400" />
                      <span>Gives you momentum through real, visible progress</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-blue-500/10 border border-blue-500/30 px-5 py-4 space-y-3">
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                    <li>Your plan evolves with you, not against you.</li>
                    <li>No spreadsheets.</li>
                    <li>No guesswork.</li>
                    <li>No second-guessing yourself.</li>
                  </ul>
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 border border-emerald-200 text-sm md:text-base text-emerald-800">
                    <Heart className="h-4 w-4 text-emerald-500" />
                    <span className="font-semibold">And most importantly: It gives you hope.</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Desktop View Mockups */}
            <section className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50 px-6 py-10 shadow-elegant">
              <div className="mx-auto max-w-5xl">
                <div className="mb-6 text-center space-y-2">
                  <p className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1 text-[11px] md:text-xs font-semibold tracking-[0.3em] uppercase text-emerald-700">
                    <Sparkles className="h-3 w-3 text-emerald-500" />
                    A Glimpse Inside Owino
                  </p>
                  <p className="text-sm md:text-base font-semibold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-500 bg-clip-text text-transparent">
                    Visual prototypes at owino.app
                  </p>
                </div>
                <div className="max-w-4xl mx-auto">
                  <div className="relative">
                    {/* Browser Chrome */}
                    <div className="rounded-t-xl bg-slate-100 border border-slate-200 px-3 py-1.5 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-2 bg-white rounded-md px-3 py-0.5 text-[10px] text-slate-500 text-center truncate">
                        owino.app
                      </div>
                    </div>
                    {/* Screen Content */}
                    <div className="border-x border-b border-slate-200 rounded-b-xl overflow-hidden bg-white">
                      <img src="/screen1.png" alt="Plan overview" className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-600 text-center">
                    Plan overview
                  </p>
                </div>
              </div>
            </section>

            {/* It Tells You - Highlighted Section */}
            <section className="relative rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 px-8 py-12 shadow-elegant overflow-hidden">
              <div className="absolute top-6 left-8 h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div className="absolute top-6 right-8 my-[30px] mx-[20px] w-64 md:w-80 rounded-2xl overflow-hidden">
                <img
                  src="/couple-budgeting.webp"
                  alt="Couple budgeting together"
                  className="w-full h-auto rounded-2xl opacity-90 border-2 border-emerald-200/60 shadow-[0_8px_24px_rgba(16,185,129,0.25),0_4px_12px_rgba(20,184,166,0.15)] scale-125 origin-top-left object-top"
                />
              </div>
              <div className="mt-16 space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent leading-tight">
                  It tells you:
                </h2>
                <ul className="space-y-3 text-lg md:text-xl font-bold text-slate-900">
                  <li className="flex items-center gap-3">
                    <DollarSign className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                    <span>Exactly what to pay</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                    <span>Exactly when</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Coins className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                    <span>Exactly how much</span>
                  </li>
                </ul>
                <p className="text-xl md:text-2xl font-bold text-emerald-900 pt-2">
                  Life happens — and Owino adapts instantly.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 text-lg md:text-xl font-bold text-emerald-800">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Missed a payment? The plan recalculates.</span>
                  </div>
                  <div className="flex items-start gap-3 text-lg md:text-xl font-bold text-emerald-800">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Got extra cash? The timeline shortens.</span>
                  </div>
                  <div className="flex items-start gap-3 text-lg md:text-xl font-bold text-emerald-800">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Budget changed? Everything adjusts automatically.</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Core Feature: Smart Execution */}
            <section className="relative rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 px-8 py-10 shadow-elegant space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                <Target className="h-3 w-3 text-emerald-500" />
                Core Feature
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">Smart Execution</h2>
              <p className="text-sm md:text-base text-muted-foreground max-w-2xl">
                Owino tells you exactly what to pay, when, and how much — removing guesswork, stress, and confusion.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                <li>Automatic payment calculations</li>
                <li>Exact monthly instructions</li>
                <li>Clear payoff timeline</li>
                <li>No more juggling portals or due dates</li>
                <li>You finally know exactly what to do.</li>
              </ul>
            </section>

            {/* Desktop View Mockup – Progress & Savings */}
            <section className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50 px-6 py-8 shadow-elegant">
              <div className="mx-auto max-w-5xl">
                <div className="max-w-4xl mx-auto">
                  <div className="relative">
                    {/* Browser Chrome */}
                    <div className="rounded-t-xl bg-slate-100 border border-slate-200 px-3 py-1 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-2 bg-white rounded-md px-3 py-0.5 text-[10px] text-slate-500 text-center truncate">
                        owino.app
                      </div>
                    </div>
                    {/* Screen Content */}
                    <div className="border-x border-b border-slate-200 rounded-b-xl overflow-hidden bg-white">
                      <img src="/screen3.png" alt="Progress & savings view" className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-600 text-center">
                    Progress & savings
                  </p>
                </div>
              </div>
            </section>

            {/* The Three Strategies That Change Everything */}
            <section className="relative rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 px-8 py-10 shadow-elegant space-y-8">
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-semibold flex items-center gap-2 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  <Sparkles className="h-5 w-5 text-emerald-500" />
                  <span>The Three Strategies That Change Everything</span>
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  These are the heart of Owino — and the reason people finally escape debt.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-1">
                <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-500" />
                    <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent">Snowball Strategy — For Motivation &amp; Momentum</span>
                  </h3>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    <li>Pay off your smallest debts first. See results as soon as possible!</li>
                  </ul>
                  <p className="text-sm font-medium text-foreground pt-2">Why it works emotionally:</p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    <li>Quick wins build confidence</li>
                    <li>Each paid‑off debt gives a psychological boost</li>
                    <li>Momentum grows naturally</li>
                  </ul>
                  <p className="text-sm font-medium text-foreground pt-2">Why it works mathematically:</p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    <li>Freed‑up payments roll into the next debt</li>
                    <li>Your payoff speed accelerates</li>
                    <li>Snowball is perfect for people who feel overwhelmed and need early victories.</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-purple-500" />
                    <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-700 bg-clip-text text-transparent">Avalanche Strategy — For Maximum Interest Savings</span>
                  </h3>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    <li>Pay off your highest‑interest debts first. Save the most money you can!</li>
                  </ul>
                  <p className="text-sm font-medium text-foreground pt-2">Why it works emotionally:</p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    <li>You stop the worst debt from draining you</li>
                    <li>You feel in control of the “biggest enemy”</li>
                  </ul>
                  <p className="text-sm font-medium text-foreground pt-2">Why it works mathematically:</p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    <li>Minimizes total interest paid</li>
                    <li>Shortens your overall timeline</li>
                    <li>Avalanche is ideal for people who want the fastest, most efficient path.</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-emerald-500" />
                  <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">AI Hybrid Strategy — For Dynamic Debts</span>
                </h3>
                <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                  <li>Snowball or Avalanche are best for static debts, but they fall short when the interest rate changes dynamically!</li>
                  <li>Such debts require more math and strategizing! Owino will be able to do that for you and bring the same benefits as Snowball or Avalanche</li>
                </ul>
              </div>
            </section>

            {/* Desktop View Mockup – Strategy Overview */}
            <section className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50 px-6 py-8 shadow-elegant">
              <div className="mx-auto max-w-5xl">
                <div className="max-w-4xl mx-auto">
                  <div className="relative">
                    <div className="rounded-t-xl bg-slate-100 border border-slate-200 px-3 py-1 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-2 bg-white rounded-md px-3 py-0.5 text-[10px] text-slate-500 text-center truncate">
                        owino.app
                      </div>
                    </div>
                    <div className="border-x border-b border-slate-200 rounded-b-xl overflow-hidden bg-white">
                      <img src="/screen2.png" alt="Smart strategy pick helper" className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-600 text-center">Smart strategy pick helper</p>
                </div>
              </div>
            </section>

            {/* Snowball Strategy – full expandable section from Features */}
            <section className="relative rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-8 py-10 shadow-elegant overflow-hidden">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[360px] h-[360px] bg-blue-200/40 rounded-full blur-3xl" />

              <div className="relative space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 mb-6">
                    <Target className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-700">Strategy #1</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent mb-4">Snowball Strategy</h2>
                  <p className="text-sm md:text-base text-muted-foreground mb-6 leading-relaxed">
                    Build unstoppable momentum by tackling your smallest debts first. Watch each victory fuel your motivation
                    as you roll payments into larger debts, creating an avalanche of progress.
                  </p>
                  <div className="space-y-3 mb-6">
                    {[
                      "Quick wins boost psychological motivation",
                      "Simple to understand and execute",
                      "Perfect for staying motivated long-term",
                      "Reduces number of debts faster",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                          <CheckCircle2 className="h-4 w-4 text-blue-600" />
                        </div>
                        <span className="text-foreground text-sm md:text-base">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Collapsible open={isSnowballOpen} onOpenChange={setIsSnowballOpen}>
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-center justify-between p-4 bg-blue-100/60 rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <Info className="h-5 w-5 text-blue-600" />
                          <span className="font-medium text-blue-800">How the Snowball Works</span>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-blue-600 transition-transform duration-300 ${isSnowballOpen ? "rotate-180" : ""}`}
                        />
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-4">
                      <div className="p-6 bg-card border border-border rounded-2xl shadow-sm space-y-6">
                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                            1
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <ArrowDownUp className="h-4 w-4 text-blue-600" />
                              Sort by Balance (Smallest First)
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              All your debts are automatically sorted from <strong>smallest balance to largest</strong>,
                              regardless of interest rate. This creates your payoff order.
                            </p>
                            <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                              <p className="text-xs text-muted-foreground mb-2">Example sorting:</p>
                              <div className="space-y-1.5 font-mono text-sm">
                                <div className="flex justify-between text-foreground">
                                  <span>1. Store Card</span>
                                  <span className="text-blue-600 font-semibold">$450</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                  <span>2. Medical Bill</span>
                                  <span className="text-blue-600 font-semibold">$1,200</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                  <span>3. Credit Card</span>
                                  <span className="text-blue-600 font-semibold">$3,800</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                  <span>4. Car Loan</span>
                                  <span className="text-blue-600 font-semibold">$12,000</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                            2
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-blue-600" />
                              Focus Extra Payments on #1
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              Pay minimum payments on all debts, but direct any{" "}
                              <strong>extra money toward the smallest debt</strong>. This accelerates its payoff dramatically.
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                            3
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <Zap className="h-4 w-4 text-blue-600" />
                              The Snowball Effect
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              When the smallest debt is paid off, take <strong>its entire payment amount</strong> and add it
                              to the next debt&apos;s minimum payment. Your payment power grows like a snowball rolling downhill!
                            </p>
                            <div className="mt-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200/50">
                              <p className="text-sm text-blue-800 font-medium mb-2">Example Snowball Growth:</p>
                              <div className="space-y-2 text-sm">
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 rounded-full bg-blue-400" />
                                  <span className="text-foreground">
                                    Debt 1: $150/mo → <span className="text-green-600 font-medium">PAID OFF!</span>
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-4 h-4 rounded-full bg-blue-500" />
                                  <span className="text-foreground">
                                    Debt 2: $75 min + $150 = <span className="text-blue-600 font-semibold">$225/mo</span>
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-5 h-5 rounded-full bg-blue-600" />
                                  <span className="text-foreground">
                                    Debt 3: $100 min + $225 = <span className="text-blue-600 font-semibold">$325/mo</span>
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-6 h-6 rounded-full bg-indigo-600" />
                                  <span className="text-foreground">
                                    Debt 4: $200 min + $325 = <span className="text-blue-600 font-semibold">$525/mo</span>
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                            4
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <LineChart className="h-4 w-4 text-blue-600" />
                              What You'll See in the App
                            </h4>
                            <ul className="text-muted-foreground text-sm leading-relaxed space-y-2">
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                                <span>Your debts automatically ordered by balance in the payment schedule</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                                <span>Month-by-month amortization showing exact payment breakdowns</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                                <span>Visual progress bars celebrating each debt elimination</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                                <span>Projected payoff dates that update as you make progress</span>
                              </li>
                            </ul>
                          </div>
                        </div>

                        <div className="p-4 bg-amber-50 rounded-xl border border-amber-200/50">
                          <p className="text-sm text-amber-800">
                            <strong>Note:</strong> The Snowball method may cost slightly more in total interest compared to Avalanche, but
                            research shows people are more likely to stick with it due to the psychological wins from quick debt eliminations.
                          </p>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>
            </section>

            {/* Desktop View Mockup – Snowball Detail */}
            <section className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50 px-6 py-8 shadow-elegant">
              <div className="mx-auto max-w-5xl">
                <div className="max-w-4xl mx-auto">
                  <div className="relative">
                    <div className="rounded-t-xl bg-slate-100 border border-slate-200 px-3 py-1 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-2 bg-white rounded-md px-3 py-0.5 text-[10px] text-slate-500 text-center truncate">
                        owino.app
                      </div>
                    </div>
                    <div className="border-x border-b border-slate-200 rounded-b-xl overflow-hidden bg-white">
                      <img src="/screen4.png" alt="All debts merged into one clear timeline" className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-600 text-center">All debts merged into one clear timeline</p>
                </div>
              </div>
            </section>

            {/* Avalanche Strategy – full expandable section from Features */}
            <section className="relative rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-50 via-white to-pink-50 px-8 py-10 shadow-elegant overflow-hidden">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[360px] h-[360px] bg-purple-200/40 rounded-full blur-3xl" />

              <div className="relative space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100 mb-6">
                    <TrendingDown className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium text-purple-700">Strategy #2</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-purple-700 bg-clip-text text-transparent mb-4">Avalanche Strategy</h2>
                  <p className="text-sm md:text-base text-muted-foreground mb-6 leading-relaxed">
                    Maximize your savings by attacking high-interest debt first. This mathematically optimal approach minimizes the
                    total interest you&apos;ll pay over time.
                  </p>
                  <div className="space-y-3 mb-6">
                    {[
                      "Minimizes total interest paid",
                      "Mathematically optimal approach",
                      "Fastest path to zero debt",
                      "Ideal for analytical minds",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center">
                          <CheckCircle2 className="h-4 w-4 text-purple-600" />
                        </div>
                        <span className="text-foreground text-sm md:text-base">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Collapsible open={isAvalancheOpen} onOpenChange={setIsAvalancheOpen}>
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-center justify-between p-4 bg-purple-100/60 rounded-xl border border-purple-200 hover:bg-purple-100 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <Info className="h-5 w-5 text-purple-600" />
                          <span className="font-medium text-purple-800">How the Avalanche Works</span>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-purple-600 transition-transform duration-300 ${isAvalancheOpen ? "rotate-180" : ""}`}
                        />
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-4">
                      <div className="p-6 bg-card border border-border rounded-2xl shadow-sm space-y-6">
                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                            1
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <Percent className="h-4 w-4 text-purple-600" />
                              Sort by Interest Rate (Highest First)
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              All your debts are automatically sorted from <strong>highest APR to lowest</strong>, regardless of balance.
                              This ensures you eliminate the most expensive debt first.
                            </p>
                            <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                              <p className="text-xs text-muted-foreground mb-2">Example sorting:</p>
                              <div className="space-y-1.5 font-mono text-sm">
                                <div className="flex justify-between text-foreground">
                                  <span>1. Store Card ($450)</span>
                                  <span className="text-purple-600 font-semibold">24.99% APR</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                  <span>2. Credit Card ($3,800)</span>
                                  <span className="text-purple-600 font-semibold">19.99% APR</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                  <span>3. Personal Loan ($8,000)</span>
                                  <span className="text-purple-600 font-semibold">12.5% APR</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                  <span>4. Car Loan ($12,000)</span>
                                  <span className="text-purple-600 font-semibold">5.9% APR</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                            2
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-purple-600" />
                              Attack the Highest Interest First
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              Pay minimum payments on all debts, but throw every extra dollar at the{" "}
                              <strong>highest interest rate debt</strong>. This stops the most expensive interest from compounding.
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                            3
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <TrendingDown className="h-4 w-4 text-purple-600" />
                              The Avalanche Effect
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              When the highest-interest debt is eliminated, that payment <strong>"avalanches" down</strong> to the next
                              highest rate debt. Your savings compound as you eliminate expensive debts first!
                            </p>
                            <div className="mt-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200/50">
                              <p className="text-sm text-purple-800 font-medium mb-2">Why This Saves Money:</p>
                              <div className="space-y-2 text-sm text-muted-foreground">
                                <p>
                                  A $5,000 debt at <strong className="text-purple-600">24.99%</strong> APR costs{" "}
                                  <strong className="text-red-600">$1,250/year</strong> in interest
                                </p>
                                <p>
                                  A $5,000 debt at <strong className="text-purple-600">5.9%</strong> APR costs{" "}
                                  <strong className="text-green-600">$295/year</strong> in interest
                                </p>
                                <p className="pt-2 text-foreground font-medium">
                                  By eliminating high-interest debt first, you prevent the most costly interest from accumulating!
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                            4
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <LineChart className="h-4 w-4 text-purple-600" />
                              What You'll See in the App
                            </h4>
                            <ul className="text-muted-foreground text-sm leading-relaxed space-y-2">
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                                <span>Your debts ordered by interest rate in the payment schedule</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                                <span>Total interest saved comparison vs. minimum payments</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                                <span>Amortization tables showing interest vs. principal each month</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                                <span>Projected savings calculator as you make extra payments</span>
                              </li>
                            </ul>
                          </div>
                        </div>

                        <div className="p-4 bg-amber-50 rounded-xl border border-amber-200/50">
                          <p className="text-sm text-amber-800">
                            <strong>Note:</strong> The Avalanche method saves the most money mathematically, but the first debt might take
                            longer to pay off (if it has a high balance). This requires patience—consider Snowball if you need quicker
                            motivational wins.
                          </p>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>
            </section>

            {/* Desktop View Mockup – Avalanche Detail */}
            <section className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50 px-6 py-8 shadow-elegant">
              <div className="mx-auto max-w-5xl">
                <div className="max-w-4xl mx-auto">
                  <div className="relative">
                    <div className="rounded-t-xl bg-slate-100 border border-slate-200 px-3 py-1 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-2 bg-white rounded-md px-3 py-0.5 text-[10px] text-slate-500 text-center truncate">
                        owino.app
                      </div>
                    </div>
                    <div className="border-x border-b border-slate-200 rounded-b-xl overflow-hidden bg-white">
                      <img src="/screen5.png" alt="Individual debt timeline" className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-600 text-center">Individual debt timeline</p>
                </div>
              </div>
            </section>

            {/* Calendar & Amortization & Tracking */}
            <section className="relative rounded-3xl border border-emerald-500/20 bg-background px-8 py-10 shadow-elegant space-y-8">
              <div className="grid gap-8 md:grid-cols-[1.1fr,0.9fr] items-start">
                <div className="space-y-4">
                  <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
                    <CalendarDays className="h-5 w-5 text-emerald-500" />
                    <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">Calendar Sync</span>
                  </h2>
                  <p className="text-sm md:text-base text-muted-foreground">
                    Never miss a due date again.
                  </p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground">
                    <li>Sync with Google Calendar</li>
                    <li>Sync with Apple Calendar</li>
                    <li>Sync with Outlook</li>
                  </ul>
                  <p className="text-sm md:text-base text-muted-foreground">
                    Your debt plan becomes part of your daily life — effortlessly.
                  </p>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
                    <Table2 className="h-5 w-5 text-emerald-500" />
                    <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">Amortization Tables</span>
                  </h2>
                  <p className="text-sm md:text-base text-muted-foreground">
                    See exactly where every dollar goes.
                  </p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    <li>Principal vs. interest breakdown</li>
                    <li>Month‑by‑month projections</li>
                    <li>Transparent payoff timeline</li>
                    <li>No more guessing.</li>
                    <li>No more surprises.</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
                <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
                  <LineChart className="h-5 w-5 text-emerald-500" />
                  <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">Precision Tracking</span>
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  Every payment, every change, every improvement — tracked automatically.
                </p>
                <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                  <li>Total paid</li>
                  <li>Total remaining</li>
                  <li>Interest saved</li>
                  <li>Strategy effect</li>
                  <li>Progress percentage</li>
                </ul>
                <p className="text-sm md:text-base text-muted-foreground">
                  You see your journey clearly, every step of the way.
                </p>
              </div>
            </section>

            {/* Desktop View Mockup – Full Journey */}
            <section className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50 px-6 py-8 shadow-elegant">
              <div className="mx-auto max-w-5xl">
                <div className="max-w-4xl mx-auto">
                  <div className="relative">
                    <div className="rounded-t-xl bg-slate-100 border border-slate-200 px-3 py-1 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-2 bg-white rounded-md px-3 py-0.5 text-[10px] text-slate-500 text-center truncate">
                        owino.app
                      </div>
                    </div>
                    <div className="border-x border-b border-slate-200 rounded-b-xl overflow-hidden bg-white">
                      <img src="/screen6.png" alt="Payments in calendar" className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-600 text-center">Payments in calendar</p>
                </div>
              </div>
            </section>

            {/* Why now / Banks / Pays for itself */}
            <section className="relative rounded-3xl border border-emerald-500/20 bg-gradient-to-b from-background via-background to-emerald-50/10 px-8 py-10 shadow-elegant space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-800">
                  <Sparkles className="h-3 w-3 text-emerald-500" />
                  The moment we&apos;re in
                </div>
                <h2 className="text-2xl font-semibold bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 bg-clip-text text-transparent">
                  Why This Matters Now
                </h2>
                <div className="rounded-2xl border border-emerald-100 bg-white/70 p-4 space-y-2">
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                    <li>In both the US and EU, household debt is at historic highs.</li>
                    <li>Credit standards are tightening.</li>
                    <li>Refinancing is harder.</li>
                    <li>Interest rates remain elevated.</li>
                  </ul>
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                    <li>The old advice — “just pay more” — isn’t enough.</li>
                    <li>People need precision.</li>
                  </ul>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-1">
                <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Shield className="h-5 w-5 text-rose-500" />
                    <span className="bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 bg-clip-text text-transparent">Banks profit when you stay in debt</span>
                  </h3>
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                    <li>Minimum payments are intentionally low.</li>
                    <li>Interest compounds quietly in the background.</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 p-6 space-y-3 shadow-elegant">
                <h3 className="text-lg font-semibold text-amber-900">Owino pays for itself</h3>
                <ul className="space-y-1.5 text-sm md:text-base text-amber-900 list-disc list-inside">
                  <li>Users will save 10× more in interest than the subscription cost.</li>
                  <li>
                    If they don’t? They get their money back — guaranteed. You tracked with us and did not save on interest? You will
                    get your money back for your continuous plan tracking!
                  </li>
                </ul>
              </div>
            </section>

            {/* Pricing Strategy & Revenue Model */}
            <section className="relative rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-50 via-white to-slate-50 px-8 py-10 shadow-elegant space-y-8">
              <div className="space-y-2 text-center">
                <h2 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-slate-800 via-slate-900 to-emerald-700 bg-clip-text text-transparent">
                  Pricing Strategy &amp; Revenue Model
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  Tiered SaaS model optimized for consumer adoption and high‑value professional use.
                </p>
              </div>

              <div className="grid gap-4 md:gap-6 md:grid-cols-3">
                {/* Free */}
                <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                      Free
                    </p>
                    <p className="text-xs text-slate-500">Get familiar with the platform</p>
                  </div>
                  <p className="text-3xl font-bold text-slate-900">$0</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>
                        Lifetime plans <span className="font-semibold text-emerald-600">(1)</span>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>
                        Debts per plan <span className="font-semibold text-emerald-600">(3)</span>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>
                        Max plan size <span className="font-semibold text-emerald-600">($50,000)</span>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Basic debt tracking</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Platform exploration</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Manual updates</span>
                    </li>
                  </ul>
                </div>

                {/* Plus */}
                <div className="relative flex flex-col rounded-2xl border border-emerald-400 bg-gradient-to-b from-emerald-50 via-white to-emerald-50 p-5 space-y-4 shadow-md">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                    Most popular
                  </div>
                  <div className="space-y-1 pt-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">
                      Plus
                    </p>
                    <p className="text-xs text-slate-500">For serious debt elimination</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-3xl font-extrabold text-slate-900">
                      $15<span className="text-base font-semibold text-slate-500">/mo</span>
                    </p>
                    <p className="text-xs font-semibold text-emerald-700">
                      or $144/year <span className="text-emerald-500">(Save 20%)</span>
                    </p>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>
                        Lifetime plans <span className="font-semibold text-emerald-600">(3)</span>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>
                        Debts per plan <span className="font-semibold text-emerald-600">(7)</span>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>
                        Max plan size <span className="font-semibold text-emerald-600">($500,000)</span>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Avalanche &amp; Snowball</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Auto‑payments</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Changing strategy</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Calendar sync</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Plan snapshots &amp; export</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Payoff budget calculator</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Email notifications</span>
                    </li>
                  </ul>
                </div>

                {/* Pro */}
                <div className="flex flex-col rounded-2xl border border-emerald-900 bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-800 p-5 space-y-4 text-emerald-50">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200">
                      Pro
                    </p>
                    <p className="text-xs text-emerald-200/80">Advisors &amp; complex cases</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-3xl font-extrabold text-white">
                      $100<span className="text-base font-semibold text-emerald-200">/mo</span>
                    </p>
                    <p className="text-xs text-emerald-200/90">or $960/year</p>
                  </div>
                  <div className="mt-1 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200 flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3 text-amber-200" />
                      AI Dynamic Strategy
                    </p>
                    <ul className="space-y-1.5 text-sm text-emerald-50">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        <span>
                          Lifetime plans{" "}
                          <span className="font-semibold text-emerald-100">(Unlimited – 20/month)</span>
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        <span>
                          Debts per plan <span className="font-semibold text-emerald-100">(40)</span>
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        <span>
                          Max plan size <span className="font-semibold text-emerald-100">(Unlimited)</span>
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        <span>Monthly expert consult</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        <span>Multi‑currency plans</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        <span>SMS notifications</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        <span>Share plan (password)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        <span>Milestone rewards</span>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>

              {/* Enterprise */}
              <div className="mt-6">
                <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 space-y-4 w-full">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                      Enterprise
                    </p>
                    <p className="text-xs text-slate-500">Large organizations</p>
                  </div>
                  <p className="text-xl font-bold text-slate-900">Custom</p>
                  <div className="mt-2 grid gap-4 md:grid-cols-2">
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        <span>Custom solutions</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        <span>Bulk licensing</span>
                      </li>
                    </ul>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        <span>Advanced security</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        <span>Priority support</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Why Indiegogo */}
            <section className="relative rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-background via-white to-emerald-50/20 px-8 py-10 shadow-elegant space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-800">
                  <Sparkles className="h-3 w-3 text-emerald-500" />
                  Why Indiegogo
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 bg-clip-text text-transparent">
                  Why Launching on Indiegogo
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  Owino’s core platform is built and publicly prototyped — Indiegogo lets early supporters shape and accelerate what comes next.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                  <p className="text-sm md:text-base font-medium text-slate-800">
                    I am raising funds to:
                  </p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    <li>Finalize the automated execution engine</li>
                    <li>Launch mobile apps (iOS &amp; Android)</li>
                    <li>Implement secure bank auto-sync (not in MVP but this is a long term goal)</li>
                    <li>Strengthen infrastructure and security</li>
                    <li>Scale across US &amp; EU markets</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                  <p className="text-sm md:text-base text-muted-foreground">
                    This campaign allows early supporters to:
                  </p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground">
                    <li>Lock in discounted or lifetime access</li>
                    <li>Get early product access</li>
                  </ul>
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground pt-2 list-disc list-inside">
                    <li>Backing Owino does not provide equity or ownership.</li>
                    <li>Your contribution gives you:</li>
                  </ul>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground">
                    <li>Software access</li>
                    <li>Lifetime plans (limited)</li>
                    <li>Early access perks</li>
                    <li>Supporter recognition</li>
                  </ul>
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground pt-2 list-disc list-inside">
                    <li>You’re helping bring the product to full launch — and benefiting from early pricing in return.</li>
                    <li>Support a fintech focused on real financial relief.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Community-powered launch acceleration */}
            <section className="relative rounded-3xl border border-violet-300/60 bg-gradient-to-br from-violet-50 via-white to-emerald-50 px-8 py-8 shadow-elegant overflow-hidden">
              <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-violet-300/40 blur-3xl" />
              <div className="pointer-events-none absolute -left-24 bottom-0 h-48 w-48 rounded-full bg-emerald-300/35 blur-3xl" />

              <div className="relative space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-violet-700">
                  <Sparkles className="h-3 w-3 text-violet-500" />
                  Community-powered launch acceleration
                </div>

                <h2 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-violet-700 via-emerald-700 to-teal-600 bg-clip-text text-transparent">
                  Fuel the launch — and the round that follows.
                </h2>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-violet-200 bg-white/70 p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">
                      What this campaign unlocks
                    </p>
                    <p className="text-lg md:text-xl font-bold text-violet-800">$50,000 launch boost</p>
                    <p className="text-sm md:text-base text-slate-700">
                      Helps take the working prototype to a{" "}
                      <span className="font-semibold">polished MVP ready for first users and seed investors.</span>
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                      Where we&apos;re headed next
                    </p>
                    <p className="text-lg md:text-xl font-bold text-emerald-900">$1.5M seed after MVP</p>
                    <p className="text-sm md:text-base text-emerald-900/90">
                      Planned raise to scale Owino once the MVP is live and delivering real results.
                    </p>
                  </div>
                </div>

                <p className="text-sm md:text-base text-slate-800 leading-relaxed">
                  Backing this campaign means{" "}
                  <span className="font-semibold">you help push Owino over the line from prototype to fundable company.</span>
                </p>
              </div>
            </section>

            {/* Rewards & Support */}
            <section className="relative rounded-3xl border border-amber-300/70 bg-gradient-to-br from-amber-50 via-white to-amber-50 px-8 py-10 shadow-elegant overflow-hidden">
              <div className="pointer-events-none absolute -right-24 -top-16 h-40 w-40 rounded-full bg-amber-300/40 blur-3xl" />
              <div className="pointer-events-none absolute -left-24 bottom-0 h-40 w-40 rounded-full bg-emerald-200/30 blur-3xl" />

              <div className="relative space-y-6">
                <div className="space-y-3 text-center">
                  <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-800">
                    <Sparkles className="h-3 w-3 text-amber-500" />
                    Rewards &amp; Support
                  </div>
                  <h2 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-amber-700 via-rose-700 to-emerald-700 bg-clip-text text-transparent">
                    Choose a reward that actually moves your debt plan forward.
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {/* $15 – Early Plus Supporter */}
                  <div className="rounded-2xl border border-amber-200 bg-white/80 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Gift className="h-5 w-5 text-amber-500" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$15</span>
                        <span>– Early Plus Supporter</span>
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-slate-800">PLUS plan for 3 months for the price of 1 month</p>
                  </div>

                  {/* $100 – 1-Year Plus Plan */}
                  <div className="rounded-2xl border border-amber-200 bg-white/80 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-amber-500" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$100</span>
                        <span>– 1-Year Plus Plan (Early Plus Bird)</span>
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-slate-800">PLUS for one year at 55% discount</p>
                  </div>

                  {/* $350 – Lifetime Plus (Limited #1) */}
                  <div className="rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 via-white to-amber-50 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-amber-600" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$350</span>
                        <span>
                          – Lifetime Plus (Limited #1){" "}
                          <span className="text-amber-600">(100)</span>
                        </span>
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-slate-800">Lifetime PLUS plan</p>
                  </div>

                  {/* $500 – Lifetime Plus (Limited #2) */}
                  <div className="rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 via-white to-amber-50 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-amber-600" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$500</span>
                        <span>
                          – Lifetime Plus (Limited #2){" "}
                          <span className="text-amber-600">(200)</span>
                        </span>
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-slate-800">Lifetime PLUS plan</p>
                  </div>

                  {/* $100 – Early Pro Supporter */}
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Gift className="h-5 w-5 text-emerald-600" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800 flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$100</span>
                        <span>– Early Pro Supporter</span>
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-slate-800">PRO plan for 3 months for the price of 1 month</p>
                  </div>

                  {/* $550 – 1-Year Pro Plan */}
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-emerald-600" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800 flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$550</span>
                        <span>– 1-Year Pro Plan (Early Pro Bird)</span>
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-slate-800">PRO for one year at 45% discount</p>
                  </div>

                  {/* $2500 – Small Team Support */}
                  <div className="rounded-2xl border border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-emerald-700" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800 flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$2500</span>
                        <span> – Small Team Support</span>
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-slate-800 list-disc list-inside">
                      <li>3x 5-year Lifetime PRO plans</li>
                      <li>Priority feature input</li>
                    </ul>
                  </div>

                  {/* $5000 – Large Team Support */}
                  <div className="rounded-2xl border border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-emerald-700" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800 flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$5000</span>
                        <span> – Large Team Support</span>
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-slate-800 list-disc list-inside">
                      <li>10x 5-year Lifetime PRO plans</li>
                      <li>Priority feature input</li>
                    </ul>
                  </div>

                  {/* $5500 – Strategic Supporter Pack */}
                  <div className="rounded-2xl border border-amber-400 bg-gradient-to-br from-amber-100 via-amber-50 to-emerald-50 p-4 space-y-2 md:col-span-2">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-amber-700" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-900 flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$5500</span>
                        <span> – Strategic Supporter Pack</span>
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-slate-900 list-disc list-inside">
                      <li>Lifetime PRO</li>
                      <li>Priority feature input</li>
                      <li>Invitation to private roadmap calls</li>
                      <li>Name or company listed as a “Founding Sponsor”</li>
                      <li>Custom service adjustment</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Campaign;

