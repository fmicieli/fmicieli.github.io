export type CaseStudySection = {
  heading: string;
  body: string;
  images?: CaseStudyImage[];
};

export type CaseStudyMeta = { label: string; value: string };
export type ProblemStat = { value: string; label: string };
export type BenchmarkRow = {
  name: string;
  steps: number;
  highlight?: boolean;
  logo?: string;
};
export type SolutionPoint = { number: string; title: string; description: string };
export type FlowStep = { number: string; label: string };
export type GuideStepVideo = { videoSrc: string; alt: string };
export type GuideStepImage = CaseStudyImage | GuideStepVideo | { placeholder: string };
export type GuideStep = {
  number: string;
  title: string;
  bullets: string[];
  images: GuideStepImage[];
};
export type ImpactCard = { title: string; problem: string; solution: string; impact: string };
export type NextPhase = { title: string; items: string[] };
export type CaseStudyImage = { src: string; alt: string };
/** A desktop screenshot shown whole inside a browser-window frame (BrowserMockupSection). */
export type BrowserScreen = {
  caption: string;
  image: CaseStudyImage;
  /** Address shown in this window's URL pill; defaults to the block's `url`. */
  url?: string;
};
export type LabeledImage = CaseStudyImage & { label: string };

/** Generic columns+rows table, reused across every Tribu Music spec table
 * (usability results, type scale, spacing tokens, border radii, contrast
 * ratios, touch targets, compliance checklist) instead of a bespoke typed
 * shape per table — same spirit as BenchmarkRow, just table-shaped. */
export type SimpleTable = { columns: string[]; rows: string[][] };

export type ContextBenchmarkRow = { app: string; logo?: string; strengths: string; weaknesses: string };
export type PersonaField = { label: string; value: string };
export type PersonaData = {
  name: string;
  quote: string;
  photo?: CaseStudyImage;
  fields: PersonaField[];
  justificacionLabel: string;
  justificacion: string;
  bioLabel: string;
  bio: string;
  objetivosLabel: string;
  objetivos: string[];
  motivacionesLabel: string;
  motivaciones: string[];
  frustracionesLabel: string;
  frustraciones: string[];
  habilidadesLabel: string;
  habilidades: string;
};

export type BeforeAfterPair = { label: string; before: CaseStudyImage; after: CaseStudyImage };
export type PieChartData = { question: string; slices: { label: string; value: number }[] };
export type UiKitGroup = { title: string; images: LabeledImage[] };
export type ColorSwatch = { name: string; hex: string };

/** Stride case study — new block-type support types. */
export type ResearchChartBar = {
  label: string;
  caption: string;
  percent: number;
  category: "workout" | "paywall" | "noplan";
};
export type DimensionCard = { title: string; text: string };
export type SitemapNavItem = { label: string; sub: string; highlight?: boolean };
/** Same shape as `GuideStepImage`: a placeholder today, swappable for a real
 * screenshot later without touching the component that renders it. */
export type WireframeScreen = { caption: string; image: CaseStudyImage | { placeholder: string } };
export type DesignSystemStat = { value: string; label: string };
export type DesignSystemTypeRow = { sample: string; meta: string; size: number; weight: number; mono?: boolean };
export type TerminalLine = { kind: "comment" | "prompt"; text: string };
export type CompetitorLogo = { name: string; logo: string };

export type CaseStudyBlock =
  | {
      type: "hero";
      title: string;
      subtitle: string;
      meta: CaseStudyMeta[];
      tags: string[];
      images?: CaseStudyImage[];
      video?: { src: string; alt: string };
      watermark?: { src: string; alt: string };
      mockupRadius?: string;
      /** Wraps a single image in a CSS-drawn iPhone chassis instead of a
       * plain rounded crop — for a raw screenshot with no device frame of
       * its own baked in. */
      deviceFrame?: boolean;
      /** The single image already carries its own device mockup (a transparent
       * image, e.g. a laptop): shown as is, wider, with no border or crop. */
      frameless?: boolean;
    }
  | {
      type: "problem";
      heading: string;
      subheading: string;
      quotes: string[];
      stats: ProblemStat[];
      note: string;
    }
  | {
      type: "benchmarking";
      heading: string;
      subheading: string;
      note: string;
      rows: BenchmarkRow[];
    }
  | {
      type: "solution";
      heading: string;
      subheading: string;
      points: SolutionPoint[];
      annotations: string[];
      image?: CaseStudyImage;
      phoneDemo?: { frameSrc: string; frameAlt: string; scrollSrc: string };
    }
  | {
      type: "flow-comparison";
      heading: string;
      subheading: string;
      before: FlowStep[];
      after: FlowStep[];
      afterLabel: string;
      reductionLabel: string;
      highlights: { title: string; description: string }[];
    }
  | { type: "step-guide"; heading: string; subheading: string; steps: GuideStep[] }
  | { type: "impact"; heading: string; cards: ImpactCard[] }
  | { type: "next-steps"; heading: string; subheading: string; phases: NextPhase[]; disclaimer?: string }
  | {
      type: "context";
      heading: string;
      subheading: string;
      intro: string;
      insightsHeading: string;
      insights: string[];
      researchHeading: string;
      researchText: string;
      benchmarkingHeading: string;
      benchmarkingColumns: string[];
      benchmarkingRows: ContextBenchmarkRow[];
      benchmarkingCtaLabel: string;
      persona: PersonaData;
      personaCtaLabel: string;
    }
  | {
      type: "design-process";
      heading: string;
      subheading: string;
      happyPathHeading: string;
      happyPathText: string;
      happyPathImages: LabeledImage[];
      digitizationHeading: string;
      digitizationText: string;
      digitizationImages: LabeledImage[];
      gridHeading: string;
      gridText: string;
      gridSpecs: { label: string; value: string }[];
      gridDemoImage: CaseStudyImage;
      midFiHeading: string;
      midFiText: string;
      midFiImages: LabeledImage[];
    }
  | {
      type: "usability-test";
      heading: string;
      subheading: string;
      tasks: string[];
      resultsHeading: string;
      resultsTable: SimpleTable;
      viewAllLabel: string;
      findingsHeading: string;
      findings: string[];
      analysisHeading: string;
      analysis: { title: string; text: string }[];
      surveyHeading: string;
      surveyCharts: PieChartData[];
      improvementsHeading: string;
      improvementsIntro: string;
      improvements: string[];
      beforeAfterHeading: string;
      beforeAfterPairs: BeforeAfterPair[];
    }
  | {
      type: "brand-identity";
      heading: string;
      subheading: string;
      logoHeading: string;
      logoIntro: string;
      logoBullets: string[];
      logoHorizontal: CaseStudyImage;
      logoVertical: CaseStudyImage;
      voiceHeading: string;
      voiceTitle: string;
      voiceBullets: string[];
      toneTitle: string;
      toneBullets: string[];
      colorHeading: string;
      colorSwatches: ColorSwatch[];
      colorUsageTitle: string;
      colorUsageBullets: string[];
      colorAccessibilityTitle: string;
      colorAccessibilityBullets: string[];
      viewAllLabel: string;
      typographyHeading: string;
      fontFamiliesTitle: string;
      fontFamilies: string[];
      typeScaleTitle: string;
      typeScaleTable: SimpleTable;
      iconographyHeading: string;
      iconSpecsTitle: string;
      iconSpecs: string[];
      iconUsageTitle: string;
      iconUsageBullets: string[];
      spacingHeading: string;
      spacingTitle: string;
      spacingTable: SimpleTable;
      radiusTitle: string;
      radiusTable: SimpleTable;
    }
  | { type: "ui-kit"; heading: string; subheading: string; intro: string; groups: UiKitGroup[] }
  | {
      type: "prototype";
      heading: string;
      subheading: string;
      intro: string;
      bullets: string[];
      screens: LabeledImage[];
    }
  | {
      type: "accessibility";
      heading: string;
      subheading: string;
      intro: string;
      areas: string[];
      typographyColorHeading: string;
      typographyColorIntro: string;
      contrastTable: SimpleTable;
      touchHeading: string;
      touchIntro: string;
      touchTable: SimpleTable;
      formsHeading: string;
      formsLabelsTitle: string;
      formsLabelsBullets: string[];
      formsStatesTitle: string;
      formsStatesBullets: string[];
      resultsHeading: string;
      complianceTable: SimpleTable;
    }
  | { type: "closing"; heading: string; subheading: string; images: CaseStudyImage[] }
  | {
      type: "stride-problem";
      heading: string;
      subheading: string;
      bullets: string[];
      callout: string;
      /** Labels above the generic-app-vs-Stride mockup comparison. */
      compareLabels: { generic: string; stride: string };
    }
  | {
      type: "research";
      heading: string;
      subheading: string;
      competitors: CompetitorLogo[];
      chartTitle: string;
      chartBars: ResearchChartBar[];
      legend: { workout: string; paywall: string; noplan: string };
      insights: string[];
      quote: string;
    }
  | {
      type: "benchmarking-dimensions";
      heading: string;
      subheading: string;
      competitors: CompetitorLogo[];
      dimensions: DimensionCard[];
      table: SimpleTable;
      callout: string;
    }
  | {
      type: "architecture-sitemap";
      heading: string;
      subheading: string;
      startLabel: string;
      onboardingLabel: string;
      onboardingSub: string;
      navItems: SitemapNavItem[];
      subflowLabel: string;
      subflowSub: string;
      discrepancyNote?: string;
    }
  | {
      type: "browser-mockups";
      heading: string;
      subheading: string;
      /** Text in the window's address pill, e.g. "chacha-tienda.../admin". */
      url: string;
      screens: BrowserScreen[];
      /** Show this many windows at a time, with arrows to page through the rest
       * (bigger windows). Omit to show every window at once. */
      perPage?: number;
    }
  | {
      type: "wireframe-filmstrip";
      heading: string;
      subheading: string;
      screens: WireframeScreen[];
      /** Card width in px. Defaults to 210 (see WireframeFilmstripSection)
       * when omitted — set explicitly per section to control how screens
       * wrap into rows (e.g. avoiding a lone last screen on its own row). */
      cardWidth?: number;
      /** When true, cards grow (via CSS Grid) to fill 100% of the
       * container width; a shorter last row matches the row above's
       * column width instead of growing to fill its own leftover space. */
      cardFill?: boolean;
      /** Keep every screen on a single line. If they don't fit the container's
       * width, the row scrolls by itself, endlessly (see WireframeFilmstripSection). */
      singleRow?: boolean;
    }
  | {
      type: "design-system";
      heading: string;
      subheading: string;
      stats: DesignSystemStat[];
      typeSpecimen: DesignSystemTypeRow[];
      sectionLabels: { colorAccent: string; colorSurfaces: string; tintOpacity: string };
      /** Text baked into the Figma-component recreation itself (button
       * copy, list-item label...) — kept as data, not hardcoded in the
       * component, so it switches with the language toggle like everything
       * else on the page instead of staying frozen in one language. */
      componentLabels: {
        primaryButton: string;
        pillBadge: string;
        statValue: string;
        statLabel: string;
        achievementTitle: string;
        dangerAction: string;
        navItems: [string, string, string, string];
        textFieldLabel: string;
        textFieldPlaceholder: string;
        dayInitials: [string, string, string, string, string, string, string];
        statusBadges: [string, string, string];
        dateFieldLabel: string;
        dateFieldValue: string;
        statGrid: [{ value: string; label: string }, { value: string; label: string }];
        textFieldFilledValue: string;
        textFieldErrorValue: string;
        textFieldErrorMessage: string;
        achievementLocked: string;
      };
    }
  | {
      type: "development";
      heading: string;
      subheading: string;
      body: string;
      stack: string[];
      terminalLines: TerminalLine[];
      prototypeLabel: string;
      prototypeHref: string;
      videoPendingLabel: string;
      /** Screen-recording of the running prototype, composited into the
       * same iPhone frame used elsewhere on the site — shown instead of
       * the "pending upload" placeholder once a recording exists. */
      videoSrc?: string;
    }
  | {
      type: "ai-agents";
      heading: string;
      subheading: string;
      aiLabel: string;
      aiItems: string[];
      humanLabel: string;
      humanItems: string[];
      note: string;
    }
  | {
      type: "text-cards";
      heading: string;
      subheading?: string;
      cards: { label: string; paragraphs: string[] }[];
    }
  | {
      type: "research-plan";
      heading: string;
      subheading?: string;
      questionsLabel: string;
      questions: string[];
      hypothesisLabel: string;
      hypothesis: string[];
      objectivesLabel: string;
      generalLabel: string;
      general: string[];
      specificLabel: string;
      specific: string[];
      methodsLabel: string;
      methodsIntro: string;
      methodsTable: SimpleTable;
    }
  | {
      type: "text-intro";
      heading: string;
      subheading?: string;
      paragraphs: string[];
    }
  | {
      type: "bullet-cards";
      heading: string;
      subheading?: string;
      intro?: string;
      cards: { label: string; body?: string; bullets?: string[]; attribution?: string }[];
      /** Fix the grid at two columns on large screens, so two cards fill the row
       * instead of leaving a third column empty. */
      twoColumns?: boolean;
    }
  | {
      type: "reviews";
      heading: string;
      subheading?: string;
      reviews: { title: string; rating: number; date: string; author: string; body: string }[];
    }
  | {
      type: "user-persona";
      heading: string;
      subheading?: string;
      persona: {
        name: string;
        photo?: { src: string; alt: string };
        fields: string[];
        quote: string;
        bio: string;
        keywordsLabel: string;
        keywords: string;
        motivationsLabel: string;
        motivations: string;
        goalsLabel: string;
        goals: string;
        frustrationsLabel: string;
        frustrations: string;
      };
      personalityLabel: string;
      traits: { left: string; right: string; value: number }[];
    }
  | {
      type: "empathy-map";
      heading: string;
      subheading?: string;
      photo?: { src: string; alt: string };
      saysLabel: string;
      says: string[];
      thinksLabel: string;
      thinks: string[];
      doesLabel: string;
      does: string[];
      feelsLabel: string;
      feels: string[];
      painLabel: string;
      pain: string[];
      gainLabel: string;
      gain: string[];
    }
  | {
      type: "journey-map";
      heading: string;
      subheading?: string;
      steps: { label: string; sentiment: "positive" | "neutral" | "negative" }[];
      painPointsLabel: string;
      painPoints: string[];
      opportunitiesLabel: string;
      opportunities: string[];
    }
  | {
      type: "quote-cards";
      heading: string;
      subheading?: string;
      intro?: string;
      cards: { name: string; photo?: { src: string; alt: string }; text: string }[];
    }
  | {
      type: "hmw";
      heading: string;
      subheading?: string;
      intro?: string;
      questions: string[];
      primaryIndex?: number;
    }
  | {
      type: "solution-compare";
      heading: string;
      subheading?: string;
      intro?: string;
      currentLabel: string;
      currentScreens: { placeholder: string }[];
      solutionLabel: string;
      solutionScreens: { placeholder: string }[];
    }
  | {
      type: "concept-explorations";
      heading: string;
      subheading?: string;
      images: { placeholder: string }[];
      table: SimpleTable;
    }
  | {
      type: "before-after-pairs";
      heading: string;
      subheading?: string;
      pairs: { before: WireframeScreen["image"]; after: WireframeScreen["image"]; caption: string }[];
    }
  | {
      type: "links";
      heading: string;
      subheading?: string;
      /** An item without `href` renders as plain text instead of a link —
       * for a destination that doesn't exist yet. */
      links: { label: string; description?: string; href?: string }[];
    };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  tags: string[];
  coverImage: string | null;
  coverAlt: string;
  behanceUrl: string;
  contentReady: boolean;
  /** Omits this project from the homepage grid without deleting its data or
   * breaking its own /projects/[slug] page for anyone with the direct link —
   * for pulling a case study out of rotation temporarily. */
  hidden?: boolean;
  /** Shows the card in the homepage grid (unlike `hidden`) but greyed out
   * and non-interactive — for a project whose case study isn't written up
   * on-site yet, so it's visible as "coming soon" instead of a dead end. */
  disabled?: boolean;
  /** Renders as a plain, continuously scrolling page instead of ScrollMain's
   * one-section-per-viewport snap — for a case study whose sections are
   * dense, variable-length research material (tables, review grids, a
   * persona card) rather than visual, evenly-paced narrative beats, where
   * forcing every section to fill exactly one screen would either clip
   * long sections or leave short ones mostly empty. */
  plainScroll?: boolean;
  sections: {
    context: CaseStudySection;
    process: CaseStudySection;
    decisions: CaseStudySection;
    result: CaseStudySection;
  };
  /** When present, the project page renders these instead of `sections`. */
  caseStudyBlocks?: CaseStudyBlock[];
  /** Phone-framed mockup shown next to the generic (non-`caseStudyBlocks`)
   * header, for projects that don't have a full `hero` block. */
  heroImage?: CaseStudyImage;
};

export const projects: Project[] = [
  {
    slug: "chacha",
    title: "Chacha",
    tagline: "A store with WhatsApp checkout, and its own admin, for a brand of hand-painted fans and tote bags.",
    tags: ["UX/UI", "Design to Code + AI", "Astro"],
    coverImage: "/projects/chacha/cover.jpg",
    coverAlt: "Chacha store product grid: hand-painted fans and denim tote bags, each with its price and name",
    behanceUrl: "",
    contentReady: true,
    sections: {
      context: { heading: "Context & problem", body: "Chacha is my own small business: it makes hand-painted fans and tote bags and sells over WhatsApp, like many small businesses in Argentina." },
      process: { heading: "Process", body: "Designed and built with Claude Code, in phases that were reviewed in the browser before moving on: a store with WhatsApp checkout and an admin on the same site." },
      decisions: { heading: "Key decisions", body: "One-step checkout over WhatsApp, a single mode per store, and an admin with Google sign-in that keeps its data in the business's own Google Sheet." },
      result: { heading: "Result", body: "Published with the real catalog and tested end to end with test orders. The business is on pause, so it hasn't received real orders yet." },
    },
    caseStudyBlocks: [
      {
        type: "hero",
        title: "Chacha",
        subtitle: "An online store where the order goes out already assembled over WhatsApp, and an admin so the owner can manage the catalog without touching code.",
        images: [
          { src: "/projects/chacha/hero-laptop.webp", alt: "Chacha store on a laptop: the product grid with hand-painted fans and denim tote bags" },
        ],
        frameless: true,
        meta: [],
        tags: ["UX/UI · product", "Design to Code + AI", "Astro / Cloudflare"],
      },
      {
        type: "text-cards",
        heading: "01 · Context & problem",
        cards: [
          { label: "Context", paragraphs: ["Chacha is my own small business: it makes hand-painted fans and tote bags, and also sells selected home decor. Each piece is unique, and orders are handled over WhatsApp."] },
          { label: "Problem", paragraphs: ["Like many small businesses in Argentina, Chacha sells over WhatsApp. From the owner's side, and from my own experience, that means answering the same questions by hand and losing track of what was ordered. On the buyer's side, the assumption (not yet validated) is that a store with a cart and online payment adds steps its customers don't use. The challenge was a catalog that stays simple to buy from and easy to manage without code."] },
        ],
      },
      {
        type: "browser-mockups",
        heading: "02 · Key decision",
        subheading: "Checkout happens in one step: the buyer picks products and the order goes out already assembled over WhatsApp, with the order number, the items, the buyer's name, the delivery and the payment method. The cart and the buyer's details share a single screen, with no “Continue” button. Each store works in a single mode, WhatsApp or online payment, with no mixed carts: mixing them adds decisions for the buyer and edge cases in orders. This first version only closes over WhatsApp, and payment and delivery are agreed in the chat.",
        url: "chacha-tienda.../",
        perPage: 2,
        screens: [
          { caption: "Home", url: "chacha-tienda.../", image: { src: "/projects/chacha/desk-01-home.jpg", alt: "Chacha store home on desktop, with the banner and the featured accessories" } },
          { caption: "Product page", url: "chacha-tienda.../producto", image: { src: "/projects/chacha/desk-02-producto.jpg", alt: "Product page with the photo, the price, the quantity selector and the Add to cart button" } },
          { caption: "Cart", url: "chacha-tienda.../carrito", image: { src: "/projects/chacha/desk-03-carrito.jpg", alt: "Cart with two products, the subtotal and the start of the buyer's details form" } },
          { caption: "Details and send", url: "chacha-tienda.../carrito", image: { src: "/projects/chacha/desk-04-datos-y-envio.jpg", alt: "Buyer details, payment method, bot check and the Send order by WhatsApp button" } },
        ],
      },
      {
        type: "bullet-cards",
        heading: "03 · Two users",
        twoColumns: true,
        cards: [
          {
            label: "Buyer (the store)",
            body: "Browses the catalog, picks pieces and sends the order without creating an account or logging in.",
            bullets: [
              "Goal: pick a piece and place the order in as few steps as possible",
              "Main frustration (assumption): having to message on WhatsApp to ask the price and stock of each product",
            ],
          },
          {
            label: "Owner (the admin)",
            body: "Manages orders, products and stock from a phone, signing in with the business's Google account, without touching code.",
            bullets: [
              "Goal: keep the catalog and the stock up to date and answer orders without code",
              "Main frustration: answering the same questions by hand and losing track of what was ordered",
            ],
          },
        ],
      },
      {
        type: "browser-mockups",
        heading: "04 · Admin panel",
        subheading: "The admin lives at /admin, on the same site as the store, and only the business's Google account can sign in: there are no passwords to build or maintain. It has two tabs, Orders and Products. Each order arrives as pending and reserves its stock for 24 hours. The owner confirms or cancels it, with an undo, and can open a WhatsApp chat with the buyer from the order. Products are loaded with photos, variants and stock; the photos are resized in the browser and saved in the business's Drive, and all the data lives in the business's own Google Sheet.",
        url: "chacha-tienda.../admin",
        perPage: 2,
        screens: [
          { caption: "Orders, sorted by status (sample data)", image: { src: "/projects/chacha/admin-02.jpg", alt: "Admin panel: the orders list with sample orders, with tabs by status" } },
          { caption: "Products, with stock and visibility", image: { src: "/projects/chacha/admin-03.jpg", alt: "Admin panel: the product list with stock and store visibility" } },
          { caption: "Product upload with a live store preview", image: { src: "/projects/chacha/admin-04.jpg", alt: "Admin panel: the new product form with a live preview of the store listing" } },
        ],
      },
      {
        type: "ai-agents",
        heading: "05 · From design to code with AI",
        subheading: "The store and its admin were built with Claude Code, working in phases: each phase was reviewed in the browser and approved before the next one started.",
        aiLabel: "the AI did",
        aiItems: [
          "Wrote the code for the store, the admin, the Cloudflare Worker and the Google Apps Script",
          "Wrote the automated test suite",
          "Researched the options for Google quotas, admin access, photo storage and bot protection, and recommended one",
          "Documented decisions, specs and setup guides in the repository",
        ],
        humanLabel: "was decided and reviewed by hand",
        humanItems: [
          "Product rules: closing only over WhatsApp, one mode per store, cart and details on one screen",
          "Architecture and security choices: admin with Google sign-in, Cloudflare Workers, and limits against fake orders",
          "Brand, logo and photos",
          "Reviewing every phase in the browser and testing it with real Google data",
        ],
        note: "The AI proposed options and wrote the code; the product and architecture decisions were chosen and approved before building on them.",
      },
      {
        type: "wireframe-filmstrip",
        heading: "06 · Responsive",
        subheading: "The sections above show the desktop version to explain what was built. Both the store and the admin also adapt to the phone: the layout moves to a single column, the menu collapses, and the cart and the buyer's details still share one screen. The admin works from the phone too, so the owner can manage orders, products and stock without a computer, and the order message is built to be read in WhatsApp.",
        cardWidth: 150,
        singleRow: true,
        screens: [
          { caption: "Home", image: { src: "/projects/chacha/tienda-01-home.jpg", alt: "Chacha store home on mobile, with the banner and the featured accessories" } },
          { caption: "Product page", image: { src: "/projects/chacha/tienda-02-producto.jpg", alt: "Product page on mobile with the price, quantity selector and the Add to cart button" } },
          { caption: "Cart", image: { src: "/projects/chacha/tienda-03-carrito.jpg", alt: "Cart on mobile with two products and the subtotal" } },
          { caption: "Details and send", image: { src: "/projects/chacha/tienda-04-datos-y-envio.jpg", alt: "Buyer details, bot check and the Send order by WhatsApp button, on mobile" } },
          { caption: "WhatsApp message (illustration)", image: { src: "/projects/chacha/tienda-05-whatsapp-mensaje.jpg", alt: "Illustration of the WhatsApp message the store generates with the order" } },
          { caption: "Admin sign-in", image: { src: "/projects/chacha/admin-01-acceso.jpg", alt: "Admin sign-in on mobile: Manage your store, with the Sign in with Google button" } },
        ],
      },
      {
        type: "bullet-cards",
        heading: "07 · Stack",
        cards: [
          {
            label: "Stack",
            bullets: [
              "Frontend: Astro and Preact, in TypeScript",
              "Backend / data: a Cloudflare Worker that bridges to Google Sheets (database, through Apps Script) and Google Drive (photos), with Cloudflare Turnstile against bots",
              "Hosting: Cloudflare Workers",
              "Tests: 118 tests in the store",
            ],
          },
        ],
      },
      {
        type: "text-intro",
        heading: "08 · Result and next steps",
        paragraphs: [
          "Published with the real catalog and tested end to end with test orders. The business is on pause, so it hasn't received real orders yet.",
          "Two directions are planned: a version with online payment, as a separate mode that never mixes with the WhatsApp one, and consolidating what was built into a reusable template that can be adapted to other small businesses.",
        ],
      },
      {
        type: "links",
        heading: "09 · Links",
        links: [
          { label: "Store", description: "The live store, connected to the real catalog.", href: "https://chacha-tienda.atlas-de5cd208129d.workers.dev/" },
        ],
      },
    ],
  },
  {
    slug: "stride",
    title: "Stride",
    tagline: "A training app that guides absolute-beginner runners from their first jog onward.",
    tags: ["UX/UI", "Research + AI", "React Native"],
    coverImage: "/projects/stride/cover.png",
    coverAlt: "Stride cover: the app's welcome screen mockup next to the STRIDE wordmark, labeled \"Personal project 360\"",
    behanceUrl: "https://fmicieli.github.io/stride/",
    contentReady: true,
    sections: {
      context: {
        heading: "Context & problem",
        body: "Running looks simple, but starting isn't. Existing running apps assume a baseline fitness level a real beginner doesn't have. Stride is a mobile training app for people who've never run before or are at a very early stage — it generates a personalized, progressive training plan from the user's goal, current level, and day availability.",
      },
      process: {
        heading: "Process",
        body: "Research and benchmarking across six leading running apps via recorded self-testing, information architecture, low- and high-fidelity wireframes, a full design system, and a functional React Native prototype — with AI agents handling most of the repetitive execution.",
      },
      decisions: {
        heading: "Key decisions",
        body: "A single 'Today' screen instead of separate plan/workout tabs, progressive navigation reveal instead of showing everything at once, and 30 days of full free use instead of an immediate paywall.",
      },
      result: {
        heading: "Result",
        body: "A real functional prototype — not just navigable screens — deployed as a web demo on GitHub Pages, generating and persisting a personalized training plan from the onboarding answers.",
      },
    },
    caseStudyBlocks: [
      {
        type: "hero",
        title: "Stride",
        subtitle:
          "A training app for absolute-beginner runners who've never run before — no plans to choose between, no technical jargon, no overwhelm.",
        images: [
          { src: "/projects/stride/hero-welcome.png", alt: "Stride app welcome screen" },
        ],
        watermark: { src: "/projects/stride/logo-full.png", alt: "Stride logo" },
        deviceFrame: true,
        meta: [],
        tags: ["UX/UI · product", "Research + AI", "React Native / Expo"],
      },
      {
        type: "stride-problem",
        heading: "01 · The problem",
        subheading:
          "Running looks simple. Starting isn't. Existing running apps assume a baseline fitness level a real beginner doesn't have: they ask you to pick between plans, use technical jargon, and separate the training plan from the act of going out for a run.",
        bullets: [
          "Assume a physical baseline a real beginner doesn't have",
          "Use technical jargon without explaining it (pace, splits, cadence)",
          "Separate the training plan from the act of going out for a run",
        ],
        callout:
          "People who've never run before, with no technical vocabulary, who need small, achievable goals so they don't give up.",
        compareLabels: { generic: "Typical running apps", stride: "Stride" },
      },
      {
        type: "research",
        heading: "02 · Research",
        subheading:
          "To validate the problem, absolute beginners were studied against six leading running apps, combining desk research with recorded self-testing: each app's onboarding was simulated first-person, in the role of someone who had never run before.",
        competitors: [
          { name: "5K Runner", logo: "/projects/stride/logos/5k-runner.jpeg" },
          { name: "Nike Run Club", logo: "/projects/stride/logos/nike-run-club.png" },
          { name: "Strava", logo: "/projects/stride/logos/strava.png" },
          { name: "Runna", logo: "/projects/stride/logos/runna.webp" },
          { name: "Adidas Running", logo: "/projects/stride/logos/adidas-running.webp" },
          { name: "Zombies Run", logo: "/projects/stride/logos/zombies-run.png" },
        ],
        chartTitle: "TIME TO SOMETHING ACTIONABLE (recorded self-testing)",
        chartBars: [
          { label: "Adidas Running", caption: "56s", percent: 43, category: "noplan" },
          { label: "Zombies Run", caption: "94s", percent: 72, category: "workout" },
          { label: "Runna", caption: "99s", percent: 76, category: "paywall" },
          { label: "Nike Run Club", caption: "115s", percent: 88, category: "noplan" },
          { label: "Strava", caption: "116s", percent: 89, category: "noplan" },
          { label: "5K Runner", caption: "131s", percent: 100, category: "paywall" },
        ],
        legend: {
          workout: "real, actionable workout",
          paywall: "ends in a paywall",
          noplan: "ends with no plan at all",
        },
        insights: [
          "5K Runner is the only app that asks about real ability in plain terms — but hides it all behind an immediate paywall.",
          "Runna assesses level and goal, but 9 of 10 options assume the user already runs — \"starting from zero\" isn't first-class.",
          "Nike Run Club, Strava, and Adidas Running never ask about physical ability before letting the user start on their own.",
          "Zombies Run gives a real workout in onboarding, but without checking fit, and with a sharp intensity jump in week 3.",
        ],
        quote:
          "The right pattern already exists and works in at least one competitor — but it always comes tied to a friction that cancels it out. That's the open space for Stride.",
      },
      {
        type: "benchmarking-dimensions",
        heading: "03 · Benchmarking",
        subheading:
          "Across the same set of apps, three more dimensions were analyzed beyond onboarding: navigation, plan structure, and checkout.",
        competitors: [
          { name: "5K Runner", logo: "/projects/stride/logos/5k-runner.jpeg" },
          { name: "Runna", logo: "/projects/stride/logos/runna.webp" },
          { name: "Strava", logo: "/projects/stride/logos/strava.png" },
          { name: "Adidas Running", logo: "/projects/stride/logos/adidas-running.webp" },
          { name: "Zombies Run", logo: "/projects/stride/logos/zombies-run.png" },
          { name: "Nike Run Club", logo: "/projects/stride/logos/nike-run-club.png" },
        ],
        dimensions: [
          {
            title: "Navigation",
            text: "Nike and Strava split \"your plan\" from \"run now\" into separate tabs. Runna gets it right with its \"Today\" tab — the only idea in the set worth borrowing.",
          },
          {
            title: "Plans",
            text: "No app adjusts progression based on how the user actually performed. All of them scale by calendar, not real evidence.",
          },
          {
            title: "Checkout",
            text: "Payment friction is just as decisive as onboarding friction: the 2 apps that understand their user best are also the ones that ask for a card fastest.",
          },
        ],
        table: {
          columns: ["App", "Price", "Real free tier"],
          rows: [
            ["5K Runner", "US$49.99 lifetime", "No — 7-day trial"],
            ["Runna", "US$19.99/mo", "No"],
            ["Strava", "US$11.99/mo", "Yes, no structured plans"],
            ["Adidas Running", "US$9.99/mo", "Yes, basic tracking"],
            ["Zombies Run", "US$6.99/mo", "3 free weeks of real content"],
            ["Nike Run Club", "Free", "Yes, no plan suggestion"],
          ],
        },
        callout:
          "Based on that, Stride defines its access model: 30 days of full use with no \"free trial\" notice at all, then a low, one-time payment to continue.",
      },
      {
        type: "architecture-sitemap",
        heading: "04 · Information architecture",
        subheading:
          "A single central screen (\"Today\") answers \"what's on for me today?\" The numbered onboarding has 6 steps (goal → starting point → availability → projection → generated plan → account), and navigation reveals itself progressively so it doesn't overwhelm from day one.",
        startLabel: "Start",
        onboardingLabel: "Onboarding",
        onboardingSub: "6 steps",
        navItems: [
          { label: "Today", sub: "today's workout", highlight: true },
          { label: "Progress", sub: "streak + history" },
          { label: "Achievements", sub: "next milestone" },
          { label: "Profile", sub: "account & settings" },
        ],
        subflowLabel: "Active workout",
        subflowSub: "sub-flow",
      },
      {
        type: "concept-explorations",
        heading: "05 · Concept explorations",
        subheading:
          "[EXAMPLE] Three directions were explored for the main flow before committing to low-fidelity wireframes. Replace this text with the real rationale, and the images below with the actual concept sketches.",
        images: [
          { placeholder: "Concept A — sketch or mockup" },
          { placeholder: "Concept B — sketch or mockup" },
          { placeholder: "Concept C — sketch or mockup" },
        ],
        table: {
          columns: ["Idea", "Advantage", "Risk"],
          rows: [
            [
              "[EXAMPLE] Direction A — a single \"Today\" screen",
              "[EXAMPLE] Shortest path to the first workout",
              "[EXAMPLE] Less room for progress details",
            ],
            [
              "[EXAMPLE] Direction B — plan and workout as separate tabs",
              "[EXAMPLE] Familiar structure, like other running apps",
              "[EXAMPLE] Splits the plan from the act of running",
            ],
            [
              "[EXAMPLE] Direction C — guided, step-by-step daily session",
              "[EXAMPLE] Very low cognitive load for a beginner",
              "[EXAMPLE] Feels restrictive after the first few weeks",
            ],
          ],
        },
      },
      {
        type: "wireframe-filmstrip",
        heading: "06 · Low-fidelity wireframes",
        subheading:
          "21 screens were transcribed in grayscale, with no rounded corners and no design components — a deliberately simple step, focused on validating content, layout, and flow before investing in visual polish.",
        cardWidth: 252, // 210 * 1.2
        screens: [
          { caption: "Goal", image: { src: "/projects/stride/wireframes-lofi/a2-meta.jpg", alt: "Low-fidelity wireframe: onboarding goal selection screen" } },
          { caption: "Account", image: { src: "/projects/stride/wireframes-lofi/a7-cuenta.jpg", alt: "Low-fidelity wireframe: onboarding account creation screen" } },
          { caption: "Today", image: { src: "/projects/stride/wireframes-lofi/b1-hoy.jpg", alt: "Low-fidelity wireframe: Today screen with today's workout" } },
          { caption: "My plan", image: { src: "/projects/stride/wireframes-lofi/b2-mi-plan.jpg", alt: "Low-fidelity wireframe: My plan screen with weekly breakdown" } },
          { caption: "Pause", image: { src: "/projects/stride/wireframes-lofi/c3-pausa.jpg", alt: "Low-fidelity wireframe: workout paused modal" } },
        ],
      },
      {
        type: "design-system",
        heading: "07 · Design system",
        subheading:
          "A complete design system built in Figma, verified against WCAG AA. Plus Jakarta Sans as the primary typeface and JetBrains Mono for numeric values — used only inside this panel, not across the rest of the site. Dark mode, with lime green as the brand accent.",
        stats: [
          { value: "25", label: "components" },
          { value: "8", label: "sections" },
          { value: "62", label: "variables" },
          { value: "12", label: "text styles" },
        ],
        typeSpecimen: [
          { sample: "Ready for today?", meta: "Display · 30 / 800", size: 30, weight: 800 },
          { sample: "Interval jog", meta: "Heading · 20 / 700", size: 20, weight: 700 },
          { sample: "20 min · C25K method", meta: "Body · 15 / 500", size: 15, weight: 500 },
          { sample: "WEEK 1 OF 4", meta: "Caption mono · 12 / 600", size: 12, weight: 600, mono: true },
        ],
        sectionLabels: { colorAccent: "COLOR · ACCENT", colorSurfaces: "COLOR · SURFACES", tintOpacity: "14% opacity" },
        componentLabels: {
          primaryButton: "Resume workout",
          pillBadge: "Today's workout",
          statValue: "0 days",
          statLabel: "current streak",
          achievementTitle: "First km",
          achievementLocked: "5 km",
          dangerAction: "Delete account",
          navItems: ["Today", "Progress", "Achievements", "Profile"],
          textFieldLabel: "Distance goal",
          textFieldPlaceholder: "Enter your goal",
          dayInitials: ["M", "T", "W", "T", "F", "S", "S"],
          statusBadges: ["Rest", "Current", "+2 km"],
          dateFieldLabel: "Start date",
          dateFieldValue: "Mar 12, 2026",
          statGrid: [
            { value: "12", label: "km this week" },
            { value: "3h 20m", label: "total time" },
          ],
          textFieldFilledValue: "5 km",
          textFieldErrorValue: "0 km",
          textFieldErrorMessage: "Enter a number greater than 0",
        },
      },
      {
        type: "wireframe-filmstrip",
        heading: "08 · High-fidelity wireframes",
        subheading:
          "The MVP's 21 screens were rebuilt using real instances of the design system's components (not loose elements that only imitate their look), replacing grayscale with the definitive color, typography, and spacing tokens. Flow: Onboarding → Today → Active workout → Progress → Profile.",
        cardWidth: 184, // narrower than the default 210 so 7 screens split 4 + 3, not 3 + 3 + 1
        cardFill: true, // both rows share the same column width; the full first row fills 100%
        screens: [
          { caption: "Goal", image: { src: "/projects/stride/wireframes-hifi/a2-meta.png", alt: "High-fidelity screen: onboarding goal selection" } },
          { caption: "Account", image: { src: "/projects/stride/wireframes-hifi/a7-cuenta.png", alt: "High-fidelity screen: onboarding account creation" } },
          { caption: "Today", image: { src: "/projects/stride/wireframes-hifi/b1-hoy.png", alt: "High-fidelity screen: Today, with today's workout" } },
          { caption: "Active workout · Paused", image: { src: "/projects/stride/wireframes-hifi/c3-pausa.png", alt: "High-fidelity screen: active workout, paused state" } },
          { caption: "Progress", image: { src: "/projects/stride/wireframes-hifi/b2-progreso.png", alt: "High-fidelity screen: Progress, with streak and history" } },
          { caption: "Achievements", image: { src: "/projects/stride/wireframes-hifi/b3-logros.png", alt: "High-fidelity screen: Achievements" } },
          { caption: "Profile", image: { src: "/projects/stride/wireframes-hifi/b4-perfil.png", alt: "High-fidelity screen: Profile" } },
        ],
      },
      {
        type: "before-after-pairs",
        heading: "09 · From low-fi to hi-fi",
        subheading:
          "How three key screens changed from the grayscale wireframes to the final design, and the reasoning behind each change.",
        pairs: [
          {
            before: { src: "/projects/stride/wireframes-lofi/a2-meta.jpg", alt: "Low-fidelity wireframe: onboarding goal selection screen" },
            after: { src: "/projects/stride/wireframes-hifi/a2-meta.png", alt: "High-fidelity screen: onboarding goal selection" },
            caption: "Goal — Options name the full action (\"Run 5K\") and explain \"21K (half marathon)\", since beginners don't know the jargon.",
          },
          {
            before: { src: "/projects/stride/wireframes-lofi/a7-cuenta.jpg", alt: "Low-fidelity wireframe: onboarding account creation screen" },
            after: { src: "/projects/stride/wireframes-hifi/a7-cuenta.png", alt: "High-fidelity screen: onboarding account creation" },
            caption: "Account — A name field personalizes Today, with inline validation and a sign-in link. Apple sign-in was dropped (web prototype).",
          },
          {
            before: { src: "/projects/stride/wireframes-lofi/b1-hoy.jpg", alt: "Low-fidelity wireframe: Today screen with today's workout" },
            after: { src: "/projects/stride/wireframes-hifi/b1-hoy.png", alt: "High-fidelity screen: Today, with today's workout" },
            caption: "Today — Instead of linking to the plan, it shows everything at a glance: workout, progress ring, streak and next days.",
          },
        ],
      },
      {
        type: "development",
        heading: "10 · Development",
        subheading:
          "The prototype was built in React Native + Expo, with TypeScript and NativeWind as the styling layer, pulling in the brand typeface via Google Fonts. The project was scaffolded from scratch, implementing the full design system (tokens, components, and logo) directly in code.",
        body: "The result is a real functional prototype, not just navigable screens: it generates the training plan from the onboarding answers and persists the user's data.",
        stack: ["React Native", "Expo", "TypeScript", "NativeWind"],
        terminalLines: [
          { kind: "comment", text: "// project scaffolded from scratch" },
          { kind: "prompt", text: "implement full design system" },
          { kind: "comment", text: "// tokens, components, brand typeface" },
          { kind: "prompt", text: "deploy → GitHub Pages" },
        ],
        prototypeLabel: "Functional prototype",
        prototypeHref: "https://fmicieli.github.io/stride/",
        videoPendingLabel: "navigation video pending upload",
        videoSrc: "/projects/stride/prototype-demo.mp4",
      },
      {
        type: "ai-agents",
        heading: "11 · Use of AI agents",
        subheading:
          "Much of this project's execution work was done with AI agents (mainly Claude Code, in some cases with write access to the Figma file).",
        aiLabel: "the AI did",
        aiItems: [
          "Research and benchmarking synthesis",
          "Full component and token catalog build",
          "Low- and high-fidelity wireframe transcription",
          "Functional prototype scaffolding",
        ],
        humanLabel: "stayed 100% human",
        humanItems: [
          "Product and brand direction",
          "Judgment on which training combinations are safe for a beginner",
          "Information architecture decisions",
          "Validating the agent's work was correct (real instances, not lookalike copies)",
        ],
        note: "Delegating repetitive execution to agents, while keeping judgment calls for the decisions, considerably reduced the total process time compared to doing it entirely by hand.",
      },
      {
        type: "next-steps",
        heading: "12 · Next steps",
        subheading: "This process hasn't included testing with real users yet. The next steps are:",
        phases: [
          { title: "Test", items: ["Test the full flow with real beginners."] },
          { title: "Gather feedback", items: ["Gather feedback on the friction points found."] },
          { title: "Iterate", items: ["Iterate on onboarding, the plan, and navigation based on those findings."] },
        ],
      },
    ],
  },
  {
    slug: "bbva-frances",
    title: "BBVA Francés App Redesign",
    tagline:
      "Simplifying the home screen and transfer flow to improve the mobile banking experience.",
    tags: ["UX Research", "Mobile", "Fintech"],
    coverImage: "/projects/bbva-frances/cover.png",
    coverAlt: "Screens from the BBVA Francés app redesign",
    behanceUrl: "https://www.behance.net/gallery/243625059/BBVA-Francs-Caso-de-Estudio",
    contentReady: true,
    sections: {
      context: {
        heading: "Context & problem",
        body: "The BBVA Argentina app resolved a transfer in 6 steps, with information scattered across the home screen and friction finding the most frequent actions. This was an unsolicited redesign: a self-directed exercise exploring how to simplify the flow without access to the real product team, starting from heuristic research on the published app.",
      },
      process: {
        heading: "Process",
        body: "A heuristic (Nielsen) evaluation of the current app, step-by-step mapping of the transfer flow, identifying friction points, and re-prioritizing home screen information based on actual usage frequency reported by users in prior research.",
      },
      decisions: {
        heading: "Key decisions",
        body: "Consolidated redundant confirmation steps, moved destination account selection up to the first step, and redesigned the home screen to prioritize direct transfer shortcuts over promotional content.",
      },
      result: {
        heading: "Result",
        body: "The transfer flow went from 6 steps to 3 steps + a confirmation screen, keeping the necessary security validations while removing unnecessary navigation friction.",
      },
    },
    caseStudyBlocks: [
      {
        type: "hero",
        title: "BBVA Francés App Redesign",
        subtitle:
          "Simplifying the home screen and transfer flow to improve the mobile banking experience",
        video: { src: "/projects/bbva-frances/cover-demo.mp4", alt: "App preview walkthrough" },
        watermark: { src: "/projects/bbva-frances/bbva-logo.svg", alt: "BBVA Francés logo" },
        meta: [
          { label: "Role", value: "UX/UI Designer" },
          { label: "Duration", value: "10 Days" },
          { label: "Platform", value: "iOS" },
          { label: "Tools", value: "Figma, Claude AI" },
        ],
        tags: ["Case study", "February 2026"],
      },
      {
        type: "problem",
        heading: "Problem",
        subheading: "What users think about BBVA Francés",
        quotes: [
          "I can't find how to transfer money",
          "Everything's mixed together, it's confusing",
          "I don't know when my transfer will arrive",
        ],
        stats: [
          { value: "42%", label: "Can't find basic functions" },
          { value: "80%", label: "UX problems, not technical ones" },
          { value: "#1", label: "Transfers — pain point" },
        ],
        note: "89 reviews analyzed — June 2025 to January 2026",
      },
      {
        type: "benchmarking",
        heading: "Benchmarking",
        subheading: "We analyzed 4 competitors in the Argentine market",
        note: "Steps to complete a transfer",
        rows: [
          {
            name: "Banco Galicia",
            steps: 6,
            logo: "/projects/bbva-frances/logos/banco-galicia.png",
          },
          {
            name: "Mercado Pago",
            steps: 4,
            logo: "/projects/bbva-frances/logos/mercado-pago.png",
          },
          { name: "Naranja X", steps: 4, logo: "/projects/bbva-frances/logos/naranja-x.png" },
          { name: "Cuenta DNI", steps: 2, logo: "/projects/bbva-frances/logos/cuenta-dni.png" },
          { name: "New solution", steps: 3, highlight: true },
        ],
      },
      {
        type: "solution",
        heading: "Solution",
        subheading: "How we solve the identified problems",
        points: [
          {
            number: "1",
            title: "Clear Visual Hierarchy",
            description: "The most used, most visible. Balance and key actions stand out.",
          },
          {
            number: "2",
            title: "Progressive Validation",
            description: "Catch errors early to avoid frustration.",
          },
          {
            number: "3",
            title: "Reduced Friction",
            description: "3 steps + a confirmation screen instead of 6. Fast without sacrificing security.",
          },
        ],
        annotations: [
          "Balance highlighted with maximum visual hierarchy",
          "Prioritized shortcuts: most-used front and center",
          "QR in the FAB for instant payments",
        ],
        phoneDemo: {
          frameSrc: "/projects/bbva-frances/solution-frame.png",
          frameAlt: "Redesigned home screen",
          scrollSrc: "/projects/bbva-frances/solution-scroll.jpg",
        },
      },
      {
        type: "flow-comparison",
        heading: "Transfer Flow Optimization",
        subheading: "From 6 confusing steps to 3 clearer steps + a confirmation screen",
        before: [
          { number: "1", label: "Account confirmation" },
          { number: "2", label: "Recipient selection" },
          { number: "3", label: "Recipient data confirmation" },
          { number: "4", label: "Transfer amount" },
          { number: "5", label: "Operation confirmation" },
          { number: "6", label: "SMS code confirmation" },
        ],
        after: [
          { number: "1", label: "Recipient" },
          { number: "2", label: "Data validation" },
          { number: "3", label: "Amount + account + confirm button" },
        ],
        afterLabel: "Redesign",
        reductionLabel: "50% reduction",
        highlights: [
          { title: "Early validation", description: "Prevents errors before they happen" },
          { title: "Combined steps", description: "Fewer frictions, same security" },
          { title: "Speed + Security", description: "Speed without compromising protection" },
        ],
      },
      {
        type: "step-guide",
        heading: "Step-by-Step Guide",
        subheading: "How the new transfer flow works: 3 steps + a confirmation screen",
        steps: [
          {
            number: "1",
            title: "Recipient",
            bullets: [
              "Single input (Alias/CBU/CVU)",
              "Recent contacts visible",
              "Automatic validation",
            ],
            images: [
              {
                videoSrc: "/projects/bbva-frances/step-1-recipient-demo.mp4",
                alt: "Screen recording of the recipient step: entering an alias/CBU/CVU with live validation",
              },
            ],
          },
          {
            number: "2",
            title: "Data Confirmation",
            bullets: [
              "Name and bank validated",
              "Shows full CBU and CUIT",
              "Option to save contact",
            ],
            images: [
              {
                videoSrc: "/projects/bbva-frances/step-2-data-confirmation-demo.mp4",
                alt: "Screen recording of the data confirmation step: recipient name and bank validated, full CBU and CUIT shown, save-contact option",
              },
            ],
          },
          {
            number: "3",
            title: "Amount + Source",
            bullets: [
              "Instant numeric keypad + visible balance",
              "Source account selection",
              "Confirm transfer button",
            ],
            images: [
              {
                videoSrc: "/projects/bbva-frances/step-3-amount-source-demo.mp4",
                alt: "Screen recording of the amount step: numeric keypad, visible balance, and source account selection",
              },
            ],
          },
          {
            number: "✓",
            title: "Confirmation screen",
            bullets: [
              "Clear visual status",
              "Receipt available",
              "Operation number, date, and time visible",
            ],
            images: [
              {
                src: "/projects/bbva-frances/step-4-success.png",
                alt: "Success screen: confirmation status, receipt, operation number, date and time",
              },
            ],
          },
        ],
      },
      {
        type: "impact",
        heading: "Design with Impact",
        cards: [
          {
            title: "Progressive Validation",
            problem: "Late errors in the process",
            solution: "Validation at every step",
            impact: "Prevents frustration",
          },
          {
            title: "Intermediate Confirmation",
            problem: "Users transfer to the wrong destination",
            solution: "Modal with complete data before the amount",
            impact: "Reviews the recipient before committing money",
          },
          {
            title: "Everything on One Screen",
            problem: "Fragmented screens lengthen the process",
            solution: "Amount + Account + Confirm button in a single view",
            impact: "Reduces steps without losing clarity",
          },
          {
            title: "Visual Hierarchy on Home",
            problem: "42% can't find basic functions",
            solution: "Highlighted balance + prioritized shortcuts",
            impact: "Immediate access to critical functions",
          },
        ],
      },
      {
        type: "next-steps",
        heading: "What's Next",
        subheading: "Next steps for the project",
        phases: [
          {
            title: "Phase 1: Validation",
            items: [
              "Usability testing: 5–8 users",
              "Track time, errors, satisfaction",
              "Iterate on findings",
            ],
          },
          {
            title: "Phase 2: Expansion",
            items: [
              "Pay bills (pain point #2)",
              "Account & transaction history",
              "Card management",
              "Settings & profile",
            ],
          },
          {
            title: "Phase 3: Implementation",
            items: [
              "Documentation",
              "Component library",
              "Animation & transition guides",
              "Dev team handoff",
            ],
          },
        ],
        disclaimer:
          "This is a personal conceptual redesign project created for educational and portfolio purposes. I am not affiliated with BBVA Francés, nor was I hired by the company to do this work. All proposals and designs are hypothetical and do not represent official BBVA plans. The brands, logos, and trade names shown are the property of their respective owners and are used solely for illustrative purposes in this case study.",
      },
    ],
  },
  {
    slug: "tribu-music",
    title: "Tribu Music",
    tagline: "A mobile app that connects people through live music.",
    tags: ["Product Design", "UI"],
    coverImage: "/projects/tribu-music/cover.png",
    coverAlt: "Tribu Music case study cover, showing the app logo and home screen",
    behanceUrl: "https://www.behance.net/gallery/241107187/Tribu-Music-Caso-de-estudio",
    contentReady: true,
    sections: {
      context: {
        heading: "Context & problem",
        body: "Tribu Music is a mobile app designed to connect people through live music — discovering nearby concerts and events, and connecting with others who share similar musical interests, based on in-depth UX research into the pain points of concertgoers.",
      },
      process: {
        heading: "Process",
        body: "Happy-path mapping, low-fidelity sketches digitized into wireframes, a defined grid and spacing system, Material Design 3 mid-fidelity wireframes, in-person usability testing with 5 users, and a full UI Kit ahead of the final high-fidelity screens.",
      },
      decisions: {
        heading: "Key decisions",
        body: "Replaced the ambiguous search icon with the brand logo as the home anchor, renamed \"My music tastes\" to the clearer \"Favorites\", and reorganized the action hierarchy on the event profile screen based on usability findings.",
      },
      result: {
        heading: "Result",
        body: "A WCAG 2.1 AA–compliant high-fidelity prototype with a complete design system (color, type, spacing, components), validated through usability testing with a 100% task success rate.",
      },
    },
    caseStudyBlocks: [
      {
        type: "hero",
        title: "Tribu Music",
        subtitle:
          "A mobile app that connects people through live music — discover nearby concerts and connect with others who share your taste.",
        images: [
          { src: "/projects/tribu-music/hero-discover-screen.png", alt: "Tribu Music app Discover screen" },
        ],
        mockupRadius: "9px",
        watermark: { src: "/projects/tribu-music/tribu-logo-white.svg", alt: "Tribu Music logo" },
        meta: [
          { label: "Role", value: "UX/UI Designer" },
          { label: "Program", value: "Talento Tech" },
          { label: "Date", value: "December 2025" },
        ],
        tags: ["Case study", "December 2025"],
      },
      {
        type: "context",
        heading: "01 · Context",
        subheading: "Research, benchmarking, and the target user",
        intro:
          "Tribu Music is a mobile app designed to connect people through live music. The app makes it possible to discover nearby concerts and music events, and helps users connect with others who share similar musical interests.",
        insightsHeading: "Key research insights:",
        insights: [
          "Users look for consolidated information about nearby concerts",
          "There's a need to connect with other people before the event",
          "Ticket purchasing needs to be accessible and visible",
          "Users value being able to coordinate attendance with groups",
        ],
        researchHeading: "Initial Research",
        researchText:
          "The project started from an in-depth UX research process carried out by the research team, which identified the needs and pain points of users who attend live music events.",
        benchmarkingHeading: "Benchmarking",
        benchmarkingColumns: ["Apps", "Strengths", "Weaknesses"],
        benchmarkingRows: [
          {
            app: "Spotify",
            logo: "/projects/tribu-music/logos/app-spotify.png",
            strengths:
              "Uses your Spotify listening data to recommend concerts. Good variety of offerings in Argentina, ranging from small to large artists.",
            weaknesses:
              "The concerts feature is hard to find among so much content. The paid tier limits usage, and there's no search or filter for concerts — only recommendation-based browsing.",
          },
          {
            app: "Concert discovery app",
            logo: "/projects/tribu-music/logos/app-b.png",
            strengths:
              "Can link with a Spotify, Amazon, or Apple account. Wide variety of offerings in Argentina, covering both large and mid-size artists. Filter by genre, location, and more.",
            weaknesses:
              "Navigating the app can be confusing, as can certain buttons' functions. The profile section and its features are unclear.",
          },
          {
            app: "Event social app",
            logo: "/projects/tribu-music/logos/app-c.png",
            strengths:
              "Event chats for the shows you're attending, letting you connect with people going to the same event. You can also upload photos from the show.",
            weaknesses:
              "Several bugs in how the app functions. Very little presence in Argentina, and the app's flow feels confusing due to how much information is packed in without hierarchy.",
          },
        ],
        benchmarkingCtaLabel: "View full benchmarking",
        persona: {
          name: "Victoria Rodríguez",
          quote: "Discover the world, discover what's inside you.",
          photo: { src: "/projects/tribu-music/victoria-rodriguez.jpg", alt: "Victoria Rodríguez" },
          fields: [
            { label: "Age", value: "25 years old" },
            { label: "Gender", value: "Female" },
            { label: "Location", value: "Avellaneda, Greater Buenos Aires" },
            { label: "Marital status", value: "Single" },
            { label: "Occupation", value: "Tattoo artist" },
          ],
          justificacionLabel: "Why this persona",
          justificacion:
            "She's interested in experiencing live music and learning more about Argentina's emerging music scene. She's young and part of the digitally native generation.",
          bioLabel: "Bio",
          bio: "Victoria has been running her own private tattoo studio for a few months now. She currently lives with her parents in the southern suburbs, but loves Buenos Aires' cultural scene. She likes to work and find inspiration through music, which accompanies her throughout her workday. While she's fascinated by CABA's cultural scene, she doesn't always find out about events in time and ends up missing most of the plans.",
          objetivosLabel: "Goals",
          objetivos: [
            "Listen to more live music and discover new artists.",
            "Not miss any show from her favorite bands.",
            "Not depend on friends or people she follows to find out about news or events.",
          ],
          motivacionesLabel: "Motivations",
          motivaciones: [
            "Being able to connect with new artists and music genres.",
            "Feeling fulfilled seeing her favorite artists live.",
            "Being inspired by other artists' scenes and movements.",
          ],
          frustracionesLabel: "Frustrations",
          frustraciones: [
            "Missing an artist's show and finding out days later through friends' stories or people she follows.",
            "Difficulty finding out about music events in CABA since she doesn't live in the city.",
            "Always listening to the same playlist.",
          ],
          habilidadesLabel: "Tech skills",
          habilidades: "She's comfortable with apps — uses TikTok, Instagram, Twitter, and YouTube.",
        },
        personaCtaLabel: "View full archetype",
      },
      {
        type: "design-process",
        heading: "02 · Design Process",
        subheading: "From hand-drawn sketches to Material Design 3 wireframes",
        happyPathHeading: "Happy Path",
        happyPathText:
          "As the first step of the design process, we mapped out a happy path identifying the 6 minimum views needed for the app's core flow.",
        happyPathImages: [
          { src: "/projects/tribu-music/sketch-login.png", alt: "Hand-drawn sketch of the login screen", label: "Login" },
          { src: "/projects/tribu-music/sketch-community.png", alt: "Hand-drawn sketch of the community screen", label: "Community" },
          { src: "/projects/tribu-music/sketch-chat.png", alt: "Hand-drawn sketch of the chat screen", label: "Chat" },
          { src: "/projects/tribu-music/sketch-discover.png", alt: "Hand-drawn sketch of the discover screen", label: "Discover" },
          { src: "/projects/tribu-music/sketch-settings.png", alt: "Hand-drawn sketch of the settings screen", label: "Settings" },
          { src: "/projects/tribu-music/sketch-profile.png", alt: "Hand-drawn sketch of the profile screen", label: "Profile" },
        ],
        digitizationHeading: "Digitizing the Happy Path",
        digitizationText:
          "As the first step of the design process, we mapped out a happy path identifying the 6 minimum views needed for the app's core flow.",
        digitizationImages: [
          { src: "/projects/tribu-music/wireframe-lofi-login.png", alt: "Digitized low-fidelity wireframe of the login screen", label: "Login" },
          { src: "/projects/tribu-music/wireframe-lofi-community.png", alt: "Digitized low-fidelity wireframe of the community screen", label: "Community" },
          { src: "/projects/tribu-music/wireframe-lofi-chat.png", alt: "Digitized low-fidelity wireframe of the chat screen", label: "Chat" },
          { src: "/projects/tribu-music/wireframe-lofi-discover.png", alt: "Digitized low-fidelity wireframe of the discover screen", label: "Discover" },
          { src: "/projects/tribu-music/wireframe-lofi-settings.png", alt: "Digitized low-fidelity wireframe of the settings screen", label: "Settings" },
          { src: "/projects/tribu-music/wireframe-lofi-profile.png", alt: "Digitized low-fidelity wireframe of the profile screen", label: "Profile" },
        ],
        gridHeading: "Grid System & Structure",
        gridText:
          "Before moving on to mid-fidelity wireframes, we established a consistent design system. Technical specifications:",
        gridSpecs: [
          { label: "Grid", value: "4 columns" },
          { label: "Margins", value: "16px" },
          { label: "Gutters", value: "8px" },
          { label: "Spacing system", value: "Defined tokens (xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px)" },
        ],
        gridDemoImage: {
          src: "/projects/tribu-music/grid-system-demo.png",
          alt: "Grid overlay across the app's core screens showing 4-column structure with 16px margins",
        },
        midFiHeading: "Mid-Fidelity Wireframes",
        midFiText:
          "We developed mid-fidelity wireframes incorporating Material Design 3 patterns. At this stage we added every screen needed to build an interactive prototype suitable for user testing.",
        midFiImages: [
          { src: "/projects/tribu-music/wireframe-midfi-login.png", alt: "Mid-fidelity wireframe of the login screen", label: "Login" },
          { src: "/projects/tribu-music/wireframe-midfi-community.png", alt: "Mid-fidelity wireframe of the community screen", label: "Community" },
          { src: "/projects/tribu-music/wireframe-midfi-chat.png", alt: "Mid-fidelity wireframe of the chat screen", label: "Chat" },
          { src: "/projects/tribu-music/wireframe-midfi-discover.png", alt: "Mid-fidelity wireframe of the discover screen", label: "Discover" },
          { src: "/projects/tribu-music/wireframe-midfi-settings.png", alt: "Mid-fidelity wireframe of the settings screen", label: "Settings" },
          { src: "/projects/tribu-music/wireframe-midfi-event.png", alt: "Mid-fidelity wireframe of the event profile screen", label: "Event Profile" },
        ],
      },
      {
        type: "usability-test",
        heading: "03 · Usability Testing",
        subheading:
          "We conducted in-person usability tests with 5 users, ages 25–35 — 100% task success",
        tasks: [
          "Search for the Bad Bunny concert using the search feature and go to the channel for people attending the event",
          "Go to Juan Pérez's chat, one of the people you connected with earlier",
          "Access the settings section within the app",
          'Go to the "My music tastes" section',
        ],
        resultsHeading: "Qualitative Results",
        resultsTable: {
          columns: ["Tasks", "Success Rate", "Avg. Time", "Avg. Clicks", "Time Range"],
          rows: [
            ["Sign up for the app", "100%", "00:08", "3.6", "00:05 - 00:15"],
            ["Search for a concert and go to the event channel", "100%", "00:10", "4.2", "00:08 - 00:12"],
            ["Go to Juan Perez's chat", "100%", "00:17", "7.2", "00:05 - 00:54"],
            ['"Settings" section', "100%", "00:04", "1.2", "00:01 - 00:12"],
            ['"My music tastes" section', "100%", "00:09", "3.2", "00:04 - 00:26"],
          ],
        },
        viewAllLabel: "View more",
        findingsHeading: "Key Findings",
        findings: [
          "Success rate: 100%",
          "Efficiency compromised: high variability in time and clicks",
          "Satisfaction: only 40% completed tasks without confusion, 60% reported difficulties",
        ],
        analysisHeading: "Analysis",
        analysis: [
          {
            title: "Confusion with the search icon:",
            text: "users didn't understand whether the search icon represented the app's home screen, causing disorientation in the main navigation",
          },
          {
            title: 'Ambiguity in "My music tastes":',
            text: "the label wasn't clear and didn't effectively communicate its purpose, contributing to the high variability in time (4 to 26 seconds) and clicks (2 to 8)",
          },
          {
            title: "No purchase CTA:",
            text: "several users explicitly asked how to buy tickets, showing that this function wasn't sufficiently accessible or visible",
          },
        ],
        surveyHeading: "Survey Results",
        surveyCharts: [
          {
            question: "Were you able to complete all the tasks in the app?",
            slices: [
              { label: "No problem", value: 60 },
              { label: "Some confusion", value: 40 },
            ],
          },
          {
            question: "How was your experience connecting with other people in the app?",
            slices: [
              { label: "Very Good", value: 20 },
              { label: "Bad", value: 20 },
              { label: "Neutral", value: 20 },
              { label: "Good", value: 40 },
            ],
          },
          {
            question: "Do you feel the app offers the features needed to find concerts and connect with other users?",
            slices: [
              { label: "Completely", value: 40 },
              { label: "Partially", value: 60 },
            ],
          },
        ],
        improvementsHeading: "Improvements Implemented",
        improvementsIntro: "Based on the testing findings, we implemented the following design improvements:",
        improvements: [
          "Replaced the search icon with the brand logo. This clearly identifies the home screen, establishing a clear starting point for navigation and reinforcing visual identity.",
          'Changed "My music tastes" to "Favorites": replacing it with more universal, concise wording that reduces cognitive load.',
          "Reorganized the action hierarchy on the event profile screen",
        ],
        beforeAfterHeading: "Before / After",
        beforeAfterPairs: [
          {
            label: "Home screen icon",
            before: { src: "/projects/tribu-music/before-search-icon.png", alt: "Before: search icon used as the home tab icon" },
            after: { src: "/projects/tribu-music/after-search-icon.png", alt: "After: brand logo used as the home tab icon" },
          },
          {
            label: 'Settings label ("My music tastes" → "Favorites")',
            before: { src: "/projects/tribu-music/before-mis-gustos.png", alt: 'Before: settings list showing "My music tastes"' },
            after: { src: "/projects/tribu-music/after-favoritos.png", alt: 'After: settings list showing "Favorites"' },
          },
          {
            label: "Event profile action hierarchy",
            before: { src: "/projects/tribu-music/before-perfil-recital.png", alt: "Before: event profile screen with original action hierarchy" },
            after: { src: "/projects/tribu-music/after-perfil-recital.png", alt: "After: event profile screen with reorganized action hierarchy" },
          },
        ],
      },
      {
        type: "brand-identity",
        heading: "04 · Visual Identity",
        subheading: "Logo, voice and tone, color, typography, and spacing",
        logoHeading: "Logo",
        logoIntro: "Combined logotype (symbol + modular typography) made up of:",
        logoBullets: [
          "Frequency bars: represent music as visual data — simple, rounded shapes that scale without issue",
          "Barlow Condensed Extrabold typeface: has a modern presence characteristic of festival posters and stays legible in small spaces",
          "Violet color: conveys creativity, nighttime energy, and a premium experience",
        ],
        logoHorizontal: { src: "/projects/tribu-music/logo-horizontal.svg", alt: "Tribu Music horizontal logo lockup" },
        logoVertical: { src: "/projects/tribu-music/logo-vertical.svg", alt: "Tribu Music vertical logo lockup" },
        voiceHeading: "Voice & Tone",
        voiceTitle: "Brand voice:",
        voiceBullets: [
          "Participatory and clear: empathetic content that facilitates interaction",
          "Simple: anyone can understand the content, regardless of background or education level",
        ],
        toneTitle: "Tone:",
        toneBullets: [
          'Warm and friendly: uses the informal "vos" to convey closeness while keeping respect',
          "Short and direct: concise writing that makes it easy to find and resolve things quickly",
          "Added-value messaging: communicating benefits from the start",
        ],
        colorHeading: "Color System",
        colorSwatches: [
          { name: "Primary", hex: "#121212" },
          { name: "Secondary", hex: "#FAFAFA" },
          { name: "Accent", hex: "#D4B5FF" },
        ],
        colorUsageTitle: "UI application:",
        colorUsageBullets: [
          "Primary action: violet background, black text",
          "Secondary action: transparent background, white border and text",
          "Tertiary (ghost) action: transparent background, violet border and text",
        ],
        colorAccessibilityTitle: "Accessibility:",
        colorAccessibilityBullets: [
          "Primary text (white / black): 18.5:1",
          "Secondary text (70% opacity): 7.8:1",
          "Primary button (black / violet): 8.2:1",
          "Active icon (violet / black): 4.9:1",
        ],
        viewAllLabel: "View more",
        typographyHeading: "Typography",
        fontFamiliesTitle: "Type families:",
        fontFamilies: [
          "Primary: Roboto (UI, body text)",
          "Alternative: Open Sans (fallback)",
          "Logo: Barlow Condensed (brand use only)",
        ],
        typeScaleTitle: "Type scale:",
        typeScaleTable: {
          columns: ["Use", "Size", "Weight", "Line Height"],
          rows: [
            ["H1", "28 px", "Extrabold", "36 px"],
            ["H2", "22 px", "Bold", "28 px"],
            ["H3", "18 px", "Medium", "24 px"],
            ["Body Large", "16 px", "Regular", "24 px"],
            ["Body Medium", "14 px", "Regular", "20 px"],
            ["Body Small", "12 px", "Regular", "16 px"],
            ["Button", "16 px", "Bold", "Auto"],
          ],
        },
        iconographyHeading: "Iconography",
        iconSpecsTitle: "Specifications:",
        iconSpecs: [
          "Primary color: violet for highlighted actions",
          "Secondary color: white (70%) for navigation",
          "Standard sizes: 24 px, 30 px, 34 px",
        ],
        iconUsageTitle: "Color usage:",
        iconUsageBullets: [
          "Active navigation icons: violet",
          "Inactive navigation icons: white (38%)",
          "Informational icons: white (70%)",
        ],
        spacingHeading: "Spacing & Layout",
        spacingTitle: "Spacing scale:",
        spacingTable: {
          columns: ["Token", "Value", "Usage"],
          rows: [
            ["xs", "4 px", "Minimum spacing"],
            ["sm", "8 px", "Between related elements"],
            ["md", "16 px", "Standard spacing"],
            ["lg", "24 px", "Between sections"],
            ["xl", "32 px", "Separation between blocks"],
          ],
        },
        radiusTitle: "Border radii:",
        radiusTable: {
          columns: ["Element", "Radius"],
          rows: [
            ["Buttons", "25 px (fully rounded)"],
            ["Icon buttons", "8 px"],
            ["Cards", "12 px"],
            ["Modals", "16 px"],
            ["Inputs", "8 px"],
            ["Chips", "16 px"],
            ["Tags", "16 px"],
          ],
        },
      },
      {
        type: "ui-kit",
        heading: "05 · UI Kit & Components",
        subheading: "Every component and state, ready for high fidelity",
        intro:
          "We built a complete UI Kit with every component needed for the high-fidelity implementation, including all of its states:",
        groups: [
          {
            title: "Text Fields",
            images: [
              {
                src: "/projects/tribu-music/uikit-textfields.png",
                alt: "Text field states: default, focused, error, filled, disabled",
                label: "Default / Focused / Error / Filled / Disabled",
              },
            ],
          },
          {
            title: "Cards",
            images: [
              { src: "/projects/tribu-music/uikit-cards-1.png", alt: "Card component states", label: "Default / Hover / Pressed" },
              { src: "/projects/tribu-music/uikit-cards-2.png", alt: "Card component states, alternate layout", label: "Default / Hover / Pressed" },
            ],
          },
          {
            title: "Top Bar",
            images: [{ src: "/projects/tribu-music/uikit-topbar.png", alt: "Top bar component", label: "Top Bar" }],
          },
          {
            title: "Buttons",
            images: [
              { src: "/projects/tribu-music/uikit-btn-primary.png", alt: "Primary button states", label: "Primary — Default / Hover / Pressed / Disabled" },
              { src: "/projects/tribu-music/uikit-btn-secondary.png", alt: "Secondary button states", label: "Secondary — Default / Hover / Pressed / Disabled" },
              { src: "/projects/tribu-music/uikit-btn-ghost.png", alt: "Ghost button states", label: "Ghost — Default / Hover / Pressed / Disabled" },
              { src: "/projects/tribu-music/uikit-btn-error.png", alt: "Error button states", label: "Error — Default / Hover / Pressed / Disabled" },
              { src: "/projects/tribu-music/uikit-btn-textlink.png", alt: "Text link button states", label: "Text Link — Default / Hover / Pressed / Disabled" },
              { src: "/projects/tribu-music/uikit-btn-icon.png", alt: "Icon button states", label: "Icon Button — Default / Focused" },
            ],
          },
          {
            title: "Navigation Bar",
            images: [{ src: "/projects/tribu-music/uikit-navbar.png", alt: "Navigation bar component", label: "Navigation Bar" }],
          },
          {
            title: "Tab Bar",
            images: [{ src: "/projects/tribu-music/uikit-tabbar.png", alt: "Tab bar component", label: "Tab Bar" }],
          },
          {
            title: "List Item",
            images: [{ src: "/projects/tribu-music/uikit-listitem.png", alt: "List item component", label: "List Item" }],
          },
          {
            title: "Chat Bubbles",
            images: [{ src: "/projects/tribu-music/uikit-chatbubbles.png", alt: "Chat bubble components", label: "Chat Bubbles" }],
          },
        ],
      },
      {
        type: "prototype",
        heading: "06 · High-Fidelity Prototype",
        subheading: "Testing improvements applied to the final screens",
        intro: "The improvements identified in testing were applied to the high-fidelity version, where we implemented:",
        bullets: [
          "Final color palette",
          "Typography per the established system",
          "UI Kit components",
          "Interactions and micro-animations",
          "States for every element",
        ],
        screens: [
          { src: "/projects/tribu-music/hifi-screen-login.png", alt: "High-fidelity login screen", label: "Login" },
          { src: "/projects/tribu-music/hifi-screen-discover.png", alt: "High-fidelity discover/home screen", label: "Discover" },
          { src: "/projects/tribu-music/hifi-screen-event.png", alt: "High-fidelity event profile screen (Bad Bunny)", label: "Event Profile" },
          { src: "/projects/tribu-music/hifi-screen-channels.png", alt: "High-fidelity community/channels screen", label: "Community" },
          { src: "/projects/tribu-music/hifi-screen-chat.png", alt: "High-fidelity individual chat screen with Juan Perez", label: "Chat" },
          { src: "/projects/tribu-music/hifi-screen-settings.png", alt: "High-fidelity settings screen", label: "Settings" },
        ],
      },
      {
        type: "accessibility",
        heading: "07 · Accessibility",
        subheading: "WCAG 2.1 AA compliance across the whole design",
        intro:
          "Tribu Music's design meets WCAG 2.1 Level AA accessibility requirements across every applicable area. Areas verified:",
        areas: [
          "Color contrast",
          "Text sizes",
          "Touch areas",
          "Component states",
          "Consistent navigation",
          "Accessible forms",
        ],
        typographyColorHeading: "Typography & Color",
        typographyColorIntro: "Every color pair exceeds the required minimums:",
        contrastTable: {
          columns: ["Element", "Contrast Ratio", "WCAG Minimum", "Status"],
          rows: [
            ["Primary text (#FAFAFA / #121212)", "18.5:1", "4.5:1", "✅"],
            ["Secondary text (70% opacity)", "7.8:1", "4.5:1", "✅"],
            ["Primary button (#121212 / #D4B5FF)", "8.2:1", "4.5:1", "✅"],
            ["Active icon (#D4B5FF / #121212)", "4.9:1", "3:1", "✅"],
            ["Elevated surface (#FAFAFA / #1E1E1E)", "17.2:1", "4.5:1", "✅"],
          ],
        },
        touchHeading: "Touch Areas",
        touchIntro: "Every touch target exceeds the minimum required size:",
        touchTable: {
          columns: ["Element", "Size", "AA Minimum", "Status"],
          rows: [
            ["Buttons", "48 px height", "24x24 px", "✅ Exceeds AAA"],
            ["Inputs", "56 px height", "24x24 px", "✅ Exceeds AAA"],
            ["Navigation icons", "40x40 px total area", "24x24 px", "✅ Exceeds AAA"],
            ["Tappable cards", "160x180 px", "24x24 px", "✅ Exceeds AAA"],
          ],
        },
        formsHeading: "Forms & Controls",
        formsLabelsTitle: "Labels & messages:",
        formsLabelsBullets: [
          "Every input has a visible, descriptive label",
          "Labels sit immediately next to their inputs",
          "Error messages use a red border + descriptive text below the input",
          "Descriptive placeholders with clear examples",
        ],
        formsStatesTitle: "Input states:",
        formsStatesBullets: ["Clearly differentiated states (default, focus, error, success)"],
        resultsHeading: "Compliance Results",
        complianceTable: {
          columns: ["Criteria", "Status"],
          rows: [
            ["Color contrast", "Meets"],
            ["Text sizes", "Meets"],
            ["Touch areas", "Meets"],
            ["Component states", "Meets"],
            ["Tappable cards", "Meets"],
            ["Consistent navigation", "Meets"],
            ["Accessible forms", "Meets"],
          ],
        },
      },
      {
        type: "closing",
        heading: "Thank You",
        subheading: "Thanks for following this case study",
        images: [
          { src: "/projects/tribu-music/hifi-screen-discover.png", alt: "Tribu Music discover screen" },
          { src: "/projects/tribu-music/hifi-screen-event.png", alt: "Tribu Music event profile screen" },
          { src: "/projects/tribu-music/hifi-screen-chat.png", alt: "Tribu Music chat screen" },
        ],
      },
    ],
  },
  {
    slug: "out",
    title: "Section design for OUT",
    tagline: "Explore, book, and live unique experiences in your city.",
    tags: ["UI", "Design System"],
    coverImage: "/projects/out/cover.png",
    coverAlt: "OUT app booking screen for a curated wine-tasting experience, shown on a phone mockup",
    behanceUrl: "https://www.behance.net/gallery/230515938/Diseno-de-seccion-para-OUT",
    contentReady: false,
    hidden: true,
    heroImage: {
      src: "/projects/out/hero-experience-profile.jpg",
      alt: "OUT app experience profile screen for \"Entre Cosechas\", showing photos, details, and a booking panel",
    },
    sections: {
      context: {
        heading: "Context",
        body: "OUT is an app that helps you find unique bars and restaurants in Buenos Aires. You can explore by neighborhood, style, or type of experience (like rooftops, live music, or cocktail bars). It shows you all the information you need to decide where to go: photos, contact info, ambiance, and more. **Ideal for anyone who wants to go out and discover new places without wasting time searching.**\n\nFor this project I developed a new section called **\"Experiences\"**, where users can discover special events at featured bars, with the option to book and pay directly from the app.\n\nWe also optimized the size of typography and interactive elements — buttons, filters, and more — to ensure better visibility and usability for all users.",
        images: [
          { src: "/projects/out/context-mockup-categories.png", alt: "OUT app screen showing venue categories: Skybar, Elegant, Themed, Speakeasy, Casual" },
          { src: "/projects/out/context-mockup-home.png", alt: "OUT app home screen showing a promo banner and featured and award-winning bars" },
        ],
      },
      process: { heading: "Process", body: "TODO: content pending" },
      decisions: { heading: "Key decisions", body: "TODO: content pending" },
      result: { heading: "Result", body: "TODO: content pending" },
    },
  },
  {
    slug: "medife-research",
    title: "Medifé Research",
    tagline: "Research case study for Medifé.",
    tags: ["UX Research", "Healthcare"],
    coverImage: "/projects/medife-research/cover.png",
    coverAlt: "Medifé wordmark on an orange background, labeled \"Coderhouse - UX Research, Florencia Micieli\"",
    behanceUrl: "https://www.behance.net/gallery/225357747/Medif-Research-Caso-de-estudio",
    contentReady: false,
    disabled: true,
    hidden: true,
    plainScroll: true,
    sections: {
      context: { heading: "Context & problem", body: "TODO: content pending" },
      process: { heading: "Process", body: "TODO: content pending" },
      decisions: { heading: "Key decisions", body: "TODO: content pending" },
      result: { heading: "Result", body: "TODO: content pending" },
    },
    caseStudyBlocks: [
      {
        type: "hero",
        title: "Medifé Research",
        subtitle:
          "UX research for Medifé Móvil, Argentina's prepaid healthcare app — identifying the friction points in booking a medical appointment.",
        meta: [],
        tags: ["UX Research", "Healthcare"],
      },
      {
        type: "text-cards",
        heading: "01 · Context & problem",
        subheading: "What Medifé is, the context behind this research, its purpose, and the problem it set out to address.",
        cards: [
          {
            label: "What is it?",
            paragraphs: [
              "Medifé is one of Argentina's leading prepaid healthcare companies, with more than 300,000 members and a nationwide presence through 60+ branches. It's part of the ASE Nacional organization and operates its own health center, Sanatorio Finochietto, located in the City of Buenos Aires.",
              "The Medifé Móvil app lets members manage a range of services from their phone — video consultations via Cam Doctor, digital credential downloads, security code (token) generation, provider directory lookup, and direct access to member support.",
            ],
          },
          {
            label: "Context",
            paragraphs: [
              "In an increasingly connected world, adopting technology has become essential to improving access to and quality of healthcare. Digitizing the healthcare system streamlines processes, reduces wait times, and simplifies paperwork — resulting in a faster, more efficient experience for patients.",
            ],
          },
          {
            label: "Purpose",
            paragraphs: [
              "This research set out to identify the pain points in using this tool, in order to improve the user experience.",
            ],
          },
          {
            label: "Problem",
            paragraphs: [
              "Today, booking a medical appointment through the platform presents a significant barrier for users. They have to look up the provider's contact info and reach out outside the platform entirely. This not only makes the experience tedious and unintuitive, it also increases the chances of scheduling errors.",
              "Addressing this would meaningfully improve the user experience by simplifying the booking process.",
            ],
          },
        ],
      },
      {
        type: "research-plan",
        heading: "02 · Research plan",
        subheading: "The questions guiding this research, the hypotheses being tested, the objectives, and the methods used to validate them.",
        questionsLabel: "Research questions",
        questions: [
          "What difficulties do users face when booking a medical appointment?",
          "How can we resolve the issues users have managing appointments with healthcare professionals?",
        ],
        hypothesisLabel: "Hypothesis",
        hypothesis: [
          "The process of managing medical appointments is tedious, causing frustration and potential failures when trying to complete it.",
          "Outdated information in the provider directory (Cartilla Médica) strongly contributes to failures in the appointment-booking process.",
        ],
        objectivesLabel: "Objectives",
        generalLabel: "General",
        general: [
          "Improve the user experience in the Medifé app",
          "Reduce the barriers users face when booking medical appointments.",
        ],
        specificLabel: "Specific",
        specific: [
          "Confirm whether appointment management is actually a pain point in the app.",
          "Identify what the user feels while using the app.",
          "Identify what kinds of improvements we can make to simplify the app's use.",
        ],
        methodsLabel: "Research methods",
        methodsIntro:
          "To carry out this research study, we'll use different methods that help us understand the problem and validate the hypotheses raised. These are:",
        methodsTable: {
          columns: ["Activity — Methods & Techniques", "Sample", "Participants", "Helps with"],
          rows: [
            [
              "User interviews",
              "5 users",
              "UX Researcher",
              "Exploratory primary research method – Attitudinal / Qualitative",
            ],
            [
              "Email survey",
              "30 users",
              "UX Researcher",
              "Exploratory/generative primary research method – Attitudinal, Quantitative",
            ],
          ],
        },
      },
      {
        type: "text-intro",
        heading: "03 · Target user",
        paragraphs: [
          "People between 20 and 60 years old who have Medifé as their main health coverage. Residents of CABA, Argentina.",
        ],
      },
      {
        type: "bullet-cards",
        heading: "04 · Data-collection tool",
        cards: [
          {
            label: "Methodology",
            body: "Semi-structured interview with 5 users, conducted online and recorded.",
          },
          {
            label: "Objectives",
            bullets: [
              "Discover users' motivations, needs, and frustrations",
              "Understand the main difficulties users face day to day",
            ],
          },
        ],
      },
      {
        type: "bullet-cards",
        heading: "05 · Conclusions",
        cards: [
          {
            label: "General perception & use",
            bullets: [
              "100% consider coverage to be good or fairly good.",
              "100% use the app mainly to check the provider directory and credentials.",
              "80% mention difficulties with more complex actions like authorizations or booking appointments from the app.",
              "60% consider the app intuitive or understandable overall, though with room for improvement.",
            ],
            attribution: "Florencia Micieli",
          },
          {
            label: "Managing medical appointments",
            bullets: [
              "100% manage appointments outside the app, whether by phone, Google, or directly at the medical center.",
              "100% mention the process is cumbersome, stressful, or unclear.",
              "80% wish they could book appointments directly from the app.",
              "60% mention the provider directory is outdated or incomplete, especially regarding available professionals.",
            ],
            attribution: "Florencia Micieli",
          },
          {
            label: "Improvements & expectations",
            bullets: [
              "80% want better appointment management within the app, with a visible calendar and availability.",
              "60% expect a more accurate update to the provider directory.",
              "40% want extra features like medical history, a support chat, alerts, or doctor ratings.",
              "20% ask for an easier way to switch between profiles (e.g. their children's).",
            ],
            attribution: "Florencia Micieli",
          },
        ],
      },
      {
        type: "reviews",
        heading: "06 · Feedback & user voice",
        reviews: [
          {
            title: "Total garbage",
            rating: 1,
            date: "Tue",
            author: "HiUlisesOk",
            body: "The app works really badly, it's unintuitive, and the entries in the provider directory are completely outdated. The phone numbers are old and nobody answers when you call. The plans shown at some care centers aren't up to date either, so you don't know if...",
          },
          {
            title: "Bad",
            rating: 1,
            date: "Mar 17",
            author: "Lulyta2",
            body: "The app doesn't let you view or pay bills, and it doesn't let you book appointments directly with doctors from the app either, which would be much easier and faster like in other prepaid plans. You also can't see the token or the digital ID card. The only thing that works so far is viewing the doctor...",
          },
          {
            title: "Vitamin authorization at the lab",
            rating: 1,
            date: "Mar 24",
            author: "ceci260169",
            body: "Impossible to reach a person! They never authorized the reimbursement for a study I get every year. Nobody contacted me to explain why. The system doesn't explain the reason for the rejection and asks for something ridiculous! The lab screen where the rejection shows up... like a patie...",
          },
          {
            title: "Terrible",
            rating: 2,
            date: "Mar 14",
            author: "FabianaLPM",
            body: "The app is super terrible, it freezes, when you want to book an appointment it never loads, and when the appointment time comes you can't hear or see anything! Truly awful.",
          },
          {
            title: "Thanks",
            rating: 5,
            date: "Thu",
            author: "Polileila",
            body: "It's handy and always works.",
          },
          {
            title: "Terrible",
            rating: 1,
            date: "Mar 14",
            author: "Medifé .",
            body: "Honestly, the word that best describes them is unreliable.",
          },
          {
            title: "Very handy",
            rating: 5,
            date: "Mar 25",
            author: "iPhone 13 & Galaxy Fit 2",
            body: "CAM DOCTOR tends to be slow.",
          },
          {
            title: "So-so",
            rating: 3,
            date: "Mar 13",
            author: "Lucia712",
            body: "There are some things that aren't very clear.",
          },
          {
            title: "Good",
            rating: 5,
            date: "Mar 21",
            author: "mandy_tf1808",
            body: "Works well.",
          },
          {
            title: "Very useful",
            rating: 5,
            date: "Mar 10",
            author: "JoseAriel78",
            body: "100% recommended, and handy.",
          },
          {
            title: "Doesn't work",
            rating: 1,
            date: "Mar 31",
            author: "Cristian171296",
            body: "It won't let me in, I can't use my credentials and I can't pay — terrible.",
          },
          {
            title: "Very bad",
            rating: 1,
            date: "Sun",
            author: "mventura_1",
            body: "It's slow. I can't see my ID card and I tried to video-call a doctor more than 3 times and was never seen — I ended up going to urgent care.",
          },
        ],
      },
      {
        type: "user-persona",
        heading: "07 · User persona",
        persona: {
          name: "Sofía Rodríguez",
          fields: ["26 years old", "Single", "Caballito, CABA", "Designer and student"],
          quote: "I like to keep an organized life so I can work and stay on top of my studies",
          bio: "Sofía is a designer, works at an office, and also studies. She's someone who values comfort and organization to make the most of her time.",
          keywordsLabel: "Keywords",
          keywords: "organized, tech-savvy, and demanding.",
          motivationsLabel: "Motivations",
          motivations: "Balancing work, health, and leisure",
          goalsLabel: "Goals",
          goals: "Spending time on her health simply and effectively.",
          frustrationsLabel: "Frustrations",
          frustrations: "Booking medical appointments takes too much time",
        },
        personalityLabel: "Personality",
        traits: [
          { left: "Introverted", right: "Extroverted", value: 8 },
          { left: "Analytical", right: "Creative", value: 9 },
          { left: "Busy", right: "Free time", value: 4 },
          { left: "Messy", right: "Organized", value: 7 },
          { left: "Independent", right: "Dependent", value: 2 },
          { left: "Passive", right: "Active", value: 8 },
          { left: "Cautious", right: "Risk-taking", value: 5 },
        ],
      },
      {
        type: "empathy-map",
        heading: "08 · Empathy map",
        saysLabel: "Says",
        says: [
          "The appointment management process is cumbersome",
          "The app's technical performance is bad (data errors, slow loading, etc.)",
          "Outdated provider directory",
        ],
        thinksLabel: "Thinks",
        thinks: [
          "Everything should be manageable from the app",
          "The app's overall performance should improve",
        ],
        doesLabel: "Does",
        does: ["Books appointments through other channels (phone call, checking the website, WhatsApp)"],
        feelsLabel: "Feels",
        feels: ["Stressed", "Frustrated"],
        painLabel: "Pain",
        pain: [
          "The appointment management process is cumbersome",
          "The app's technical performance is bad (data errors, slow loading, etc.)",
        ],
        gainLabel: "Gain",
        gain: [],
      },
      {
        type: "journey-map",
        heading: "09 · Journey map",
        steps: [
          { label: "Enter the app", sentiment: "positive" },
          { label: "Check provider directory", sentiment: "positive" },
          { label: "Search by name or location", sentiment: "neutral" },
          { label: "Provider results", sentiment: "positive" },
          { label: "Shows address and phone number", sentiment: "negative" },
        ],
        painPointsLabel: "Pain points",
        painPoints: [
          "To search for providers, it asks the user to select their plan",
          "Results only show a phone number, forcing the user to reach out outside the app to book the appointment",
        ],
        opportunitiesLabel: "Opportunities",
        opportunities: [
          "Pre-select the plan by default to save time",
          "Offer the ability to show each provider's available appointment slots",
          "Allow booking and canceling appointments from the app",
        ],
      },
      {
        type: "quote-cards",
        heading: "10 · Research findings",
        intro: "With all the information gathered, we organized it through a synthesis process using an affinity map. This helped surface a set of findings that summarize the research sample's behaviors:",
        cards: [
          {
            name: "Sofía",
            text: "Sofía **needs** to be able to manage her medical appointments from the same app **because** she can't find professionals available within a short timeframe.",
          },
          {
            name: "José",
            text: "José **needs** the provider directory data updated so he can reach professionals faster and more effectively.",
          },
          {
            name: "Lucía",
            text: "Lucía **needs** the app's overall performance to improve so she can use it more quickly.",
          },
          {
            name: "Sofía",
            text: "Sofía **believes** that online appointment management and simpler prescription requests could greatly improve the app.",
          },
        ],
      },
      {
        type: "hmw",
        heading: "11 · HMW — How might we...?",
        intro: "After a brainstorming session, we generated different HMWs to arrive at the solution best suited to users' needs:",
        questions: [
          "How might we make managing medical appointments easier so Sofía doesn't need to use multiple platforms?",
          "How might we help Sofía find available medical appointments in shorter timeframes?",
          "How might we connect Sofía with medical professionals who have immediate or flexible availability?",
          "How might we optimize the search experience so Sofía only sees options with nearby availability?",
          "How might we let Sofía manage cancellations or rescheduling efficiently so she can get earlier appointments?",
        ],
        primaryIndex: 0,
      },
      {
        type: "solution-compare",
        heading: "12 · Proposed solution",
        intro: "To improve the experience within the Medifé app, we propose adding a feature that lets users manage medical appointments without having to do it outside the app. This improvement also requires providers to keep the directory up to date, which solves another problem users raised.",
        currentLabel: "Current app",
        currentScreens: [
          { placeholder: "Medical specialties search form (plan, specialty, province, locality)" },
          { placeholder: "Search results list with provider phone numbers and addresses" },
          { placeholder: "Provider detail with map and included plans" },
        ],
        solutionLabel: "Solution",
        solutionScreens: [
          { placeholder: "Search results with a \"next available appointment\" line and a \"view schedule\" link per provider" },
          { placeholder: "Available appointment slots by date, filterable by virtual/in-person" },
          { placeholder: "Book-appointment confirmation button" },
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
