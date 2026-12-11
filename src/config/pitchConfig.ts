/**
 * ============================================================================
 * EDITABLE PITCH CONFIGURATION
 * ============================================================================
 * Edit any value here to customize the proposal for Roxy's Unisex Salon.
 * - Tweak `colors` to update CSS theme variables across the entire page.
 * - Swap `agencyLogoUrl` or `images` if you upload custom assets later.
 */

export interface PitchColors {
  ivory: string;
  blush: string;
  gold: string;
  plum: string;
  sage: string;
}

export const PITCH_CONFIG = {
  client: {
    salonName: "Roxy's Unisex Salon",
    shortName: "Roxy's",
    city: 'Agra',
    instagramHandle: '@roxysunisexsalon',
  },

  agency: {
    name: 'Upscale Creators Co.',
    city: 'Agra',
    whatsappNumber: '918630950759',
    whatsappDisplay: '+91 86309 50759',
    whatsappUrl: 'https://wa.me/918630950759',
    email: 'upscalecreatorsco@gmail.com',
    instagramHandle: '@upscalecreators.co',
    // Optional: set a URL to display a custom agency logo image beside the wordmark
    agencyLogoUrl: '',
  },

  // 2. THEME PALETTE (Synced to CSS variables on load)
  colors: {
    ivory: '#FBF7F2',
    blush: '#F3D9D2',
    gold: '#C9A66B',
    plum: '#3B1F2B',
    sage: '#CFE0D3',
  } satisfies PitchColors,

  // 3. GENERATED ILLUSTRATIONS (Saved in /src/assets/images/)
  images: {
    heroPhone: '/src/assets/images/salon_phone_mockup_1796978272974.jpg',
    salonTools: '/src/assets/images/salon_tools_pastel_1796978274066.jpg',
    bridalLook: '/src/assets/images/bridal_floral_look_1796978274619.jpg',
    nailArt: '/src/assets/images/nail_art_pastel_1796978273669.jpg',
    logoSketchbook: '/src/assets/images/logo_sketchbook_1796978274784.jpg',
    websiteLaptop: '/src/assets/images/website_laptop_1796978273993.jpg',
  },

  // 4. SECTION COPY
  hero: {
    eyebrow: "A proposal made for Roxy's Unisex Salon",
    greeting: "Made just for Roxy's.",
    headline: 'Your salon. Our team. A page people book from.',
    subheadline:
      'We plan, edit, post and manage your whole Instagram. You just film and focus on your clients.',
    primaryCta: 'See what you get',
    secondaryCta: 'Chat on WhatsApp',
  },

  whatGets: {
    title: "What Roxy's gets",
    lead: "Roxy's gets a complete Instagram team without the effort of managing one person.",
    body: "The goal is simple: more people in Agra see Roxy's work, trust it and book a chair. You focus on clients in the salon; we run the page.",
    note: 'Made for your salon chairs, bridal suite, and daily walk-ins — no corporate templates.',
  },

  lookWeBuild: {
    title: 'The look we will build',
    subtitle:
      'From a casual, mixed feed to a signature Agra salon presence clients recognise at first glance.',
    checklistTitle: 'Pro page checklist',
    checklist: [
      'Logo on every Reel and photo',
      'One fixed colour palette and fonts for covers, posters and Stories',
      'Grid led by your best finished looks: hair, bridal, skin, grooming',
      'Transformation Reels: before and after',
      'Behind the scenes: team at work, salon tour, daily moments',
      'Trend Reels adapted to salon life',
      'A pinned post for the main service or current offer, with booking details',
      'A bio with a clear promise, location and booking link',
      'Highlights: Book Now, Services, Bridal, Hair, Skin, Reviews',
      'Festival, wedding-season and offer posters on a calendar',
    ],
    note: "Inspired by the way top Agra beauty pages are run, with Roxy's own identity.",
  },

  endToEnd: {
    title: 'What we handle end to end',
    subtitle: 'Tap any step to see how your Instagram runs smoothly every single week.',
    steps: [
      {
        id: 'strategy',
        label: 'Strategy',
        headline: 'Monthly content plan built around your salon calendar',
        description:
          'Monthly content plan around your services, offers and festivals — from bridal bookings to weekend grooming rush.',
        detail: 'Planned ahead for Karwa Chauth, wedding seasons, and seasonal skin offers in Agra.',
      },
      {
        id: 'shot-list',
        label: 'Shot list',
        headline: 'Clear weekly shot list so filming takes minutes',
        description:
          'A weekly list of what to film, angle and length, so every clip is usable (you film on your phone).',
        detail: 'No guesswork for your stylists — just hold the phone, shoot the clip, and send.',
      },
      {
        id: 'editing',
        label: 'Editing',
        headline: 'Crisp Reels with smooth cuts and salon polish',
        description:
          'Reels with trending audio, clean captions, and a consistent look that feels unmistakably Roxy’s.',
        detail: 'Colour-graded, paced for retention, and branded subtly with your mark.',
      },
      {
        id: 'posting',
        label: 'Posting',
        headline: 'Scheduled when Agra is actually scrolling',
        description:
          'Scheduled at the times your Agra audience is online, so every Reel and carousel lands at peak hours.',
        detail: 'Consistent presence without you ever having to pause mid-haircut to post.',
      },
      {
        id: 'profile',
        label: 'Profile',
        headline: 'A storefront bio and Highlights that convert visitors',
        description:
          'Bio, highlights, covers and booking link kept sharp so new visitors know where you are and how to book.',
        detail: 'Updated seasonal offers pinned right at the top of your grid.',
      },
      {
        id: 'engagement',
        label: 'Engagement',
        headline: 'Warm, quick replies to comments and DMs',
        description:
          'Replies to comments and DMs, with booking enquiries passed to you at once.',
        detail: 'No client message sits unanswered while your team is busy on the floor.',
      },
      {
        id: 'reporting',
        label: 'Reporting',
        headline: 'Simple monthly check-ins with real clarity',
        description:
          'A monthly report with reach, followers, best content and next steps — zero fluff.',
        detail: 'We review what Agra loved most and double down on it next month.',
      },
    ],
  },

  monthlyDeliverables: {
    title: 'What you get every month',
    subtitle: 'Everything Roxy’s needs for a steady, bookable Instagram presence.',
    items: [
      {
        count: 8,
        suffix: '',
        title: 'Reels edited from your clips',
        detail: 'Transformations, bridal reveals, and salon moments cut to trend audio.',
      },
      {
        count: 5,
        suffix: '',
        title: 'Feed posts & carousels',
        detail: 'Before-after lookbooks, service spotlights, and festive posters.',
      },
      {
        count: null,
        badgeText: 'Daily',
        title: 'Daily Stories',
        detail: 'Chair availability, quick salon updates, polls, and work-in-progress.',
      },
      {
        count: null,
        badgeText: 'Daily',
        title: 'Comment & DM replies',
        detail: 'Warm responses and instant forwarding of booking enquiries to you.',
      },
      {
        count: 1,
        suffix: '×',
        title: 'Monthly profile refresh',
        detail: 'Fresh Highlights, custom covers, and updated pinned post for offers.',
      },
      {
        count: 1,
        suffix: '',
        title: 'Local Agra creator collab',
        detail: '1 collaboration with a local Agra creator to introduce Roxy’s to new faces.',
      },
      {
        count: 4,
        suffix: '×',
        title: 'Weekly shot list',
        detail: 'Clear, easy phone filming guide sent before each week begins.',
      },
      {
        count: 1,
        suffix: '',
        title: 'Monthly report & review call',
        detail: 'Reach, top posts, audience takeaways, and next month’s plan.',
      },
    ],
    footnote: 'The exact mix is tuned to your services and how many clips you can film.',
  },

  monthFlow: {
    title: 'How a month runs',
    subtitle: 'A calm, predictable rhythm so nothing ever feels last-minute.',
    steps: [
      {
        timeframe: 'Week 1',
        title: 'Plan & shot list for approval',
        description:
          'We share the monthly calendar, themes, and your first easy weekly shot list for a quick thumbs-up.',
      },
      {
        timeframe: 'Week 1 – 2',
        title: 'You film & send clips',
        description:
          'Your team films short raw clips on a phone and drops them on WhatsApp or Google Drive by a fixed day.',
      },
      {
        timeframe: 'Week 2 – 4',
        title: 'We edit, caption & schedule',
        description:
          'Our editors, designers, and writers craft the Reels and carousels, get your approval, and schedule everything.',
      },
      {
        timeframe: 'Daily',
        title: 'Stories, replies & bookings',
        description:
          'Daily Stories go up, comments and DMs get answered warmly, and every booking enquiry is forwarded to you right away.',
      },
      {
        timeframe: 'Last week',
        title: 'Report & next month’s plan',
        description:
          'We sit down for a quick review of what worked best and lock in the plan for the month ahead.',
      },
    ],
  },

  comparison: {
    title: 'Why Upscale vs hiring one person',
    subtitle: 'Compare the day-to-day reality of managing an in-house hire versus having an entire creative team.',
    leftHeader: 'Hire one person',
    rightHeader: 'Upscale Creators Co.',
    rows: [
      {
        topic: 'Getting started',
        inHouse: 'Find, hire and train someone',
        upscale: 'Ready from day one',
      },
      {
        topic: 'Skills',
        inHouse: 'Usually one',
        upscale: 'Strategy, shot lists, editing, design, posting, reporting',
      },
      {
        topic: 'If they leave or fall sick',
        inHouse: 'Page stops, you re-hire',
        upscale: 'Another team member steps in',
      },
      {
        topic: 'Tools',
        inHouse: 'You buy editing software and templates',
        upscale: 'Ours',
      },
      {
        topic: 'Ideas',
        inHouse: 'One mind',
        upscale: 'Team plus our creator network',
      },
      {
        topic: 'Your time',
        inHouse: 'You supervise and chase',
        upscale: 'We deliver, you approve',
      },
      {
        topic: 'Reach',
        inHouse: 'Only your page',
        upscale: 'Local creator collaborations',
      },
      {
        topic: 'Results',
        inHouse: 'Hard to measure',
        upscale: 'Monthly report with numbers',
      },
    ],
  },

  whyUpscale: {
    title: 'Why hire Upscale Creators Co.',
    subtitle: 'Built for salon owners who care about craft and want their Instagram to reflect it.',
    cards: [
      {
        title: 'Done for you end to end',
        description: 'From planning what to shoot to hitting publish and replying to DMs, everything stays handled.',
        doodle: 'scissors',
      },
      {
        title: 'A page that looks like a brand',
        description: 'Cohesive colours, refined fonts, and signature covers that stand out in Agra feeds.',
        doodle: 'mirror',
      },
      {
        title: 'Content built to bring bookings',
        description: 'Every Reel, pinned post, and Story guides viewers naturally toward booking a chair.',
        doodle: 'sparkles',
      },
      {
        title: 'A page that never goes quiet',
        description: 'Even on your busiest wedding weekends, your Stories and grid stay active and fresh.',
        doodle: 'heart',
      },
      {
        title: 'Your time back',
        description: 'No late-night editing apps or chasing someone for captions — you just approve.',
        doodle: 'dryer',
      },
      {
        title: 'A full team, not one person',
        description: 'Strategists, video editors, graphic designers, and community managers working together.',
        doodle: 'comb',
      },
      {
        title: 'Fresh ideas and reach',
        description: 'Trend adaptations plus local Agra creator collaborations that bring new eyes to Roxy’s.',
        doodle: 'star',
      },
      {
        title: 'Clear results',
        description: 'Straightforward monthly summaries showing what people saved, shared, and asked about.',
        doodle: 'polish',
      },
      {
        title: 'Local Agra understanding',
        description: 'We know Agra’s seasons, wedding calendars, and neighbourhood vibe firsthand.',
        doodle: 'lipstick',
      },
    ] as const,
  },

  first30Days: {
    title: 'Your first 30 days',
    subtitle: 'Here is how gently we take over the reins once you say yes.',
    phases: [
      {
        window: 'Days 1 – 3',
        title: 'Audit, style & content pillars',
        description:
          'We review your page, services and competitors and agree on the look and content themes that fit Roxy’s best.',
      },
      {
        window: 'Days 4 – 7',
        title: 'First shot list & 30-day calendar',
        description:
          'You receive your first easy shot list and a complete 30-day content calendar for approval.',
      },
      {
        window: 'Days 8 – 30',
        title: 'Live on schedule + first report',
        description:
          'Content goes live on schedule with daily Story and DM handling and a first report at month end.',
      },
    ],
  },

  extras: {
    heading: "And if you'd like to go further",
    subheading: 'Optional brand upgrades whenever Roxy’s is ready for the next step.',
    cards: [
      {
        title: 'Salon logo',
        description:
          'A clean, premium logo with colours and fonts, so the page and the salon look like one brand.',
        imageKey: 'logoSketchbook' as const,
      },
      {
        title: 'Salon website',
        description:
          'A simple, mobile-friendly site with services, gallery, location and a booking or WhatsApp button, so new clients can find and book from Google.',
        imageKey: 'websiteLaptop' as const,
      },
    ],
    note: 'Optional, quoted separately at additional charges.',
  },

  cta: {
    hinglishLead: 'Chalo shuru karte hain.',
    headline: "Let's begin",
    body: 'To begin, just confirm a start date. We take over the page, you only approve content.',
    whatsappButton: 'Message us on WhatsApp +91 86309 50759',
    footerText: 'Made with care by Upscale Creators Co., Agra',
  },
};
