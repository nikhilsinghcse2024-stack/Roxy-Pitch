import React, { useState } from 'react';
import { Check, Film, MapPin, Pin, Sparkles, Image as ImageIcon } from 'lucide-react';
import { PITCH_CONFIG } from '../config/pitchConfig';
import { SalonImage } from './Illustrations';
import { InteractiveDoodle } from './Doodles';
import { Reveal } from './MotionPrimitives';

/**
 * Section 3: The look we will build.
 * Features an interactive Before & After Instagram feed comparison
 * and the 10-point Pro Page Checklist.
 */
export const FeedComparisonSection: React.FC = () => {
  // Mobile view lets the owner switch cleanly; desktop displays both side-by-side
  const [mobileView, setMobileView] = useState<'after' | 'before'>('after');

  const highlights = ['Book Now', 'Services', 'Bridal', 'Hair', 'Skin', 'Reviews'];

  const brandedTiles = [
    {
      label: 'Bridal Offer',
      bg: 'bg-[#F3D9D2]',
      type: 'pinned' as const,
      image: PITCH_CONFIG.images.bridalLook,
      alt: 'Bridal floral beauty styling aesthetic',
    },
    {
      label: 'Hair Transformation',
      bg: 'bg-[#E9DFD3]',
      type: 'reel' as const,
      image: PITCH_CONFIG.images.salonTools,
      alt: 'Luxury hair salon tools styling aesthetic',
    },
    {
      label: 'Nail Art Look',
      bg: 'bg-[#CFE0D3]',
      type: 'reel' as const,
      image: PITCH_CONFIG.images.nailArt,
      alt: 'Pastel nail polish bottles and nail art aesthetic',
    },
    {
      label: 'Behind the Scenes',
      bg: 'bg-[#F5E6DC]',
      type: 'reel' as const,
      tileText: 'Salon Morning',
    },
    {
      label: 'Festive Glow',
      bg: 'bg-[#DFD2C8]',
      type: 'post' as const,
      tileText: 'Wedding Season',
    },
    {
      label: 'Grooming Guide',
      bg: 'bg-[#D6E3D9]',
      type: 'reel' as const,
      tileText: 'Men’s Hair & Beard',
    },
    {
      label: 'Hair Care Tip',
      bg: 'bg-[#F3D9D2]/80',
      type: 'post' as const,
      tileText: 'Silk Shine Ritual',
    },
    {
      label: 'Bridal Reveal',
      bg: 'bg-[#EFE4D6]',
      type: 'reel' as const,
      tileText: 'Before & After',
    },
    {
      label: 'Client Love',
      bg: 'bg-[#E8D8D3]',
      type: 'post' as const,
      tileText: 'Agra Clients',
    },
  ];

  const plainTiles = [
    { tone: 'bg-[#E5E2DD]', label: 'Random dark photo' },
    { tone: 'bg-[#D8D3CC]', label: 'Text-heavy flyer' },
    { tone: 'bg-[#ECE9E4]', label: 'Uncropped clip' },
    { tone: 'bg-[#DCD6CE]', label: 'No cover title' },
    { tone: 'bg-[#E8E4DE]', label: 'Different font' },
    { tone: 'bg-[#D3CEC7]', label: 'Muted colours' },
    { tone: 'bg-[#E6E2DC]', label: 'Old festive post' },
    { tone: 'bg-[#DDD8D0]', label: 'No logo mark' },
    { tone: 'bg-[#EAE6E0]', label: 'Inconsistent look' },
  ];

  return (
    <section id="the-look" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <p className="text-sm font-medium tracking-wide text-[#A88346]">
                Visual Transformation
              </p>
              <InteractiveDoodle kind="mirror" size={32} label="Tap mirror doodle" />
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#3B1F2B]">
              {PITCH_CONFIG.lookWeBuild.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#674755]">
              {PITCH_CONFIG.lookWeBuild.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Mobile Toggle Switch */}
        <div className="mt-8 flex md:hidden justify-center">
          <div
            role="tablist"
            aria-label="Compare feed before and after"
            className="inline-flex rounded-xl border border-[#3B1F2B]/10 bg-[#F7F1E9] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileView === 'before'}
              onClick={() => setMobileView('before')}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] ${
                mobileView === 'before'
                  ? 'bg-[#FFFFFF] text-[#3B1F2B] shadow-sm'
                  : 'text-[#674755]'
              }`}
            >
              Plain feed
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileView === 'after'}
              onClick={() => setMobileView('after')}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] ${
                mobileView === 'after'
                  ? 'bg-[#3B1F2B] text-[#FBF7F2] shadow-sm'
                  : 'text-[#674755]'
              }`}
            >
              Roxy&apos;s branded feed
            </button>
          </div>
        </div>

        {/* Before & After Mockups */}
        <div className="mt-8 grid gap-8 md:grid-cols-2 items-stretch">
          {/* BEFORE: Plain Feed */}
          <Reveal
            className={`${mobileView === 'before' ? 'block' : 'hidden md:block'}`}
          >
            <div className="flex h-full flex-col rounded-3xl border border-[#3B1F2B]/10 bg-[#F7F1E9]/70 p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-[#3B1F2B]/10 pb-4">
                <div>
                  <p className="text-xs font-medium text-[#674755]">Before</p>
                  <h3 className="font-display text-xl font-semibold text-[#3B1F2B]">
                    Plain, unplanned feed
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#674755]">Hard to recognise</span>
              </div>

              {/* Unpolished profile header */}
              <div className="mt-5 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#DCD6CE] text-xs font-medium text-[#674755]">
                  Photo
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <p className="text-sm font-semibold text-[#3B1F2B]/70">
                    {PITCH_CONFIG.client.instagramHandle}
                  </p>
                  <p className="text-xs text-[#674755]/80">
                    Salon in Agra · No booking link · Unclear services
                  </p>
                </div>
              </div>

              {/* Empty / mismatched highlight placeholders */}
              <div className="mt-5 flex items-center gap-3 overflow-hidden">
                {['Offers', 'Photos', 'Old'].map((item) => (
                  <div key={item} className="flex flex-col items-center gap-1">
                    <div className="h-11 w-11 rounded-full border border-dashed border-[#3B1F2B]/20 bg-[#E8E4DE]" />
                    <span className="text-[11px] text-[#674755]/80">{item}</span>
                  </div>
                ))}
              </div>

              {/* Plain mismatched 3x3 grid */}
              <div className="mt-5 grid grid-cols-3 gap-2">
                {plainTiles.map((tile, idx) => (
                  <div
                    key={idx}
                    className={`flex aspect-square flex-col items-center justify-center rounded-lg ${tile.tone} p-2 text-center`}
                  >
                    <ImageIcon className="mb-1 h-4 w-4 text-[#3B1F2B]/30" aria-hidden="true" />
                    <span className="text-[10px] leading-tight text-[#3B1F2B]/55">
                      {tile.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* AFTER: Branded Feed */}
          <Reveal
            delay={0.08}
            className={`${mobileView === 'after' ? 'block' : 'hidden md:block'}`}
          >
            <div className="flex h-full flex-col rounded-3xl border border-[#C9A66B]/45 bg-[#FFFFFF] p-5 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#3B1F2B]/10 pb-4">
                <div>
                  <p className="text-xs font-medium text-[#A88346]">After</p>
                  <h3 className="font-display text-xl font-semibold text-[#3B1F2B]">
                    Signature Roxy&apos;s feed
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#3B1F2B]">
                  <Sparkles className="h-3.5 w-3.5 text-[#C9A66B]" aria-hidden="true" />
                  <span>Built to book</span>
                </span>
              </div>

              {/* Polished profile header */}
              <div className="mt-5 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#C9A66B] bg-[#F3D9D2] font-display text-lg font-semibold text-[#3B1F2B]">
                  R
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#3B1F2B]">
                    {PITCH_CONFIG.client.salonName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#674755]">
                    Hair · Bridal · Skin · Unisex Grooming
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#A88346]">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    <span>Agra · Book via WhatsApp link</span>
                  </p>
                </div>
              </div>

              {/* 6 Branded Highlights */}
              <div className="mt-5 grid grid-cols-6 gap-2">
                {highlights.map((label, index) => (
                  <div key={label} className="flex flex-col items-center gap-1 text-center">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A66B]/60 text-[10px] font-semibold text-[#3B1F2B] ${
                        index % 2 === 0 ? 'bg-[#F3D9D2]/70' : 'bg-[#CFE0D3]/60'
                      }`}
                    >
                      {label.slice(0, 2)}
                    </div>
                    <span className="w-full truncate text-[10px] font-medium text-[#3B1F2B]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Branded 3x3 grid */}
              <div className="mt-5 grid grid-cols-3 gap-2">
                {brandedTiles.map((tile, idx) => (
                  <div
                    key={idx}
                    className={`group relative aspect-square overflow-hidden rounded-lg border border-[#3B1F2B]/10 ${tile.bg}`}
                  >
                    {tile.image ? (
                      <SalonImage
                        src={tile.image}
                        alt={tile.alt}
                        aspectClass="aspect-square"
                        fallbackTitle={tile.label}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center">
                        <span className="font-display text-xs font-semibold text-[#3B1F2B]">
                          {tile.tileText}
                        </span>
                        <span className="mt-0.5 text-[10px] text-[#674755]">
                          {tile.label}
                        </span>
                      </div>
                    )}

                    {/* Top-right subtle type indicator */}
                    <div className="pointer-events-none absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#3B1F2B]/75 text-[#FBF7F2]">
                      {tile.type === 'pinned' ? (
                        <Pin className="h-2.5 w-2.5" aria-hidden="true" />
                      ) : tile.type === 'reel' ? (
                        <Film className="h-2.5 w-2.5" aria-hidden="true" />
                      ) : (
                        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                      )}
                    </div>

                    {/* Subtle caption strip */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3B1F2B]/80 via-[#3B1F2B]/40 to-transparent px-2 py-1.5">
                      <p className="truncate text-[10px] font-medium text-[#FBF7F2]">
                        {tile.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Pro Page Checklist (2-column) */}
        <Reveal delay={0.1}>
          <div className="mt-10 rounded-3xl border border-[#3B1F2B]/10 bg-[#FFFFFF] p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3B1F2B]/10 pb-5">
              <h3 className="font-display text-2xl font-semibold text-[#3B1F2B]">
                {PITCH_CONFIG.lookWeBuild.checklistTitle}
              </h3>
              <InteractiveDoodle kind="sparkles" size={34} label="Tap sparkles doodle" />
            </div>

            <ul className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {PITCH_CONFIG.lookWeBuild.checklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#CFE0D3] text-[#3B1F2B]"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span className="text-sm sm:text-base text-[#3B1F2B] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-7 border-t border-[#3B1F2B]/10 pt-5 text-sm italic text-[#674755]">
              {PITCH_CONFIG.lookWeBuild.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
