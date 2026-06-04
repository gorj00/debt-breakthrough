import Header from "@/components/Landing/Header";
import Footer from "@/components/Landing/Footer";
import {
  BrowserMockup,
  CampaignContent,
  CampaignShell,
  Eyebrow,
  Section,
  SectionCard,
  SectionTitle,
} from "@/components/campaign/CampaignV2Primitives";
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

const CampaignV2 = () => {
  const [isSnowballOpen, setIsSnowballOpen] = useState(true);
  const [isAvalancheOpen, setIsAvalancheOpen] = useState(true);
  return (
    <CampaignShell>
      <Header />
      <CampaignContent>

            <Section className="!border-t-0 !pt-0">

              <div className="relative grid gap-10 md:grid-cols-[minmax(0,1.4fr),minmax(0,1fr)] items-stretch">
                <div className="space-y-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground">
                    <Sparkles className="h-3 w-3 text-primary" />
                    Debt Freedom • Indiegogo
                  </div>

                  <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-semibold leading-tight tracking-tight">
                    <span className="block text-foreground">Take Control of Your</span>
                    <span className="block text-foreground">Debt.</span>
                    <span className="mt-2 inline-block text-primary">For Real.</span>
                  </h1>

                  <div className="space-y-2 text-base md:text-lg text-muted-foreground leading-relaxed">
                    <p>Debt isn’t just a number on a screen.</p>
                    <p>It’s stress in the background of your life.</p>
                    <p>You make payments every month.</p>
                    <p>You’re responsible.</p>
                    <p>You’re trying.</p>
                    <p className="font-semibold text-foreground">But the balance barely moves.</p>
                  </div>
                </div>

                <div className="flex items-stretch">
                  <div className="w-full rounded-xl border border-primary/20 bg-primary/[0.06] px-6 py-6 text-sm md:text-base">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Target className="h-4 w-4 text-primary" />
                      </div>
                      <p className="font-semibold tracking-wide text-foreground uppercase text-[11px] md:text-xs">
                        The questions that keep you up at night
                      </p>
                    </div>
                    <ul className="space-y-2.5">
                        {[
                          "Am I paying the right debt first?",
                          "Am I wasting money on interest?",
                          "How long will this actually take?",
                        ].map((q, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                            </div>
                            <span className="font-medium text-foreground">{q}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="pt-3 text-sm text-muted-foreground leading-relaxed">
                        It’s waking up at night wondering how you’ll make it through another month.
                        That uncertainty is exhausting.
                      </p>

                      <div className="mt-6 rounded-lg border border-border overflow-hidden">
                        <img
                          src="https://owino.app/lovable-uploads/41de47ed-b46e-4405-af99-a79202a87dde.png"
                          alt="Person feeling overwhelmed by debt and bills"
                          className="w-full h-36 md:h-44 object-cover"
                        />
                      </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* It Tells You */}
            <Section>
              <SectionCard accent="green" className="p-6 md:p-8">
                <div className="grid gap-10 md:grid-cols-[1fr,0.85fr] md:items-start">
                  <div className="space-y-6">
                    <Eyebrow icon={Zap} accent="green">Adaptive execution</Eyebrow>
                    <SectionTitle as="h2">It tells you exactly what to do.</SectionTitle>
                    <ul className="space-y-3 text-base md:text-lg text-foreground">
                      <li className="flex items-center gap-3">
                        <DollarSign className="h-5 w-5 text-primary shrink-0" />
                        <span className="font-medium">Exactly what to pay</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-primary shrink-0" />
                        <span className="font-medium">Exactly when</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Coins className="h-5 w-5 text-primary shrink-0" />
                        <span className="font-medium">Exactly how much</span>
                      </li>
                    </ul>
                    <p className="text-lg md:text-xl font-semibold text-foreground">
                      Life happens — and Owino adapts instantly.
                    </p>
                    <ul className="space-y-3 text-sm md:text-base text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary/80 shrink-0 mt-0.5" />
                        <span>Missed a payment? The plan recalculates.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary/80 shrink-0 mt-0.5" />
                        <span>Got extra cash? The timeline shortens.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary/80 shrink-0 mt-0.5" />
                        <span>Budget changed? Everything adjusts automatically.</span>
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-lg border border-primary/15 overflow-hidden bg-background">
                    <img
                      src="/couple-budgeting.webp"
                      alt="Couple budgeting together"
                      className="w-full h-auto object-cover aspect-[4/3]"
                    />
                  </div>
                </div>
              </SectionCard>
            </Section>

            {/* System is rigged / Why Owino exists */}
            <Section className="grid gap-8 md:grid-cols-[1.2fr,0.8fr]">
              <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                  When debt becomes a trap
                </p>
                <p>
                  <span className="font-semibold text-foreground">Millions feel trapped</span>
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
              <div className="space-y-3 rounded-xl border border-emerald-100 bg-emerald-50/40 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  The Problem Isn’t Effort. It’s Strategy.
                </p>
                <p className="text-sm md:text-base text-foreground leading-relaxed">
                  Owino is built for one purpose: to help people to tackle their debt with clarity, confidence, and dignity.
                </p>
                <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                  <li>Not by lecturing.</li>
                  <li>Not by shaming.</li>
                  <li>Not by telling you to “just budget better.”</li>
                </ul>
                <p className="text-sm md:text-base text-foreground leading-relaxed font-medium">
                  But by giving you something you’ve never had before:
                </p>
                <p className="text-sm md:text-base font-semibold text-foreground leading-relaxed">
                  A clear, automated, step‑by‑step path out of debt — one that adapts to your life, not the other way around.
                </p>
                <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                  <li>Most people don’t lack discipline.</li>
                  <li>They lack a clear, adaptive system.</li>
                </ul>
              </div>
            </Section>

            {/* What Makes Owino Different */}
            <Section>
              <div className="grid gap-8 md:grid-cols-[1.2fr,0.8fr] items-start">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-muted/50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    <Target className="h-3 w-3 text-primary" />
                    What Makes Owino Different
                  </div>
                  <ul className="space-y-1.5 text-base md:text-lg text-foreground leading-relaxed list-disc list-inside">
                    <li>Owino is not a budgeting app.</li>
                    <li>It’s not a calculator.</li>
                    <li>It’s not a spreadsheet.</li>
                    <li>It’s not a motivational quote generator.</li>
                  </ul>
                  <div className="inline-flex items-center gap-2 rounded-full bg-muted/50 px-3 py-1 text-xs md:text-sm font-semibold tracking-wide text-foreground">
                    <Sparkles className="h-3 w-3 text-primary" />
                    <span>Precision debt‑elimination engine</span>
                  </div>
                  <ul className="space-y-2 text-sm md:text-base text-foreground">
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>Calculates the optimal payment for every debt</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>Adapts instantly when life or your budget changes</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>Shows your exact debt‑free date</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>Tracks every dollar of interest saved</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>Gives you momentum through real, visible progress</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-muted/50 border border-border px-5 py-4 space-y-3">
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                    <li>Your plan evolves with you, not against you.</li>
                    <li>No spreadsheets.</li>
                    <li>No guesswork.</li>
                    <li>No second-guessing yourself.</li>
                  </ul>
                  <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-100 px-3 py-2 text-sm md:text-base text-foreground">
                    <Heart className="h-4 w-4 text-emerald-600" />
                    <span className="font-semibold">And most importantly: It gives you hope.</span>
                  </div>
                </div>
              </div>
            </Section>

            {/* Desktop View Mockups */}
            <Section>
              <BrowserMockup
                src="/screen1.png"
                alt="Plan overview"
                caption="Plan overview"
                label="A glimpse inside Owino"
              />
            </Section>

            {/* Core Feature: Smart Execution */}
            <Section className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                <Target className="h-3 w-3 text-primary" />
                Core Feature
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold">Smart Execution</h2>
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
            </Section>

            {/* Desktop View Mockup – Progress & Savings */}
            <Section>
              <BrowserMockup
                src="/screen3.png"
                alt="Progress & savings view"
                caption="Progress & savings" />
            </Section>

            {/* The Three Strategies That Change Everything */}
            <Section className="space-y-8">
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-semibold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span>The Three Strategies That Change Everything</span>
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  These are the heart of Owino — and the reason people finally escape debt.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-1">
                <div className="rounded-xl border border-border border-l-[3px] border-l-blue-500 bg-card p-6 space-y-3">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-600" />
                    Snowball Strategy — For Motivation &amp; Momentum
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

                <div className="rounded-xl border border-border border-l-[3px] border-l-emerald-500 bg-card p-6 space-y-3">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-emerald-600" />
                    Avalanche Strategy — For Maximum Interest Savings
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

              <div className="rounded-xl border border-border bg-blue-50/30 p-6 space-y-3">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-600" />
                  AI Hybrid Strategy — For Dynamic Debts
                </h3>
                <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                  <li>Snowball or Avalanche are best for static debts, but they fall short when the interest rate changes dynamically!</li>
                  <li>Such debts require more math and strategizing! Owino will be able to do that for you and bring the same benefits as Snowball or Avalanche</li>
                </ul>
              </div>
            </Section>

            {/* Desktop View Mockup – Strategy Overview */}
            <Section>
              <BrowserMockup
                src="/screen2.png"
                alt="Smart strategy pick helper"
                caption="Smart strategy pick helper" />
            </Section>

            {/* Snowball Strategy – full expandable section from Features */}
            <Section>

              <div className="relative space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted mb-6">
                    <Target className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">Strategy #1</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-semibold mb-4">Snowball Strategy</h2>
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
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-foreground text-sm md:text-base">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Collapsible open={isSnowballOpen} onOpenChange={setIsSnowballOpen}>
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border hover:bg-muted cursor-pointer">
                        <div className="flex items-center gap-3">
                          <Info className="h-5 w-5 text-primary" />
                          <span className="font-medium text-foreground">How the Snowball Works</span>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-primary transition-transform duration-200 ${isSnowballOpen ? "rotate-180" : ""}`}
                        />
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-4">
                      <div className="p-6 bg-card border border-border rounded-2xl space-y-6">
                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            1
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <ArrowDownUp className="h-4 w-4 text-primary" />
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
                                  <span className="text-primary font-semibold">$450</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                  <span>2. Medical Bill</span>
                                  <span className="text-primary font-semibold">$1,200</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                  <span>3. Credit Card</span>
                                  <span className="text-primary font-semibold">$3,800</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                  <span>4. Car Loan</span>
                                  <span className="text-primary font-semibold">$12,000</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            2
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-primary" />
                              Focus Extra Payments on #1
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              Pay minimum payments on all debts, but direct any{" "}
                              <strong>extra money toward the smallest debt</strong>. This accelerates its payoff dramatically.
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            3
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <Zap className="h-4 w-4 text-primary" />
                              The Snowball Effect
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              When the smallest debt is paid off, take <strong>its entire payment amount</strong> and add it
                              to the next debt&apos;s minimum payment. Your payment power grows like a snowball rolling downhill!
                            </p>
                            <div className="mt-3 p-4 bg-muted/40 rounded-xl border border-border/50">
                              <p className="text-sm text-foreground font-medium mb-2">Example Snowball Growth:</p>
                              <div className="space-y-2 text-sm">
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 rounded-full bg-primary" />
                                  <span className="text-foreground">
                                    Debt 1: $150/mo → <span className="text-primary font-medium">PAID OFF!</span>
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-4 h-4 rounded-full bg-primary" />
                                  <span className="text-foreground">
                                    Debt 2: $75 min + $150 = <span className="text-primary font-semibold">$225/mo</span>
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-5 h-5 rounded-full bg-primary" />
                                  <span className="text-foreground">
                                    Debt 3: $100 min + $225 = <span className="text-primary font-semibold">$325/mo</span>
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-6 h-6 rounded-full bg-primary" />
                                  <span className="text-foreground">
                                    Debt 4: $200 min + $325 = <span className="text-primary font-semibold">$525/mo</span>
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            4
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <LineChart className="h-4 w-4 text-primary" />
                              What You'll See in the App
                            </h4>
                            <ul className="text-muted-foreground text-sm leading-relaxed space-y-2">
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Your debts automatically ordered by balance in the payment schedule</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Month-by-month amortization showing exact payment breakdowns</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Visual progress bars celebrating each debt elimination</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Projected payoff dates that update as you make progress</span>
                              </li>
                            </ul>
                          </div>
                        </div>

                        <div className="p-4 bg-muted/40 rounded-xl border border-border/50">
                          <p className="text-sm text-foreground">
                            <strong>Note:</strong> The Snowball method may cost slightly more in total interest compared to Avalanche, but
                            research shows people are more likely to stick with it due to the psychological wins from quick debt eliminations.
                          </p>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>
            </Section>

            {/* Desktop View Mockup – Snowball Detail */}
            <Section>
              <BrowserMockup
                src="/screen4.png"
                alt="All debts merged into one clear timeline"
                caption="All debts merged into one clear timeline" />
            </Section>

            {/* Avalanche Strategy – full expandable section from Features */}
            <Section>

              <div className="relative space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted mb-6">
                    <TrendingDown className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">Strategy #2</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-semibold mb-4">Avalanche Strategy</h2>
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
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-foreground text-sm md:text-base">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Collapsible open={isAvalancheOpen} onOpenChange={setIsAvalancheOpen}>
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border hover:bg-muted cursor-pointer">
                        <div className="flex items-center gap-3">
                          <Info className="h-5 w-5 text-primary" />
                          <span className="font-medium text-foreground">How the Avalanche Works</span>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-primary transition-transform duration-200 ${isAvalancheOpen ? "rotate-180" : ""}`}
                        />
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-4">
                      <div className="p-6 bg-card border border-border rounded-2xl space-y-6">
                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            1
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <Percent className="h-4 w-4 text-primary" />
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
                                  <span className="text-primary font-semibold">24.99% APR</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                  <span>2. Credit Card ($3,800)</span>
                                  <span className="text-primary font-semibold">19.99% APR</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                  <span>3. Personal Loan ($8,000)</span>
                                  <span className="text-primary font-semibold">12.5% APR</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                  <span>4. Car Loan ($12,000)</span>
                                  <span className="text-primary font-semibold">5.9% APR</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            2
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-primary" />
                              Attack the Highest Interest First
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              Pay minimum payments on all debts, but throw every extra dollar at the{" "}
                              <strong>highest interest rate debt</strong>. This stops the most expensive interest from compounding.
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            3
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <TrendingDown className="h-4 w-4 text-primary" />
                              The Avalanche Effect
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              When the highest-interest debt is eliminated, that payment <strong>"avalanches" down</strong> to the next
                              highest rate debt. Your savings compound as you eliminate expensive debts first!
                            </p>
                            <div className="mt-3 p-4 bg-muted/40 rounded-xl border border-border/50">
                              <p className="text-sm text-foreground font-medium mb-2">Why This Saves Money:</p>
                              <div className="space-y-2 text-sm text-muted-foreground">
                                <p>
                                  A $5,000 debt at <strong className="text-primary">24.99%</strong> APR costs{" "}
                                  <strong className="text-destructive">$1,250/year</strong> in interest
                                </p>
                                <p>
                                  A $5,000 debt at <strong className="text-primary">5.9%</strong> APR costs{" "}
                                  <strong className="text-primary">$295/year</strong> in interest
                                </p>
                                <p className="pt-2 text-foreground font-medium">
                                  By eliminating high-interest debt first, you prevent the most costly interest from accumulating!
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            4
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <LineChart className="h-4 w-4 text-primary" />
                              What You'll See in the App
                            </h4>
                            <ul className="text-muted-foreground text-sm leading-relaxed space-y-2">
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Your debts ordered by interest rate in the payment schedule</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Total interest saved comparison vs. minimum payments</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Amortization tables showing interest vs. principal each month</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Projected savings calculator as you make extra payments</span>
                              </li>
                            </ul>
                          </div>
                        </div>

                        <div className="p-4 bg-muted/40 rounded-xl border border-border/50">
                          <p className="text-sm text-foreground">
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
            </Section>

            {/* Desktop View Mockup – Avalanche Detail */}
            <Section>
              <BrowserMockup
                src="/screen5.png"
                alt="Individual debt timeline"
                caption="Individual debt timeline" />
            </Section>

            {/* Calendar & Amortization & Tracking */}
            <Section className="space-y-8">
              <div className="grid gap-8 md:grid-cols-[1.1fr,0.9fr] items-start">
                <div className="space-y-4">
                  <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
                    <CalendarDays className="h-5 w-5 text-primary" />
                    Calendar Sync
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
                    <Table2 className="h-5 w-5 text-primary" />
                    Amortization Tables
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
                  <LineChart className="h-5 w-5 text-primary" />
                  Precision Tracking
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
            </Section>

            {/* Desktop View Mockup – Full Journey */}
            <Section>
              <BrowserMockup
                src="/screen6.png"
                alt="Payments in calendar"
                caption="Payments in calendar" />
            </Section>

            {/* Why now / Banks / Pays for itself */}
            <Section className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground">
                  <Sparkles className="h-3 w-3 text-primary" />
                  The moment we&apos;re in
                </div>
                <h2 className="text-2xl font-semibold">
                  Why This Matters Now
                </h2>
                <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-2">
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
                    <Shield className="h-5 w-5 text-primary" />
                    Banks profit when you stay in debt
                  </h3>
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                    <li>Minimum payments are intentionally low.</li>
                    <li>Interest compounds quietly in the background.</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                <h3 className="text-lg font-semibold text-foreground">Owino pays for itself</h3>
                <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                  <li>Users will save 10× more in interest than the subscription cost.</li>
                  <li>
                    If they don’t? They get their money back — guaranteed. You tracked with us and did not save on interest? You will
                    get your money back for your continuous plan tracking!
                  </li>
                </ul>
              </div>
            </Section>

            {/* Pricing Strategy & Revenue Model */}
            <Section className="space-y-8">
              <div className="space-y-2 text-center">
                <h2 className="text-2xl md:text-3xl font-semibold">
                  Pricing Strategy &amp; Revenue Model
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  Tiered SaaS model optimized for consumer adoption and high‑value professional use.
                </p>
              </div>

              <div className="grid gap-4 md:gap-6 md:grid-cols-3">
                {/* Free */}
                <div className="flex flex-col rounded-2xl border border-border bg-background p-5 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Free
                    </p>
                    <p className="text-xs text-muted-foreground">Get familiar with the platform</p>
                  </div>
                  <p className="text-3xl font-semibold text-foreground">$0</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>
                        Lifetime plans <span className="font-semibold text-primary">(1)</span>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>
                        Debts per plan <span className="font-semibold text-primary">(3)</span>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>
                        Max plan size <span className="font-semibold text-primary">($50,000)</span>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Basic debt tracking</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Platform exploration</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Manual updates</span>
                    </li>
                  </ul>
                </div>

                {/* Plus */}
                <div className="relative flex flex-col rounded-2xl border border-primary/20 bg-card p-5 space-y-4">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                    Most popular
                  </div>
                  <div className="space-y-1 pt-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground">
                      Plus
                    </p>
                    <p className="text-xs text-muted-foreground">For serious debt elimination</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-3xl font-semibold text-foreground">
                      $15<span className="text-base font-medium text-muted-foreground">/mo</span>
                    </p>
                    <p className="text-xs font-semibold text-foreground">
                      or $144/year <span className="text-primary">(Save 20%)</span>
                    </p>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-sm text-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>
                        Lifetime plans <span className="font-semibold text-primary">(3)</span>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>
                        Debts per plan <span className="font-semibold text-primary">(7)</span>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>
                        Max plan size <span className="font-semibold text-primary">($500,000)</span>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Avalanche &amp; Snowball</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Auto‑payments</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Changing strategy</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Calendar sync</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Plan snapshots &amp; export</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Payoff budget calculator</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Email notifications</span>
                    </li>
                  </ul>
                </div>

                {/* Pro */}
                <div className="flex flex-col rounded-2xl border border-border bg-card p-5 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Pro
                    </p>
                    <p className="text-xs text-muted-foreground">Advisors &amp; complex cases</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-3xl font-semibold text-foreground">
                      $100<span className="text-base font-medium text-muted-foreground">/mo</span>
                    </p>
                    <p className="text-xs text-muted-foreground">or $960/year</p>
                  </div>
                  <div className="mt-1 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3 text-primary" />
                      AI Dynamic Strategy
                    </p>
                    <ul className="space-y-1.5 text-sm text-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>
                          Lifetime plans{" "}
                          <span className="font-semibold text-foreground">(Unlimited – 20/month)</span>
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>
                          Debts per plan <span className="font-semibold text-foreground">(40)</span>
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>
                          Max plan size <span className="font-semibold text-foreground">(Unlimited)</span>
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>Monthly expert consult</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>Multi‑currency plans</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>SMS notifications</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>Share plan (password)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>Milestone rewards</span>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>

              {/* Enterprise */}
              <div className="mt-6">
                <div className="flex flex-col rounded-2xl border border-border bg-background p-6 space-y-4 w-full">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Enterprise
                    </p>
                    <p className="text-xs text-muted-foreground">Large organizations</p>
                  </div>
                  <p className="text-xl font-bold text-foreground">Custom</p>
                  <div className="mt-2 grid gap-4 md:grid-cols-2">
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>Custom solutions</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>Bulk licensing</span>
                      </li>
                    </ul>
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>Advanced security</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>Priority support</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </Section>

            {/* Why Indiegogo */}
            <Section className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground">
                  <Sparkles className="h-3 w-3 text-primary" />
                  Why Indiegogo
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold">
                  Why Launching on Indiegogo
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  Owino’s core platform is built and publicly prototyped — Indiegogo lets early supporters shape and accelerate what comes next.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                  <p className="text-sm md:text-base font-medium text-foreground">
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
            </Section>

            {/* Community-powered launch acceleration */}
            <Section>

              <div className="relative space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-foreground">
                  <Sparkles className="h-3 w-3 text-primary" />
                  Community-powered launch acceleration
                </div>

                <h2 className="text-2xl md:text-3xl font-semibold">
                  Fuel the launch — and the round that follows.
                </h2>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      What this campaign unlocks
                    </p>
                    <p className="text-lg md:text-xl font-bold text-foreground">$50,000 launch boost</p>
                    <p className="text-sm md:text-base text-muted-foreground">
                      Helps take the working prototype to a{" "}
                      <span className="font-semibold">polished MVP ready for first users and seed investors.</span>
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                      Where we&apos;re headed next
                    </p>
                    <p className="text-lg md:text-xl font-bold text-foreground">$1.5M seed after MVP</p>
                    <p className="text-sm md:text-base text-foreground/90">
                      Planned raise to scale Owino once the MVP is live and delivering real results.
                    </p>
                  </div>
                </div>

                <p className="text-sm md:text-base text-foreground leading-relaxed">
                  Backing this campaign means{" "}
                  <span className="font-semibold">you help push Owino over the line from prototype to fundable company.</span>
                </p>
              </div>
            </Section>

            {/* Rewards & Support */}
            <Section>

              <div className="relative space-y-6">
                <div className="space-y-3 text-center">
                  <div className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-foreground">
                    <Sparkles className="h-3 w-3 text-primary" />
                    Rewards &amp; Support
                  </div>
                  <h2 className="text-2xl md:text-3xl font-semibold">
                    Choose a reward that actually moves your debt plan forward.
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {/* $15 – Early Plus Supporter */}
                  <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Gift className="h-5 w-5 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$15</span>
                        <span>– Early Plus Supporter</span>
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-foreground">PLUS plan for 3 months for the price of 1 month</p>
                  </div>

                  {/* $100 – 1-Year Plus Plan */}
                  <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$100</span>
                        <span>– 1-Year Plus Plan (Early Plus Bird)</span>
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-foreground">PLUS for one year at 55% discount</p>
                  </div>

                  {/* $350 – Lifetime Plus (Limited #1) */}
                  <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$350</span>
                        <span>
                          – Lifetime Plus (Limited #1){" "}
                          <span className="text-primary">(100)</span>
                        </span>
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-foreground">Lifetime PLUS plan</p>
                  </div>

                  {/* $500 – Lifetime Plus (Limited #2) */}
                  <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$500</span>
                        <span>
                          – Lifetime Plus (Limited #2){" "}
                          <span className="text-primary">(200)</span>
                        </span>
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-foreground">Lifetime PLUS plan</p>
                  </div>

                  {/* $100 – Early Pro Supporter */}
                  <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Gift className="h-5 w-5 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$100</span>
                        <span>– Early Pro Supporter</span>
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-foreground">PRO plan for 3 months for the price of 1 month</p>
                  </div>

                  {/* $550 – 1-Year Pro Plan */}
                  <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$550</span>
                        <span>– 1-Year Pro Plan (Early Pro Bird)</span>
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-foreground">PRO for one year at 45% discount</p>
                  </div>

                  {/* $2500 – Small Team Support */}
                  <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-foreground" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$2500</span>
                        <span> – Small Team Support</span>
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                      <li>3x 5-year Lifetime PRO plans</li>
                      <li>Priority feature input</li>
                    </ul>
                  </div>

                  {/* $5000 – Large Team Support */}
                  <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-foreground" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$5000</span>
                        <span> – Large Team Support</span>
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                      <li>10x 5-year Lifetime PRO plans</li>
                      <li>Priority feature input</li>
                    </ul>
                  </div>

                  {/* $5500 – Strategic Supporter Pack */}
                  <div className="rounded-2xl border border-primary/25 bg-card p-4 space-y-2 md:col-span-2">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-foreground" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground flex items-baseline gap-1">
                        <span className="text-sm md:text-base">$5500</span>
                        <span> – Strategic Supporter Pack</span>
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                      <li>Lifetime PRO</li>
                      <li>Priority feature input</li>
                      <li>Invitation to private roadmap calls</li>
                      <li>Name or company listed as a “Founding Sponsor”</li>
                      <li>Custom service adjustment</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Section>
      </CampaignContent>
      <Footer />
    </CampaignShell>
  );
};

export default CampaignV2;

