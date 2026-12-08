import { privacyText, termsText } from "./legal";
import type { Site } from "./types";

const replyDays = 7;

export const site: Site = {
  config: {
    domain: "lightinfusionventure.com",
    siteUrl: "https://lightinfusionventure.com",
    emails: {
      general: "anuj@lightinfusionventure.com",
      pitch: "pitch@lightinfusionventure.com",
      investor: "investor@lightinfusionventure.com",
    },
    responseDays: replyDays,
    entity: {
      legalName: null,
      cin: null,
      address: "3rd Floor, B-51, Block-B, New Krishna Park, Vikaspuri, New Delhi, Delhi 110018",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=28.6293077%2C77.0759722",
    },
    grievanceOfficer: {
      name: null,
      email: "anuj@lightinfusionventure.com",
    },
    social: {
      linkedin: null,
      x: null,
      instagram: null,
    },
    web3formsKeys: {
      pitch: "724af429-f259-4f2b-8e07-519148f97326",
      investor: "22fa9a7b-be34-4ee6-9e0e-7b0a27d773a2",
    },
  },

  brand: {
    name: "Light Infusion Ventures",
    shortName: "Light Infusion",
    tagline: "First cheques for first-time founders.",
  },

  nav: [
    { label: "Founders", href: "/founders" },
    { label: "Team", href: "/#team" },
  ],

  footer: {
    blurb:
      "We believe in the mission you're on, before anyone else does.",
    signoff: "Backing first flights",
    disclaimer:
      "Light Infusion Ventures is not a SEBI-registered investment adviser or Alternative Investment Fund, and doesn't pool or manage anyone else's money. Nothing on this site is an offer or investment advice. Startup investing is high-risk and illiquid, and you can lose all of your capital.",
    columns: [
      {
        title: "Founders",
        links: [
          { label: "Pitch us", href: "/founders#pitch" },
          { label: "How it works", href: "/founders#how-it-works" },
          { label: "Our terms", href: "/our-terms" },
          { label: "Founder FAQ", href: "/founders#faq" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Team", href: "/#team" },
          { label: "For investors", href: "/investors" },
          { label: "Contact", href: "mailto:anuj@lightinfusionventure.com" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy policy", href: "/legal/privacy" },
          { label: "Terms of use", href: "/legal/terms" },
          { label: "Disclaimer", href: "/legal/disclaimer" },
        ],
      },
    ],
  },

  home: {
    seo: {
      title: "Light Infusion Ventures | Venture capital & startup accelerator",
      description:
        "Venture capital and startup accelerator for first-time founders in India. A first cheque at pre-seed, and hands-on help from fintech, bank and NBFC operators.",
    },

    hero: {
      eyebrow: "VENTURE CAPITAL · STARTUP ACCELERATOR",
      headline: "We back the idea\neveryone else calls crazy.",
      sub: "We know you can build this. We'll put in the first cheque and guide you through the hard parts.",
      primaryCta: { label: "Pitch us", href: "/founders#pitch" },
      secondaryCta: { label: "How it works", href: "/founders#how-it-works" },
      boardingStrip: [
        { label: "FOR", value: "First-time founders" },
        { label: "PITCH", value: "pitch@lightinfusionventure.com" },
      ],
    },

    letter: {
      label: "A NOTE FROM ANUJ",
      title: "Why we back people nobody has backed yet",
      paragraphs: [
        "If you're building your first company, you already know how the room feels. Nobody knows your name and you've got no exit to point at, so most meetings turn into the other side quietly working out how risky you are.",
        "Most founders you've heard of got their first cheque before they'd proved much. At the start we care about two things: do you understand your customer, and will you still be at it in year three? Telling us the truth when things go wrong counts for more than either.",
        "So the process is short. A partner reads your deck and gives you a clear answer. If it's yes, we put in the cheque and start working with you.",
        "We're new, and we'll say so. What we do have is time spent inside lenders, banks, NBFCs, tech teams and real estate businesses, which is where a lot of the hard parts of building a company sit: bank partnerships, RBI paperwork, the first hundred customers. We don't take board seats at pre-seed.",
      ],
      signoff: "See you at the top,",
      signature: "Anuj",
    },

    film: {
      label: "FILM · 0:37",
      title: "The short version",
      caption: "A short film on who we back and how it works. Best with sound on.",
    },

    collage: {
      label: "WHAT WE DO",
      tiles: [
        { kind: "photo", src: "/collage/market.jpg", alt: "A busy market lane in Chandni Chowk, Delhi", fallback: "path", tall: true },
        { kind: "text", tone: "navy", label: "GUIDANCE", text: "People who've built inside fintech, banks and NBFCs, on your side." },
        { kind: "text", tone: "gold", text: "We believe in outliers." },
        { kind: "photo", src: "/collage/street.jpg", alt: "A street with a clock tower in Vadodara", fallback: "path" },
        { kind: "text", tone: "sand", label: "MONEY", text: "The first cheque at pre-seed, with room to follow on at seed." },
        { kind: "photo", src: "/collage/desk.jpg", alt: "A work desk with a tablet, keyboard and notebook", fallback: "outlier", tall: true },
        { kind: "text", tone: "ink", text: "Pre-revenue is fair game." },
        { kind: "photo", src: "/collage/payment.jpg", alt: "A hand holding a phone showing a payment QR code", fallback: "outlier" },
        { kind: "photo", src: null, alt: "", fallback: "eagle" },
        { kind: "text", tone: "navy", label: "SEED-READY", text: "Your deck and model, line by line, before you raise again." },
      ],
    },
    pillars: {
      label: "WHAT WE DO",
      title: "Money and guidance, from day one",
      items: [
        { label: "GUIDANCE", line: "People who've built inside fintech, banks, NBFCs, tech and real estate, on your side." },
        { label: "MONEY", line: "The first cheque at pre-seed, with room to follow on at seed." },
        { label: "SEED-READY", line: "Your deck and model, line by line, before you raise again." },
      ],
    },
    teamSection: {
      label: "THE TEAM",
      title: "Who you'll work with",
      lead: "Nobody feels ready for their first company.\nStart anyway.",
    },
    firstTimers: {
      label: "FIRST-TIMERS",
      title: "What first-time founders run into, and what we do about it",
      intro: "We back people building their first company. Here's what that looks like in practice.",
      rows: [
        {
          problem: "You don't have a warm intro.",
          answer: "You don't need one. The pitch form and pitch@lightinfusionventure.com both go straight to a partner.",
          link: { label: "Pitch us", href: "/founders#pitch" },
        },
        {
          problem: "You've never read a term sheet.",
          answer: "We explain how we usually invest, with a glossary of the words you'll hear.",
          link: { label: "Our terms", href: "/our-terms" },
        },
        {
          problem: "It's still at paper stage, with no revenue.",
          answer: "Pre-revenue is fair game. Tell us who the customer is and what you've learned from them so far.",
        },
        {
          problem: "You get a polite maybe, then silence.",
          answer: "We aim to give you a clear yes or no, and a reason if it's a no, so you can take it into the next pitch.",
        },
        {
          problem: "You don't know who actually decides at a bank or an NBFC.",
          answer: "We've worked inside lenders and banks. Where we can, we'll introduce you to the people who decide.",
        },
        {
          problem: "You've never raised a seed round.",
          answer: "Before you do, we'll go through your deck and operating model line by line, and tell you where seed investors will push.",
        },
      ],
    },

    offer: {
      label: "WHAT WE BRING",
      title: "What comes with the cheque",
      intro: "",
      items: [
        {
          label: "GUIDANCE",
          title: "People who've done the work, on your side",
          body: "We've worked inside the businesses you're building around. Use us as a sounding board on customers, pricing, compliance and hiring, especially when a bank partner's questions get hard. Where we can, we'll introduce you to the people who actually decide at banks and NBFCs.",
        },
        {
          label: "MONEY",
          title: "The first cheque, when it's hardest to find",
          body: "Capital at pre-seed, so you can build before anyone else is ready to back you. If it's working, we can follow on at seed, and we'll tell you early what we'd want to see.",
        },
        {
          label: "SEED-READY",
          title: "Getting you ready for the seed round",
          body: "When it's time to raise again, we'll go through your deck and operating model line by line and tell you where seed investors will push.",
        },
      ],
    },

    sectors: {
      label: "WHERE WE CAN HELP MOST",
      title: "Where we know the work from the inside",
      intro:
        "We back founders where we can add more than money. If you're building elsewhere, read the last item.",
      items: [
        {
          label: "FINTECH",
          title: "Fintech and lending",
          body: "Digital lending, credit products and the plumbing behind them.",
          specifics: [
            "Underwriting on bureau and bank-statement data",
            "Co-lending with banks, DLG and FLDG structures",
            "Payment aggregator licensing",
          ],
        },
        {
          label: "BANKING",
          title: "Banking and NBFC infrastructure",
          body: "Software and services that lenders and banks use every day.",
          specifics: [
            "RBI NBFC registration",
            "Bank partnerships and how banks evaluate partners",
            "Collections and reconciliation workflows",
          ],
        },
        {
          label: "TECH",
          title: "Tech and SaaS",
          body: "Products sold to businesses, at home and abroad.",
          specifics: [
            "Building and shipping a first product",
            "Early pricing and sales to small businesses",
            "Hiring your first engineers",
          ],
        },
        {
          label: "PROPTECH",
          title: "Real estate and proptech",
          body: "From rentals to developer tools, where paperwork is half the product.",
          specifics: [
            "RERA basics for founders",
            "Lease-backed real estate structures",
            "Working with developers and brokers",
          ],
        },
        {
          label: "OUTLIERS",
          title: "Building something that sounds a bit crazy?",
          body: "Good. We believe in outliers more than in any sector list. If it's your first company and it doesn't fit the four areas above, pitch us anyway, and we'll tell you honestly whether we can help.",
        },
      ],
    },

    process: {
      label: "THE ROUTE",
      title: "From pitch to first cheque",
      intro: "We'll always tell you which stage you're at and what happens next.",
      stages: [
        {
          code: "PTCH",
          name: "Pitch",
          timing: null,
          body: "Send a deck or a link through the form. A few lines is enough to start.",
        },
        {
          code: "CHAT",
          name: "First chat",
          timing: null,
          body: "We talk to you and your co-founders about the customer and what you've learned so far. A rough deck is fine.",
        },
        {
          code: "DIVE",
          name: "Deep dive",
          timing: null,
          body: "We go through the product, the numbers and the hard questions together. Expect us to push back, and push back on us too.",
        },
        {
          code: "TERM",
          name: "Terms",
          timing: null,
          body: "Simple documents, and we take you through each one.",
        },
        {
          code: "CHEQ",
          name: "Cheque",
          timing: null,
          body: "The cheque lands and we start working. You tell us where you want help, and where you don't.",
        },
        {
          code: "SEED",
          name: "Seed",
          timing: null,
          body: "When the company shows traction, we may follow on in your seed round.",
        },
      ],
    },

    commitments: {
      label: "WHAT WE PROMISE",
      title: "How we'll treat you",
      intro: "These are the ground rules we're setting for ourselves.",
      items: [
        {
          title: "You get a clear yes or no",
          body: "No endless maybe. If it's a no, we say so and explain why.",
        },
        {
          title: "A partner reads your pitch",
          body: "It doesn't go to a screening intern or a form filter.",
        },
        {
          title: "Standard, simple documents",
          body: "No clause that needs a week to decode. We'll walk you through each one.",
        },
        {
          title: "No board seat at pre-seed",
          body: "It's your company. We'll give advice when you ask and sometimes when you don't, but you run it.",
        },
        {
          title: "If we pass, we tell you why",
          body: "A short, honest reason you can use on the next pitch.",
        },
      ],
    },

    teamTeaser: {
      label: "THE PEOPLE",
      title: "Who you'll be dealing with",
      body: "We've worked in fintech, banks, NBFCs, tech and real estate. Meet the people who'll read your deck.",
      cta: { label: "Meet the team", href: "/team" },
    },

    faq: {
      label: "QUESTIONS",
      title: "What founders ask us first",
      items: [
        {
          q: "Who can pitch?",
          a: "Any first-time founder with a company or a clear plan for one. You don't need revenue. You do need to be able to explain who your customer is and why they'll pay.",
        },
        {
          q: "What help do I get after the cheque?",
          a: "Hands-on help where we know the work: first customers, RBI and NBFC questions, bank partnerships, hiring and getting ready for your seed round. You decide how much of it you want.",
        },
        {
          q: "How much do you invest?",
          a: "It depends on the company and the round. Ask in your pitch and we'll talk about what you actually need.",
        },
        {
          q: "Will you take a board seat?",
          a: "Not at pre-seed. You'll hear from us on calls, not in board meetings.",
        },
        {
          q: "What if I'm outside your four areas?",
          a: "Pitch anyway if it's your first company. We'll be honest about whether we can help.",
        },
      ],
    },

    closing: {
      founders: {
        title: "Building something that sounds a bit crazy?",
        body: "Good. We believe in outliers. Send us your deck, and a partner will read it.",
        cta: { label: "Pitch us", href: "/founders#pitch" },
      },
      investors: {
        title: "Want to back first-time founders yourself?",
        body: "Tell us you're interested. If a founder agrees, we may introduce you. You decide on your own and invest directly in the company.",
        cta: { label: "Express interest", href: "/investors#interest" },
      },
    },
  },

  founders: {
    seo: {
      title: "Pre-seed funding for first-time founders | Light Infusion",
      description:
        `Building your first company? Pitch Light Infusion Ventures with a deck or one line. A partner reads every pitch, and we aim to reply within ${replyDays} days.`,
    },
    hero: {
      eyebrow: "FOR FIRST-TIME FOUNDERS",
      headline: "Pitch your first company here.",
      sub: "You don't need a warm intro, a track record or revenue. Tell us what you're building and who it's for.",
      termsLink: { label: "See how we invest", href: "/our-terms" },
    },

    getTiles: [
      { kind: "photo", src: "/collage/desk.jpg", alt: "A work desk with a tablet, keyboard and notebook", fallback: "outlier", tall: true },
      { kind: "text", tone: "navy", label: "GUIDANCE", text: "Operators from fintech, banks, NBFCs, tech and real estate, on the hard calls." },
      { kind: "text", tone: "gold", label: "INTRODUCTIONS", text: "Introductions to people we know at banks and NBFCs, when it makes sense." },
      { kind: "text", tone: "sand", label: "MONEY", text: "Pre-seed money, so you can build before anyone else is looking." },
      { kind: "text", tone: "ink", label: "SEED-READY", text: "Your deck and numbers, ready before you raise again. We may follow on at seed." },
    ],

    howItWorks: {
      label: "HOW IT WORKS",
      title: "Four stops",
      stages: [
        { code: "PTCH", name: "Pitch", timing: null, body: "Send a deck, or one line on what you're building." },
        { code: "CHAT", name: "First chat", timing: null, body: "A partner talks to you about your customer." },
        { code: "DIVE", name: "Deep dive", timing: null, body: "We go through your product, market and numbers together." },
        { code: "CHEQ", name: "Cheque", timing: null, body: "If we both want to go ahead, we discuss terms. Nothing binds until signed." },
      ],
    },

    whoWeBack: {
      label: "WHO WE BACK",
      title: "People early enough that nobody else is looking yet",
      items: [
        {
          label: "FIRST-TIME",
          title: "This is your first company",
          body: "You haven't raised before, and you may not know anyone who has.",
        },
        {
          label: "CUSTOMER",
          title: "You know who you're building for",
          body: "You've spoken to real customers, or you're one of them. You can explain the problem without a slide.",
        },
        {
          label: "STAGE",
          title: "You're at idea, prototype or early launch",
          body: "Pre-revenue is fair game. Revenue helps, but we won't ask for it.",
        },
      ],
    },

    notFor: {
      label: "WHEN WE'RE NOT A FIT",
      title: "Better to say it now",
      items: [
        "You've already built and exited a company, or raised institutional money before.",
        "You're looking for a ₹10 crore round at your first meeting.",
        "You need a lead investor to anchor a large round. We write early, smaller cheques.",
        "You want a silent investor. We aren't one.",
      ],
    },

    whatYouGet: {
      label: "WHAT YOU GET",
      title: "Beyond the cheque",
      items: [
        {
          label: "READ",
          title: "A partner reads your pitch, then a first chat",
          body: "Not a screening queue. You'll know who looked at your deck.",
        },
        {
          label: "ANSWER",
          title: "A clear yes or no, with reasons",
          body: "If we pass, you leave with something you can use.",
        },
        {
          label: "HELP",
          title: "Specific help where we know the work",
          body: "We can help with the things we know, such as NBFC registration, bank partnerships, co-lending structures, RERA and shipping a first product.",
          specifics: [
            "RBI NBFC registration",
            "Bank partnerships and co-lending",
            "Payment aggregator licensing",
            "RERA and lease-backed real estate",
          ],
        },
        {
          label: "SEED",
          title: "We may follow on at seed",
          body: "When you show traction, we follow on in the seed round.",
        },
      ],
    },

    form: {
      title: "Pitch us",
      intro: "Tell us who you are and what you're building. A line or two is enough.",
      fields: [
        { name: "name", label: "Your name", type: "text", required: true, wide: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "phone", label: "Phone number", type: "tel", required: false },
        {
          name: "building",
          label: "What are you building?",
          type: "textarea",
          required: true,
          help: "A line or two is enough. Paste a deck link if you have one.",
        },
      ],
      consent:
        "I'm 18 or older, and I agree that Light Infusion Ventures may use the details above to evaluate my pitch and contact me about it.",
      submit: "Send my pitch",
      success: {
        title: "Pitch received.",
        body: `A partner will read it. We aim to reply within ${replyDays} days, to the email you gave us.`,
      },
      error: "Something went wrong and your pitch didn't go through. Please try again, or email us directly.",
      fallback: "Prefer email? Write to",
    },

    faq: {
      label: "FOUNDER FAQ",
      title: "Before you send",
      items: [
        {
          q: "I've never pitched before. Is that a problem?",
          a: "No. That's who we're here for. Send what you have, even if it's rough, and we'll ask for what we need.",
        },
        {
          q: "Is it too early to pitch?",
          a: "Probably not. We invest from the idea stage, and you don't need revenue. A short note, a demo link or what customers have told you so far is enough to start.",
        },
        {
          q: "Do I need a warm introduction?",
          a: "No. Use the form or write to pitch@lightinfusionventure.com. Most first-time founders don't have an intro, and we know that.",
        },
        {
          q: "Which sectors do you back?",
          a: "Mostly where we've worked: fintech and lending, banking and NBFC infrastructure, tech and SaaS, and real estate. We care more about outliers than sector lists, so if yours doesn't fit, pitch anyway and we'll tell you honestly whether we can help.",
        },
        {
          q: "What happens after I pitch?",
          a: `A partner reads it, and we aim to reply within ${replyDays} days, even if it's a no. If it's a fit, we have a first chat about your customer, then a deep dive into your product, market and numbers. If we both want to go ahead, we discuss terms. If we pass, we aim to tell you why, so you leave with something you can use.`,
        },
        {
          q: "What help do I get after the cheque?",
          a: "Hands-on help where we know the work: first customers, RBI and NBFC questions, bank partnerships, hiring and getting ready for your seed round, where we may put in more. Think of it as an accelerator without the cohort or the demo day: you work directly with the partners, and you decide how much help you want.",
        },
      ],
    },
  },

  investors: {
    seo: {
      title: "For investors | Light Infusion Ventures",
      description:
        "How investors can join us deal by deal: introductions only with the founder's consent, your own diligence, direct investment. Startup investing is high-risk.",
    },
    hero: {
      eyebrow: "FOR INVESTORS",
      headline: "Back founders early, next to people who read the deck.",
      sub: "Individuals, family offices, companies and angel groups can back founders with us. If a founder agrees, we may introduce you. You decide deal by deal and invest directly in the company. We don't arrange, manage or advise on any investment.",
    },

    howItWorks: {
      label: "HOW IT WORKS",
      title: "Deal by deal, and your call every time",
      items: [
        { label: "JOIN", title: "Tell us who you are", body: "Individual, family office, company or group. A short form, and which sectors you know." },
        { label: "MEET", title: "Meet founders, with their consent", body: "Introductions happen only if the founder agrees. We don't arrange, manage or advise on any investment." },
        { label: "INVEST", title: "Decide and invest", body: "You do your own diligence. If you go ahead, you invest directly, with your own paperwork." },
      ],
    },

    whoFor: {
      label: "WHO THIS IS FOR",
      title: "You'll probably get on with us if",
      items: [
        "You can afford to lose the entire amount you put into any startup.",
        "You like thinking about companies at the earliest stage, when there is little to measure.",
        "You've run a business, a team or a function, and you'd rather back people than spreadsheets.",
        "You're patient. Startups can take many years to show an outcome, and some never do.",
        "You want to do your own homework on every deal.",
      ],
    },

    risk: {
      label: "READ THIS",
      title: "The risks",
      paragraphs: [
        "Startup investing is high-risk and illiquid, and you can lose everything you put in. Nothing here is an offer, a solicitation or advice, so please take your own professional advice. Light Infusion Ventures is not a SEBI-registered investment adviser or AIF, and we don't recommend any investment.",
      ],
    },

    form: {
      title: "Express interest",
      intro: "This isn't a commitment to invest in anything. It only tells us who to get in touch with.",
      fields: [
        { name: "name", label: "Your name", type: "text", required: true, wide: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "phone", label: "Phone number", type: "tel", required: false },
        {
          name: "about",
          label: "A line about you",
          type: "textarea",
          required: false,
          help: "Individual, family office, company or angel group. Add your LinkedIn if you like.",
        },
      ],
      consent:
        "I'm 18 or older, and I agree that Light Infusion Ventures may use the details above to contact me about early-stage investing.",
      submit: "Send my details",
      success: {
        title: "Thank you. Your details are with us.",
        body: "We'll write to you by email. Want to add something? Write to investor@lightinfusionventure.com.",
      },
      error: "Something went wrong and your details didn't go through. Please try again, or email us directly.",
      fallback: "Prefer email? Write to",
    },
  },

  ourTerms: {
    seo: {
      title: "Pre-seed terms explained for founders | Light Infusion",
      description:
        "How Light Infusion Ventures invests at pre-seed, plus simple meanings of pre-money valuation, dilution, CCPS and other words in a term sheet.",
    },
    hero: {
      eyebrow: "FOR FOUNDERS",
      headline: "Our terms.",
      sub: "What happens after you pitch and the words you'll hear along the way, so you walk into the first chat prepared.",
    },
    glance: {
      label: "AT A GLANCE",
      title: "How we usually invest",
      rows: [
        { term: "Who invests", value: "Our partners, each deciding deal by deal. No pooled money." },
        { term: "Stage", value: "Pre-seed. We may follow on at seed if the company shows traction; that isn't a commitment." },
        { term: "First cheque", value: "The amount depends on what you've shown so far: customer conversations, a demo or first users. You don't need revenue." },
        { term: "Instrument", value: null },
        { term: "Board seat", value: "We don't usually ask for one at pre-seed." },
        { term: "Reply", value: `We aim to reply to every pitch within ${replyDays} days, even if it's a no.` },
        { term: "Fee to pitch", value: null },
      ],
    },
    never: {
      label: "OUR LIMITS",
      title: "Things we won't ask for, or do",
      items: [
        { text: "Ask for your Aadhaar, PAN or bank details on the pitch form.", confirmed: true },
        { text: "Usually, ask for a board seat at pre-seed.", confirmed: true },
        { text: "Share your deck with anyone without asking you first.", confirmed: true },
        { text: "Charge you a fee to read your pitch.", confirmed: false },
        { text: "Ask for exclusivity before we've given you a clear yes.", confirmed: false },
      ],
    },
    glossary: {
      label: "WORDS YOU'LL HEAR",
      title: "A first-timer's glossary",
      intro: "These come up in almost every pre-seed round. Short definitions, with the catch where there is one.",
      items: [
        { term: "Pre-money valuation", meaning: "What your company is worth, by agreement, just before new money comes in. It's negotiated, not calculated." },
        { term: "Post-money valuation", meaning: "Pre-money plus the money raised. An investor's stake is their cheque divided by the post-money, so ₹50 lakh into a ₹5 crore post-money is 10%." },
        { term: "Dilution", meaning: "Your percentage shrinks each time new shares are issued. That's normal. What matters is whether the company grows faster than your share shrinks." },
        { term: "CCPS", meaning: "Compulsorily convertible preference shares, a common instrument in Indian startup rounds. They convert into ordinary equity on agreed terms, usually at a later round or an exit." },
        { term: "Liquidation preference", meaning: "Who gets paid first if the company is sold or shut down, and how much. A common structure is 1x non-participating: the investor takes the larger of their money back or their as-converted share, not both." },
        { term: "SHA", meaning: "Shareholders' agreement. The rules everyone lives by after the round: rights, approvals, transfers and reporting." },
      ],
    },
    documents: {
      label: "DOCUMENTS",
      title: "Sample documents",
      body: "Illustrative samples, not an offer. Read them early and send them to your lawyer.",
      termSheetUrl: null,
      shaUrl: null,
    },
    disclaimer:
      "Nothing on this page is an offer or advice, and Light Infusion Ventures runs no pooled fund and isn't SEBI-registered. Get your own lawyer to read anything before you sign it.",
    cta: { label: "Pitch us", href: "/founders#pitch" },
  },

  partnersBacked: {
    label: "OUR PARTNERS HAVE BACKED",
    note: "Personal investments by our partners.",
    companies: [
      { name: "Bharat Fincare", url: "https://bharatfincare.com", logo: { src: "/logos/bharat-fincare.png", width: 687, height: 160, scale: 1.2 } },
      { name: "NextBigBox", url: "https://www.nextbigbox.in", logo: { src: "/logos/nextbigbox.png", width: 360, height: 160 } },
      { name: "BlackSuit", url: "https://www.blacksuit.io", logo: { src: "/logos/blacksuit.png", width: 816, height: 160, scale: 1.2 } },
      { name: "Cashpey", url: "https://www.cashpey.com", logo: { src: "/logos/cashpey.png", width: 257, height: 160 } },
      {
        name: "Dehaat Tech India Private Limited",
        url: "https://dtipl.in/",
        logo: { src: "/logos/dtipl.png", width: 346, height: 160 },
        sectors: ["Agritech", "Real estate"],
      },
      { name: "Join to Lead", url: "https://www.jointolead.com/", logo: { src: "/logos/jointolead.png", width: 152, height: 160 } },
    ],
  },

  team: {
    seo: {
      title: "Team | Light Infusion Ventures",
      description:
        "The people behind Light Infusion Ventures: operators from fintech, banks, NBFCs, tech and real estate who back first-time founders at pre-seed.",
    },
    hero: {
      eyebrow: "THE PEOPLE",
      headline: "The people who'll read your deck.",
      sub: "We've worked in fintech, banks, NBFCs, tech and real estate, and we read every pitch with that in mind.",
    },
    members: [
      {
        name: "Deepesh Kashyap",
        initials: "DK",
        photo: "/team/deepesh.jpg",
        linkedin: "https://www.linkedin.com/in/deepesh-kashyap-60a90442/",
        email: null,
        role: "Founder",
        bio: "TODO(anuj): one line, in his words",
        background: [],
        quote: "Lending taught me to trust the person first, then check the numbers.",
      },
      {
        name: "Avisekh Sharma",
        initials: "AS",
        photo: "/team/avisekh.jpg",
        linkedin: "https://www.linkedin.com/in/avisekh-sharma/",
        email: null,
        role: "Founder",
        bio: "TODO(anuj): one line, in his words",
        background: [],
        quote: "Every company I admire was once somebody's first attempt. We back the attempt.",
      },
      {
        name: "Anuj",
        initials: "A",
        photo: "/team/anuj.jpg",
        linkedin: null,
        email: "anuj@lightinfusionventure.com",
        role: "Managing Partner",
        bio: "TODO(anuj): one line, in his words",
        background: [],
        quote: "You'll hear no a hundred times. You only need one yes to start.",
      },
    ],
    hiringNote: null,
  },

  legal: {
    privacy: {
      seo: {
        title: "Privacy policy | Light Infusion Ventures",
        description:
          "How Light Infusion Ventures collects, uses and protects your personal data under the Digital Personal Data Protection Act, 2023.",
      },
      title: "Privacy policy",
      updated: "8 December 2026",
      ...privacyText,
    },

    terms: {
      seo: {
        title: "Terms of use | Light Infusion Ventures",
        description: "The terms for using the Light Infusion Ventures website and sending us your startup pitch.",
      },
      title: "Terms of use",
      updated: "7 December 2026",
      ...termsText,
    },

    disclaimer: {
      seo: {
        title: "Disclaimer | Light Infusion Ventures",
        description:
          "Light Infusion Ventures is not a SEBI-registered investment adviser. Nothing on this site is an offer or investment advice. Startup investing is high-risk.",
      },
      title: "Disclaimer",
      updated: "7 December 2026",
      sections: [
        {
          heading: "Not an offer",
          body: [
            "Nothing on this website is an offer to buy or sell, or a solicitation of an offer to buy or sell, any security or investment product. We aren't collecting money from anyone through this site.",
          ],
        },
        {
          heading: "Not investment advice",
          body: [
            "Nothing here is investment, legal, tax or financial advice. Light Infusion Ventures is not a SEBI-registered investment adviser, not an Alternative Investment Fund and not a venture capital fund. We don't manage anyone else's money.",
          ],
        },
        {
          heading: "No pooled fund",
          body: [
            "Light Infusion Ventures does not pool or manage anyone else's money, and its partners do not hold or receive money on behalf of any investor. Each investment decision is made on its own. Where we introduce other people to a deal, each person decides for themselves and invests directly in the company.",
          ],
        },
        {
          heading: "Startups are high-risk",
          body: [
            "Investing in startups is high-risk and illiquid. Most early-stage companies fail. You can lose all of the money you invest. Past events at any company don't predict what will happen at another one.",
            "Only invest what you can afford to lose entirely, and take your own professional advice first.",
          ],
        },
        {
          heading: "Accuracy",
          body: [
            "We try to keep this site accurate, but it may contain mistakes or be out of date. Please don't rely on it for any decision.",
          ],
        },
      ],
    },
  },
};
