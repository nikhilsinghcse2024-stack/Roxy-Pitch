import React, { useEffect } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Instagram,
  Mail,
  MessageCircle,
  Minus,
} from 'lucide-react';
import { PITCH_CONFIG } from './config/pitchConfig';
import { DoodleUnderline, InteractiveDoodle } from './components/Doodles';
import { MonthlyCalendarIllustration, SalonImage } from './components/Illustrations';
import { AnimatedCounter, Reveal, ScrollProgressBar } from './components/MotionPrimitives';
import { FloatingWhatsAppButton, TopBar } from './components/TopBarAndSticky';
import { FeedComparisonSection } from './components/FeedComparisonSection';
import { EndToEndSection } from './components/EndToEndSection';

export default function App() {
  // Keep CSS theme variables synced with PITCH_CONFIG.colors
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-ivory', PITCH_CONFIG.colors.ivory);
    root.style.setProperty('--color-blush', PITCH_CONFIG.colors.blush);
    root.style.setProperty('--color-gold', PITCH_CONFIG.colors.gold);
    root.style.setProperty('--color-plum', PITCH_CONFIG.colors.plum);
    root.style.setProperty('--color-sage', PITCH_CONFIG.colors.sage);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#FBF7F2] text-[#3B1F2B] selection:bg-[#F3D9D2] selection:text-[#3B1F2B]">
      <ScrollProgressBar />
      <TopBar />

      <main>
        {/* ===================================================================
            1. HERO
        =================================================================== */}
        <section className="relative overflow-hidden bg-salon-glow pt-10 pb-16 sm:pt-16 sm:pb-24">
          {/* Light floating decorative doodles (tap any doodle for sparkle easter egg) */}
          <div className="pointer-events-none absolute inset-0 mx-auto max-w-6xl">
            <div className="pointer-events-auto absolute top-8 right-6 sm:right-16 animate-float-slow hidden sm:block">
              <InteractiveDoodle kind="scissors" size={44} label="Floating scissors doodle" />
            </div>
            <div className="pointer-events-auto absolute bottom-12 left-6 sm:left-10 animate-float-delayed hidden lg:block">
              <InteractiveDoodle kind="sparkles" size={38} label="Floating sparkles doodle" />
            </div>
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Copy Column */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#A88346]">
                  <span>{PITCH_CONFIG.hero.eyebrow}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#674755]">{PITCH_CONFIG.client.instagramHandle}</span>
                </div>

                <p className="mt-4 text-base sm:text-lg font-medium text-[#3B1F2B]/85">
                  {PITCH_CONFIG.hero.greeting}
                </p>

                <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-[#3B1F2B] leading-[1.12]">
                  {PITCH_CONFIG.hero.headline}
                </h1>
                <DoodleUnderline className="mt-3" />

                <p className="mt-6 max-w-xl text-base sm:text-lg text-[#674755] leading-relaxed">
                  {PITCH_CONFIG.hero.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#what-roxys-gets"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#3B1F2B] px-6 py-3.5 text-sm sm:text-base font-medium text-[#FBF7F2] shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#522D3D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF7F2]"
                  >
                    <span>{PITCH_CONFIG.hero.primaryCta}</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={PITCH_CONFIG.agency.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#3B1F2B]/20 bg-[#FFFFFF] px-6 py-3.5 text-sm sm:text-base font-medium text-[#3B1F2B] transition-all duration-150 hover:border-[#C9A66B] hover:bg-[#F3D9D2]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF7F2]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#A88346]" aria-hidden="true" />
                    <span>{PITCH_CONFIG.hero.secondaryCta}</span>
                  </a>
                </div>

                {/* Gentle mobile-visible doodle row */}
                <div className="mt-8 flex items-center gap-3">
                  <InteractiveDoodle kind="lipstick" size={34} label="Lipstick doodle" />
                  <InteractiveDoodle kind="polish" size={34} label="Nail polish doodle" />
                  <InteractiveDoodle kind="heart" size={32} label="Heart doodle" />
                  <span className="text-xs text-[#674755]">
                    Prepared exclusively for {PITCH_CONFIG.client.salonName}, {PITCH_CONFIG.client.city}
                  </span>
                </div>
              </div>

              {/* Right Phone Mockup Illustration */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
                  <div className="overflow-hidden rounded-[2.25rem] border border-[#C9A66B]/35 bg-[#FBF7F2] p-2 shadow-sm">
                    <SalonImage
                      src={PITCH_CONFIG.images.heroPhone}
                      alt="Pastel illustration of Roxy's Unisex Salon Instagram phone feed"
                      aspectClass="aspect-[3/4]"
                      className="rounded-[1.85rem]"
                      fallbackTitle="Roxy's Instagram Feed"
                    />
                  </div>
                  <div className="absolute -bottom-4 -left-4 rounded-full bg-[#FFFFFF] p-1.5 shadow-sm border border-[#3B1F2B]/10 animate-float-slow">
                    <InteractiveDoodle kind="star" size={36} label="Star doodle" />
                  </div>
                  <div className="absolute -top-4 -right-3 rounded-full bg-[#FFFFFF] p-1.5 shadow-sm border border-[#3B1F2B]/10 animate-float-delayed">
                    <InteractiveDoodle kind="dryer" size={36} label="Hair dryer doodle" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            2. WHAT ROXY'S GETS
        =================================================================== */}
        <section id="what-roxys-gets" className="py-16 sm:py-24 bg-[#FFFFFF] border-y border-[#3B1F2B]/8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <div className="overflow-hidden rounded-3xl border border-[#3B1F2B]/10 bg-[#FBF7F2] p-3">
                    <SalonImage
                      src={PITCH_CONFIG.images.salonTools}
                      alt="Pastel salon tools flatlay illustration with scissors, dryer, brush and comb"
                      aspectClass="aspect-square"
                      className="rounded-2xl"
                      fallbackTitle="Salon Craft & Care"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 order-1 lg:order-2">
                  <div className="flex items-center gap-3">
                    <p className="text-sm font-medium tracking-wide text-[#A88346]">
                      The Promise
                    </p>
                    <InteractiveDoodle kind="scissors" size={32} label="Tap scissors doodle" />
                  </div>

                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#3B1F2B]">
                    {PITCH_CONFIG.whatGets.title}
                  </h2>

                  <p className="mt-5 font-display text-xl sm:text-2xl font-medium text-[#3B1F2B] leading-snug">
                    {PITCH_CONFIG.whatGets.lead}
                  </p>

                  <p className="mt-4 text-base sm:text-lg text-[#674755] leading-relaxed">
                    {PITCH_CONFIG.whatGets.body}
                  </p>

                  <div className="mt-7 rounded-2xl border border-[#C9A66B]/30 bg-[#FBF7F2] p-5">
                    <p className="text-sm sm:text-base text-[#3B1F2B]">
                      {PITCH_CONFIG.whatGets.note}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================================================================
            3. THE LOOK WE WILL BUILD
        =================================================================== */}
        <FeedComparisonSection />

        {/* ===================================================================
            4. WHAT WE HANDLE END TO END
        =================================================================== */}
        <EndToEndSection />

        {/* ===================================================================
            5. WHAT YOU GET EVERY MONTH
        =================================================================== */}
        <section id="monthly-deliverables" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <p className="text-sm font-medium tracking-wide text-[#A88346]">
                    Monthly Deliverables
                  </p>
                  <InteractiveDoodle kind="polish" size={32} label="Tap nail polish doodle" />
                </div>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#3B1F2B]">
                  {PITCH_CONFIG.monthlyDeliverables.title}
                </h2>
                <p className="mt-3 text-base sm:text-lg text-[#674755]">
                  {PITCH_CONFIG.monthlyDeliverables.subtitle}
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PITCH_CONFIG.monthlyDeliverables.items.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-[#3B1F2B]/10 bg-[#FFFFFF] p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-[#C9A66B]/60">
                    <div>
                      <div className="font-display text-4xl font-semibold text-[#3B1F2B] tabular-nums">
                        {item.count !== null ? (
                          <AnimatedCounter target={item.count} suffix={item.suffix || ''} />
                        ) : (
                          <span>{item.badgeText}</span>
                        )}
                      </div>
                      <h3 className="mt-3 font-display text-lg font-semibold text-[#3B1F2B]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#674755] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.12}>
              <p className="mt-6 text-sm text-[#674755]">
                {PITCH_CONFIG.monthlyDeliverables.footnote}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ===================================================================
            6. HOW A MONTH RUNS
        =================================================================== */}
        <section className="py-16 sm:py-24 bg-[#FFFFFF] border-y border-[#3B1F2B]/8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <Reveal>
                  <div className="flex items-center gap-3">
                    <p className="text-sm font-medium tracking-wide text-[#A88346]">
                      Monthly Rhythm
                    </p>
                    <InteractiveDoodle kind="star" size={30} label="Tap star doodle" />
                  </div>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#3B1F2B]">
                    {PITCH_CONFIG.monthFlow.title}
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-[#674755]">
                    {PITCH_CONFIG.monthFlow.subtitle}
                  </p>
                  <div className="mt-8 flex justify-center lg:justify-start">
                    <MonthlyCalendarIllustration />
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-7">
                <ol className="relative space-y-5">
                  {PITCH_CONFIG.monthFlow.steps.map((step, index) => (
                    <Reveal key={step.title} delay={index * 0.05}>
                      <li className="flex gap-4 sm:gap-6 rounded-3xl border border-[#3B1F2B]/10 bg-[#FBF7F2] p-5 sm:p-6">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3D9D2] font-display text-base font-semibold text-[#3B1F2B] tabular-nums">
                          0{index + 1}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold tracking-wide text-[#A88346]">
                            {step.timeframe}
                          </p>
                          <h3 className="mt-1 font-display text-xl font-semibold text-[#3B1F2B]">
                            {step.title}
                          </h3>
                          <p className="mt-2 text-sm sm:text-base text-[#674755] leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            7. WHY UPSCALE VS HIRING ONE PERSON
        =================================================================== */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <p className="text-sm font-medium tracking-wide text-[#A88346]">
                    Side-by-Side Comparison
                  </p>
                  <InteractiveDoodle kind="heart" size={30} label="Tap heart doodle" />
                </div>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#3B1F2B]">
                  {PITCH_CONFIG.comparison.title}
                </h2>
                <p className="mt-3 text-base sm:text-lg text-[#674755]">
                  {PITCH_CONFIG.comparison.subtitle}
                </p>
              </div>
            </Reveal>

            {/* Desktop & Mobile clean comparison container */}
            <Reveal delay={0.08}>
              <div className="mt-10 overflow-hidden rounded-3xl border border-[#3B1F2B]/12 bg-[#FFFFFF]">
                {/* Header row (Desktop) */}
                <div className="hidden md:grid md:grid-cols-12 border-b border-[#3B1F2B]/10 bg-[#F7F1E9]/80 text-sm font-semibold text-[#3B1F2B]">
                  <div className="col-span-4 px-6 py-4 text-[#674755]">What matters</div>
                  <div className="col-span-4 px-6 py-4">{PITCH_CONFIG.comparison.leftHeader}</div>
                  <div className="col-span-4 bg-[#F3D9D2]/55 px-6 py-4 text-[#3B1F2B]">
                    {PITCH_CONFIG.comparison.rightHeader}
                  </div>
                </div>

                <div className="divide-y divide-[#3B1F2B]/10">
                  {PITCH_CONFIG.comparison.rows.map((row) => (
                    <div
                      key={row.topic}
                      className="grid gap-3 p-5 sm:p-6 md:grid-cols-12 md:gap-0 md:p-0"
                    >
                      <div className="md:col-span-4 md:px-6 md:py-5 font-display text-base font-semibold text-[#3B1F2B]">
                        {row.topic}
                      </div>

                      <div className="md:col-span-4 md:px-6 md:py-5 flex items-start gap-2.5 text-sm text-[#674755]">
                        <Minus
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#674755]/60"
                          aria-hidden="true"
                        />
                        <span>
                          <span className="md:hidden font-medium text-[#3B1F2B]/70">
                            {PITCH_CONFIG.comparison.leftHeader}:{' '}
                          </span>
                          {row.inHouse}
                        </span>
                      </div>

                      <div className="md:col-span-4 rounded-2xl md:rounded-none bg-[#F3D9D2]/35 md:px-6 md:py-5 p-3.5 flex items-start gap-2.5 text-sm font-medium text-[#3B1F2B]">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#CFE0D3] text-[#3B1F2B]"
                        >
                          <Check className="h-3 w-3 stroke-[2.5]" />
                        </span>
                        <span>
                          <span className="md:hidden font-semibold text-[#3B1F2B]">
                            {PITCH_CONFIG.comparison.rightHeader}:{' '}
                          </span>
                          {row.upscale}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================================================================
            8. WHY HIRE UPSCALE CREATORS CO. (9 Benefit Cards)
        =================================================================== */}
        <section className="py-16 sm:py-24 bg-blush-wash border-y border-[#3B1F2B]/8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-sm font-medium tracking-wide text-[#A88346]">
                  Built for {PITCH_CONFIG.client.shortName}
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#3B1F2B]">
                  {PITCH_CONFIG.whyUpscale.title}
                </h2>
                <p className="mt-3 text-base sm:text-lg text-[#674755]">
                  {PITCH_CONFIG.whyUpscale.subtitle}
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PITCH_CONFIG.whyUpscale.cards.map((card, index) => (
                <Reveal key={card.title} delay={index * 0.03}>
                  <div className="flex h-full flex-col rounded-3xl border border-[#3B1F2B]/10 bg-[#FFFFFF] p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-[#C9A66B]/60">
                    <div className="flex items-center justify-between">
                      <InteractiveDoodle
                        kind={card.doodle}
                        size={42}
                        label={`${card.title} doodle`}
                      />
                      <span className="text-xs font-medium text-[#674755]/70 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#3B1F2B]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#674755] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            9. YOUR FIRST 30 DAYS
        =================================================================== */}
        <section id="first-30-days" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <p className="text-sm font-medium tracking-wide text-[#A88346]">
                    Onboarding Roadmap
                  </p>
                  <InteractiveDoodle kind="dryer" size={32} label="Tap dryer doodle" />
                </div>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#3B1F2B]">
                  {PITCH_CONFIG.first30Days.title}
                </h2>
                <p className="mt-3 text-base sm:text-lg text-[#674755]">
                  {PITCH_CONFIG.first30Days.subtitle}
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3 items-stretch">
              {PITCH_CONFIG.first30Days.phases.map((phase, idx) => (
                <Reveal key={phase.window} delay={idx * 0.06}>
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-[#3B1F2B]/10 bg-[#FFFFFF] p-7">
                    <div>
                      <p className="text-sm font-semibold text-[#A88346] tabular-nums">
                        {phase.window}
                      </p>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-[#3B1F2B]">
                        {phase.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-[#674755] leading-relaxed">
                        {phase.description}
                      </p>
                    </div>
                    <div className="mt-6 h-1 w-14 rounded-full bg-[#F3D9D2]" aria-hidden="true" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            9b. OPTIONAL EXTRAS: LOGO AND WEBSITE
        =================================================================== */}
        <section className="py-16 sm:py-24 bg-[#F7F1E9]/70 border-y border-[#3B1F2B]/8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <p className="text-sm font-medium tracking-wide text-[#A88346]">
                    Optional Brand Upgrades
                  </p>
                  <InteractiveDoodle kind="sparkles" size={30} label="Tap sparkles doodle" />
                </div>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#3B1F2B]">
                  {PITCH_CONFIG.extras.heading}
                </h2>
                <p className="mt-3 text-base sm:text-lg text-[#674755]">
                  {PITCH_CONFIG.extras.subheading}
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-8 md:grid-cols-2 items-stretch">
              {PITCH_CONFIG.extras.cards.map((card, idx) => (
                <Reveal key={card.title} delay={idx * 0.07}>
                  <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#3B1F2B]/10 bg-[#FFFFFF] p-5 sm:p-7">
                    <div className="overflow-hidden rounded-2xl bg-[#FBF7F2] border border-[#3B1F2B]/8">
                      <SalonImage
                        src={PITCH_CONFIG.images[card.imageKey]}
                        alt={card.title}
                        aspectClass="aspect-[4/3]"
                        fallbackTitle={card.title}
                      />
                    </div>
                    <div className="mt-6 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#3B1F2B]">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-sm sm:text-base text-[#674755] leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                      <InteractiveDoodle
                        kind={idx === 0 ? 'lipstick' : 'mirror'}
                        size={36}
                        label={`${card.title} doodle`}
                      />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <p className="mt-6 text-sm italic text-[#674755]">
                {PITCH_CONFIG.extras.note}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ===================================================================
            10. LET'S BEGIN + FOOTER
        =================================================================== */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
            <Reveal>
              <div className="rounded-[2rem] border border-[#C9A66B]/45 bg-[#FFFFFF] px-6 py-12 sm:px-12 sm:py-16 shadow-sm">
                <div className="flex justify-center gap-3 mb-4">
                  <InteractiveDoodle kind="scissors" size={34} label="Scissors doodle" />
                  <InteractiveDoodle kind="heart" size={34} label="Heart doodle" />
                  <InteractiveDoodle kind="sparkles" size={34} label="Sparkles doodle" />
                </div>

                <p className="text-sm sm:text-base font-medium text-[#A88346]">
                  {PITCH_CONFIG.cta.hinglishLead}
                </p>

                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#3B1F2B]">
                  {PITCH_CONFIG.cta.headline}
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg text-[#674755] leading-relaxed">
                  {PITCH_CONFIG.cta.body}
                </p>

                <div className="mt-8 flex justify-center">
                  <a
                    href={PITCH_CONFIG.agency.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#3B1F2B] px-7 py-4 text-sm sm:text-base font-medium text-[#FBF7F2] shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#522D3D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="h-5 w-5 text-[#F3D9D2]" aria-hidden="true" />
                    <span>{PITCH_CONFIG.cta.whatsappButton}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                {/* Secondary contact channels */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#674755]">
                  <a
                    href={`mailto:${PITCH_CONFIG.agency.email}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#3B1F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] rounded"
                  >
                    <Mail className="h-4 w-4 text-[#A88346]" aria-hidden="true" />
                    <span>{PITCH_CONFIG.agency.email}</span>
                  </a>
                  <span aria-hidden="true" className="hidden sm:inline text-[#3B1F2B]/25">
                    ·
                  </span>
                  <a
                    href={`https://instagram.com/${PITCH_CONFIG.agency.instagramHandle.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#3B1F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] rounded"
                  >
                    <Instagram className="h-4 w-4 text-[#A88346]" aria-hidden="true" />
                    <span>{PITCH_CONFIG.agency.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#3B1F2B]/10 bg-[#FBF7F2] py-8 pb-20 sm:pb-10 text-center text-sm text-[#674755]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p>{PITCH_CONFIG.cta.footerText}</p>
        </div>
      </footer>

      <FloatingWhatsAppButton />
    </div>
  );
}
