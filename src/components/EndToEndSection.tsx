import React, { useState } from 'react';
import {
  CalendarRange,
  Video,
  Scissors,
  Clock,
  UserCheck,
  MessageSquareHeart,
  BarChart3,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PITCH_CONFIG } from '../config/pitchConfig';
import { Reveal } from './MotionPrimitives';
import { InteractiveDoodle } from './Doodles';

const STEP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  strategy: CalendarRange,
  'shot-list': Video,
  editing: Scissors,
  posting: Clock,
  profile: UserCheck,
  engagement: MessageSquareHeart,
  reporting: BarChart3,
};

/**
 * Section 4: What we handle end to end.
 * Interactive horizontal stepper / tabs with an icon each + active detail view.
 */
export const EndToEndSection: React.FC = () => {
  const steps = PITCH_CONFIG.endToEnd.steps;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex];
  const ActiveIcon = STEP_ICONS[activeStep.id] || CalendarRange;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === steps.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="what-we-handle" className="py-16 sm:py-24 bg-[#F7F1E9]/65 border-y border-[#3B1F2B]/8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <p className="text-sm font-medium tracking-wide text-[#A88346]">
                  Full-Service Workflow
                </p>
                <InteractiveDoodle kind="comb" size={32} label="Tap comb doodle" />
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#3B1F2B]">
                {PITCH_CONFIG.endToEnd.title}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#674755]">
                {PITCH_CONFIG.endToEnd.subtitle}
              </p>
            </div>
            <p className="text-sm font-medium text-[#674755] tabular-nums">
              Step {activeIndex + 1} of {steps.length}
            </p>
          </div>
        </Reveal>

        {/* Horizontal Interactive Tabs */}
        <div
          role="tablist"
          aria-label="End to end Instagram management steps"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
        >
          {steps.map((step, index) => {
            const Icon = STEP_ICONS[step.id] || CalendarRange;
            const isActive = index === activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                id={`tab-${step.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${step.id}`}
                onClick={() => setActiveIndex(index)}
                className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-2xl border px-4 py-3 text-sm font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] ${
                  isActive
                    ? 'border-[#3B1F2B] bg-[#3B1F2B] text-[#FBF7F2] shadow-sm'
                    : 'border-[#3B1F2B]/12 bg-[#FFFFFF] text-[#3B1F2B] hover:border-[#C9A66B] hover:bg-[#FBF7F2]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${isActive ? 'text-[#F3D9D2]' : 'text-[#A88346]'}`}
                  aria-hidden="true"
                />
                <span>{step.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Step Spotlight Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeStep.id}`}
          aria-labelledby={`tab-${activeStep.id}`}
          className="mt-6 rounded-3xl border border-[#3B1F2B]/10 bg-[#FFFFFF] p-6 sm:p-10 shadow-sm"
        >
          <div className="grid gap-8 md:grid-cols-12 items-center">
            <div className="md:col-span-8">
              <div className="flex items-center gap-3 text-sm font-medium text-[#A88346]">
                <span className="tabular-nums">0{activeIndex + 1}.</span>
                <span aria-hidden="true">·</span>
                <span>{activeStep.label}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#3B1F2B]">
                {activeStep.headline}
              </h3>
              <p className="mt-4 text-base sm:text-lg text-[#3B1F2B]/90 leading-relaxed">
                {activeStep.description}
              </p>
              <p className="mt-3 text-sm sm:text-base text-[#674755]">
                {activeStep.detail}
              </p>

              {/* Stepper controls */}
              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous step"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3B1F2B]/15 text-[#3B1F2B] transition-colors duration-150 hover:bg-[#F3D9D2]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next step"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#3B1F2B]/15 px-4 text-sm font-medium text-[#3B1F2B] transition-colors duration-150 hover:bg-[#F3D9D2]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B]"
                >
                  <span>Next step</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Warm visual badge column */}
            <div className="md:col-span-4 flex justify-center">
              <div className="flex h-48 w-full max-w-[260px] flex-col items-center justify-center rounded-3xl border border-[#C9A66B]/30 bg-gradient-to-br from-[#F3D9D2]/50 via-[#FBF7F2] to-[#CFE0D3]/45 p-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFFFFF] border border-[#C9A66B]/40 text-[#3B1F2B] shadow-sm">
                  <ActiveIcon className="h-7 w-7 text-[#3B1F2B]" aria-hidden="true" />
                </div>
                <p className="mt-4 font-display text-lg font-semibold text-[#3B1F2B]">
                  {activeStep.label}
                </p>
                <p className="mt-1 text-xs text-[#674755]">
                  Handled by {PITCH_CONFIG.agency.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
