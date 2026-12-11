import React from 'react';
import { MessageCircle } from 'lucide-react';
import { PITCH_CONFIG } from '../config/pitchConfig';

/**
 * Clean 3-zone top navigation bar:
 * Zone 1: Brand wordmark (single line)
 * Zone 2: 4 concise single-line nav links
 * Zone 3: 1 primary WhatsApp CTA
 */
export const TopBar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#3B1F2B]/10 bg-[#FBF7F2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 font-display text-lg font-semibold tracking-tight text-[#3B1F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] rounded-md"
        >
          {PITCH_CONFIG.agency.agencyLogoUrl ? (
            <img
              src={PITCH_CONFIG.agency.agencyLogoUrl}
              alt={PITCH_CONFIG.agency.name}
              className="h-7 w-7 rounded-full object-cover"
            />
          ) : null}
          <span>{PITCH_CONFIG.agency.name}</span>
        </a>

        {/* Zone 2: 4 concise single-line links */}
        <nav
          aria-label="Proposal sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#674755]"
        >
          <a
            href="#the-look"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#3B1F2B] hover:underline underline-offset-4 decoration-[#C9A66B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] rounded"
          >
            The Look
          </a>
          <a
            href="#what-we-handle"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#3B1F2B] hover:underline underline-offset-4 decoration-[#C9A66B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] rounded"
          >
            What We Do
          </a>
          <a
            href="#monthly-deliverables"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#3B1F2B] hover:underline underline-offset-4 decoration-[#C9A66B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] rounded"
          >
            Monthly Plan
          </a>
          <a
            href="#first-30-days"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#3B1F2B] hover:underline underline-offset-4 decoration-[#C9A66B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] rounded"
          >
            First 30 Days
          </a>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="shrink-0">
          <a
            href={PITCH_CONFIG.agency.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#3B1F2B] px-4 py-2 text-xs sm:text-sm font-medium text-[#FBF7F2] shadow-sm transition-all duration-150 hover:bg-[#522D3D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF7F2]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
};

/**
 * Compact sticky WhatsApp action button for quick mobile outreach.
 */
export const FloatingWhatsAppButton: React.FC = () => {
  return (
    <a
      href={PITCH_CONFIG.agency.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-[#C9A66B]/50 bg-[#3B1F2B] px-4 text-sm font-medium text-[#FBF7F2] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#522D3D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-4 w-4 text-[#F3D9D2]" aria-hidden="true" />
      <span>Chat with us</span>
    </a>
  );
};
