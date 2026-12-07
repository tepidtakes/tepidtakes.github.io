/* ==========================================================================
   EVERYTHING ON THE SITE COMES FROM THIS FILE.
   Edit the text below, save, push to GitHub. That's it.

   • Anything wrapped in [[double brackets]] shows up highlighted on the site
     as a placeholder. Replace it with the real thing (and drop the brackets).
   • Leave a link as "" and its button is hidden on the live site
     (while showSampleNotice is true it shows greyed-out so you can see it).
   • Order matters: newest first.
   • Files (résumé, models, decks, write-ups) go in /assets/files/.
   ========================================================================== */

window.SITE = {
  name: "Jackson Franklin",

  // Set to false once nothing is highlighted anymore. Hides the draft banner
  // and any buttons whose links are still empty.
  showSampleNotice: false,

  // Shown as plain text (not a clickable link).
  email: "jacksonf2008@gmail.com",

  links: {
    resume: "assets/files/Jackson-Franklin-Resume.pdf?v=2026-12-07",  // bump the date when you replace the PDF
    linkedin: ""    // e.g. "https://www.linkedin.com/in/your-handle"
  },

  /* ---------------- ABOUT (home page) ---------------- */
  about: {
    intro: [
      "I’m an economics student at Penn State. I spend most of my time pulling companies apart (public, private, and everything in between) to figure out what they’re actually worth, and writing code when a spreadsheet stops being enough.",
      "Right now I’m CFO of a stealth AI startup, an Associate Fund Manager at the Nittany Lion Fund, and the Software & AI lead at Happy Valley Venture Research. Before that I underwrote multifamily deals at Peoples Capital Group and built LBO models for a search fund in Melbourne."
    ],
    sidebar: [
      { label: "Studying", lines: ["B.S. Economics, College of the Liberal Arts", "Penn State, class of 2030", "GPA 3.80/4.00"] },
      { label: "Currently", lines: ["Chief Financial Officer, Stealth Startup", "Associate Fund Manager, Nittany Lion Fund", "Sector Lead, Software & AI, Happy Valley Venture Research", "Building the Global Intelligence Terminal"] },
      { label: "Otherwise", lines: ["Backpacking Switzerland, college basketball, food tourism, glade skiing, John Summit, playoff baseball, urbanism"] }
    ]
  },

  /* ---------------- EXPERIENCE ----------------
     group: "work" or "clubs"
     id: short, lowercase, no spaces. Pitches/projects point here with `from`.
     Use `roles` when you held more than one position at the same place. */
  experience: [
    {
      id: "stealth",
      group: "work",
      org: "Stealth Startup",
      url: "",
      role: "Chief Financial Officer",
      dates: "Dec 2026 – Present",
      location: "Somewhere far away…",
      bullets: [
        "Helping build and fund a startup that will forever change the buildout, use, and development of artificial intelligence"
      ]
    },
    {
      id: "nlf",
      group: "clubs",
      org: "Nittany Lion Fund",
      url: "",
      role: "Associate Fund Manager",
      dates: "Nov 2026 – Present",
      location: "University Park, PA",
      bullets: [
        "Fund manager of a student-managed long/short equity fund overseeing ~$22.14MM in private capital, aiming to outperform the S&P 500",
        "Associate in the ~$6.61MM Information Technology sector"
      ]
    },
    {
      id: "hvvr",
      group: "clubs",
      org: "Happy Valley Venture Research",
      url: "",
      role: "Sector Lead, Software & AI",
      dates: "Sep 2026 – Present",
      location: "University Park, PA",
      bullets: [
        "Lead 2 venture analysts covering Software & AI, directing deal scouting in agentic SaaS, AI-driven elder care, specialized robotics, digital trust infrastructure, and prediction-market-enabled insurance for monthly pitches",
        "Built and presented a venture pitch on Game Point Capital: a modeled ~$9B market, competition and valuation comps, and a proposed $5.00MM in funding for principal underwriting capacity and business development"
      ]
    },
    {
      id: "pcg",
      group: "work",
      org: "Peoples Capital Group",
      url: "",
      dates: "Jun 2025 – Oct 2026",
      location: "Somerville, NJ",
      roles: [
        {
          role: "Part-Time Junior Analyst",
          dates: "Sep 2025 – Oct 2026",
          bullets: [
            "Built NOI models to monitor operating results and valuations across a ~$55.00MM multifamily real estate portfolio",
            "Supported underwriting of >$10.00MM Class A multifamily acquisitions in the New York metro area, building market comps, stabilized income, capital spending, and projected returns into acquisition analysis for principals"
          ]
        },
        {
          role: "REPE Intern",
          dates: "Jun 2025 – Aug 2025",
          bullets: [
            "Created a 52-page prospective-investor pitch for 2 high-net-worth individuals on a ~60-unit multifamily acquisition",
            "Analyzed underwriting and performed fundamental analysis on a ~60-unit multifamily property valued at ~$15.00MM"
          ]
        }
      ]
    },
    {
      id: "ewch",
      group: "work",
      org: "East West Co. Holdings",
      url: "",
      role: "Search Fund Intern",
      dates: "Apr 2026 – Aug 2026",
      location: "Melbourne, Australia",
      bullets: [
        "Solely built LBO and debt-service models for small-cap acquisition targets generating $1.00MM–$3.50MM EBITDA, stress-testing financing structures, debt service coverage, equity returns, and downside sensitivities",
        "Built active deal pipelines through cold outreach to 75+ business brokers and investment banks",
        "Fund placed 2 LOIs on B2C registered training organizations. No offers were accepted and the fund remains open"
      ]
    },
    {
      id: "software",
      group: "clubs",
      org: "Independent Software Projects",
      url: "",
      role: "Founder & Developer",
      dates: "Apr 2026 – Present",
      location: "University Park, PA",
      bullets: [
        "Build free tools for finance students and professionals. Everything I’ve shipped is on the Projects page"
      ]
    },
    {
      id: "broadcast",
      group: "clubs",
      org: "Sports Broadcasting Club",
      url: "",
      role: "Founder & Lead Broadcaster",
      dates: "Nov 2024 – Feb 2026",
      location: "Bridgewater, NJ",
      bullets: [
        "Broadcast school athletics and events to audiences of 500+ concurrent viewers, running commentary, broadcast operations, video equipment, and production logistics while leading a team of 5+ students",
        "Started the school’s first live sports broadcasting program, featured in the school newspaper for innovation"
      ],
      press: {
        title: "Coming to you live from the Vaughn Stapleton Gymnasium",
        source: "Bridgewater-Raritan High School News",
        date: "Mar 6, 2025",
        url: "https://hs.brrsd.org/o/brhs/article/2063520",
        image: "assets/media/brhs-live-stream.jpg",
        alt: "Jackson and two classmates at the broadcast table in the gym, laptop and audio gear in front of them",
        quote: "I thought, let us try to make this happen, and I came up with the idea to live stream ourselves.",
        clip: "https://drive.google.com/file/d/1AgJwsYVeIirIMo8gDhjV8Iggekp73dHc/view?usp=drive_link"
      }
    }
  ],

  /* ---------------- HONORS ----------------
     Newest first. Optional: pitch (a pitch id) adds a link to that pitch;
     url adds an external link. */
  honors: [
    { name: "PSIA Fall 2026 Stock Pitch Competition, Finalist", date: "Oct 2026", pitch: "uber" },
    { name: "FINRA Securities Industry Essentials (SIE) Exam", date: "Aug 2026" },
    { name: "NJ DECA State Career Development Conference, Top 7 of 150 in Integrated Marketing Campaign – Service", date: "Mar 2026" },
    { name: "Featured in Bridgewater-Raritan High School news for starting the school’s live sports broadcasts", date: "Mar 2025",
      url: "https://hs.brrsd.org/o/brhs/article/2063520", urlLabel: "Read the article" }
  ],

  /* ---------------- PITCHES ----------------
     type: "Stock" or "Venture"
     call: e.g. "Buy", "Sell", "Invest", "Pass", "Acquire" (Sell/Short/Pass show red)
     files: path to each file, or "" until you have it. Any you fill in get a button.
     facts: shown in the right-hand column. Add/remove rows freely.
     sections: the body. Each one has h (heading) and either p (paragraph) or list. */
  pitches: [
    {
      id: "leasemate",
      type: "Venture",
      call: "Acquire",
      name: "LeaseMate",
      ticker: "",
      date: "Dec 2026",
      oneLiner: "Buy two lease-software companies, merge them, and build a property manager that does the work instead of selling tools for it.",
      from: ["hvvr"],
      files: {
        model: "assets/files/leasemate-valuation-model.xlsx",
        deck: "assets/files/leasemate-deck.pdf",
        writeup: "assets/files/leasemate-investment-brief.pdf"
      },
      facts: [
        ["Deal", "Acquire LeasePilot ($12MM) and BrikMate ($6MM), then merge"],
        ["Cash invested", "$14MM"],
        ["Ownership", "51% fully diluted"],
        ["Market", "~$51B property management fees"],
        ["Illustrative gross IRR", "~80–110%"]
      ],
      sections: [
        { h: "The deal", p: "LeaseMate Holdings acquires 100% of LeasePilot for $12MM and BrikMate for $6MM, each paid half in cash and half in LeaseMate equity. Investors put in $14MM: $9MM of seller cash plus $5MM for product integration, talent retention, and development. We keep 51%, sellers roll 39.1%, and a 9.9% option pool comes out of our share." },
        { h: "Why", list: [
          "Attractive acquisition economics. LeasePilot hasn’t raised since its 2020 seed and generative AI is eating its drafting edge, so $12MM is about 0.6× what its investors put in. BrikMate has a real product, customers, and venture backing, but a small capital base in a crowded market.",
          "Operational synergies. Both sell to commercial real estate owners and operators, so one sales team, one G&A base, and one engineering roadmap replace two.",
          "Vertical integration. LeasePilot drafts the lease; BrikMate abstracts, administers, and accounts for it. Together they’re the base for an autonomous property management service that does the work Yardi and AppFolio only give people tools for."
        ]},
        { h: "The market", p: "Selling the outcome instead of the software opens up the ~$51B property management fee market, not just the software market. Capturing under 1% of it implies an illustrative gross IRR of roughly 80–110%, contingent on integration, customer adoption, operating economics, and exit valuation." },
        { h: "Risks and open diligence", list: [
          "Neither company’s revenue is verified yet, so price-to-revenue can’t be tested until financials are provided",
          "AI-enabled incumbents like Yardi (Virtuoso) and AppFolio (Realm-X) are moving in the same direction",
          "Integration and keeping both founding teams on board"
        ], ordered: false }
      ]
    },
    {
      id: "airbnb",
      type: "Stock",
      call: "Sell",
      name: "Airbnb",
      ticker: "NASDAQ: ABNB",
      date: "Oct 2026",
      oneLiner: "Priced for growth, but regulation is shrinking its best supply, new growth costs more, and AI agents are eroding the brand loyalty its margins depend on.",
      from: ["nlf"],
      files: {
        model: "",   // "assets/files/airbnb-dcf-model.xlsx" once the FactSet cells are pasted as values
        deck: "assets/files/airbnb-pitch-deck.pdf",
        writeup: ""
      },
      facts: [
        ["12-month price target", "$110.62"],
        ["Entry price", "~$168.82"],
        ["Downside", "~34%"],
        ["Context", "Interview pitch"]
      ],
      sections: [
        { h: "Thesis", list: [
          "Stronghold supply under attack. NYC’s Local Law 18 requires every short-term rental to register: about 3,000 active registrations in 2025, versus 38,000+ listings on one platform in early 2023. Spain ordered ~86,000 listings removed, and HOAs have banned short-term rentals in attractive spots, including Toftrees right here in State College.",
          "Expanding into worse economics. Sales and marketing grew 30% y/y in 1H2026 while revenue grew ~17%. A North American booked night earns ~$32.89 versus ~$12.89 in Latin America, so the growth Airbnb is chasing abroad costs more and earns less.",
          "The agentic consumer. AI travel agents compare identical listings across platforms, and price drove ~44% of acted-on AI travel recommendations versus ~32% for brand trust. Booking.com and Expedia joined ChatGPT’s app ecosystem in October 2025 while Airbnb builds in-house, and agent payment processors charge 1–2.5% fees that cut into Airbnb’s low cost of revenue."
        ]},
        { h: "Valuation", p: "Blended price target of $110.62, about 34% below the ~$168.82 entry: a DCF at a 10.04% WACC ($113.51, 80% weight), plus FY+1 P/E ($100.73, 10%) and FY+2 P/E ($97.40, 10%) against Booking, Expedia, and Trip.com. Airbnb trades at more than twice its peers’ median multiples on earnings, EBITDA, and sales." },
        { h: "What would make me wrong", list: [
          "Domestic growth reaccelerates: better occupancy and nightly rates offset restricted listing growth",
          "International operating leverage: early marketing spend turns into repeat customers and acquisition costs fall",
          "Airbnb builds agentic AI that keeps its direct customer relationships",
          "Travelers adopt AI agents more slowly than expected",
          "Booking growth and take rates outrun the rising marketing and tech spend"
        ], ordered: false }
      ]
    },
    {
      id: "uber",
      type: "Stock",
      call: "Buy",
      name: "Uber Technologies",
      ticker: "NYSE: UBER",
      date: "Oct 2026",
      oneLiner: "The market is pricing Uber like robotaxis will cut it out. I think it’s the company best positioned to win them.",
      from: ["nlf"],
      files: {
        model: "assets/files/uber-dcf-model.xlsx",
        deck: "assets/files/uber-pitch-deck.pdf",
        writeup: ""
      },
      facts: [
        ["12-month price target", "$103.81"],
        ["Entry price", "~$69.96"],
        ["Upside", "~48%"]
      ],
      sections: [
        { h: "Thesis", list: [
          "Near-term fear, distant technology. Robotaxis run in just 15 U.S. metros, and even with full Waymo participation AV rides are under 0.5% of Uber’s ~300MM weekly U.S. trips. 22 states still have no AV deployment framework.",
          "A high-growth conglomerate. Over 55% of TTM revenue comes from outside the U.S., Delivery and Freight both grew 20%+ y/y in 2Q2026, and advertising is up ~50% to $2.5B with almost no cost of goods sold.",
          "The true AV winner. AVs are live on Uber in 9 cities vs. 2 for Lyft, with 21 deployment partners and ~120K vehicles committed. Uber’s demand keeps AVs ~30% busier than AV-only apps."
        ]},
        { h: "Valuation", p: "Blended price target of $103.81: a DCF at a 9.84% WACC and 2.5% terminal growth ($105.09, 30% weight), plus FY+1 P/E ($116.94, 35%) and FY+2 P/E ($89.59, 35%) against Lyft, Grab, and DoorDash." },
        { h: "Risks", list: [
          "AVs going direct: Waymo, Tesla, and Zoox mostly sell rides through their own apps and could cut Uber out as the middleman",
          "Red tape fading: faster federal AV exemptions help AV makers scale without Uber",
          "Mobility weakness spilling over: riders who use both Mobility and Delivery book 3× as much, so losing riders slows Delivery too",
          "Consumer slowdown: rides and takeout are discretionary"
        ], ordered: false }
      ]
    },
    {
      id: "game-point",
      type: "Venture",
      call: "Invest",
      name: "Game Point Capital",
      ticker: "",
      date: "Aug 2026",
      oneLiner: "A sports risk desk that hedges teams’ on-field exposure with prediction markets and insurance. With $5MM it could stop just placing risk and start underwriting it.",
      from: ["hvvr"],
      files: {
        model: "",
        deck: "assets/files/game-point-capital-deck.pdf",
        writeup: ""
      },
      facts: [
        ["Proposed investment", "$5.00MM"],
        ["Est. valuation", "$8–12MM (2.5–4× ~$3MM revenue)"],
        ["Market", "~$9B TAM, projected to double by 2030"],
        ["HQ", "Charleston, SC"]
      ],
      sections: [
        { h: "Why I’d invest", list: [
          "A real, growing market. About $9B a year goes to sports-linked risk transfer (performance bonuses, revenue guarantees, promotional obligations), projected to double by 2030 as prediction markets expand.",
          "Proven access. An official Kalshi partnership since February 2026 with trades already executed for NBA teams, and the New York Times reported GPC arranging millions of dollars in hedges more easily and cheaply than typical OTC routes.",
          "The upside is in underwriting. Today GPC earns fees as an agent. Outside capital lets it underwrite as principal and keep the full spread instead of a commission."
        ]},
        { h: "Use of funds", p: "$3.25MM (65%) retained as cash reserves to support principal underwriting and proxy hedging, and $1.75MM (35%) for business development: sales headcount, producer licensing, and origination infrastructure. With no dedicated sales function, business development is GPC’s biggest constraint." },
        { h: "Risks", list: [
          "Platform disintermediation: Kalshi and Polymarket (backed by up to $2B from ICE) are building their own institutional desks to sell to the same buyers",
          "Traditional placement: HUB International and Hedgehog Risk offer indemnity cover with no basis risk and the rated paper some counterparties require",
          "Thin moat: GPC’s edge is client relationships and contract-mapping expertise, neither protected by licensing, capital, or switching costs"
        ], ordered: false }
      ]
    }
  ],

  /* ---------------- PROJECTS (mostly coding) ---------------- */
  projects: [
    {
      id: "global-intelligence-terminal",
      name: "Global Intelligence Terminal",
      year: "2026",
      kind: "Independent project · open source",
      stack: ["TypeScript", "Node.js + Express", "React + Vite", "MapLibre", "SQLite"],
      oneLiner: "A map-first research terminal for geopolitics, economies, markets, companies, and people, with notes, positions, and catalyst forecasts linked to every entity.",
      from: ["software"],
      links: { github: "https://github.com/tepidtakes/global-intelligence-terminal", live: "" },
      sections: [
        { h: "What it does", p: "Click any country, U.S. state, or county and get one profile that pulls live data from 20+ public sources, from the World Bank, IMF, and central banks to SEC EDGAR, sanctions lists, and GDELT news. Every number shows its source, period, and retrieval time, and missing data says “no data” instead of quietly showing 0." },
        { h: "What’s in it", list: [
          "A map that drills from 241 countries to 56 U.S. states and territories to 3,231 counties",
          "Rates, FX for ~150 currencies, and ~45 commodity futures, plus a markets page and portfolio positions",
          "All 539 members of Congress, heads of state, and ~100 national elections",
          "136 wars across 18 conflicts, with 1,282 armed groups mapped to their sides",
          "Obsidian-style notes with two-way vault sync, a calendar and catalyst tracker, and sanctions and trade explorers"
        ], ordered: false },
        { h: "How I built it", p: "TypeScript end to end: a Node and Express server, a React and Vite front end, MapLibre for the map, and SQLite for private notes and positions. It runs locally in the browser and is open source under the MIT license." },
        { h: "What I learned", p: "Free data sources push back. Wikipedia started rate-limiting me, so I rebuilt every request around one shared queue that batches 20 titles at a time, with retries that back off further after each failure." }
      ]
    },
    {
      id: "reiq",
      name: "REIQ Terminal",
      year: "2026",
      kind: "Independent project · public beta",
      stack: ["JavaScript", "Cloudflare Workers + KV", "Chart.js", "Leaflet", "FRED, Census & SEC EDGAR APIs"],
      oneLiner: "A free, Bloomberg-style commercial real estate terminal with live Fed, Census, and REIT data, plus a T-12 property analyzer. Used by 5+ industry professionals.",
      from: ["software"],
      links: { github: "", live: "https://reiq-site.jacksonf2008.workers.dev" },
      sections: [
        { h: "What it does", p: "Live rates, credit, construction, demographic, and REIT data in one terminal-style dashboard, with a supply pipeline map, sector deep dives, and email alerts when a metric crosses a trigger. It refuses to show invented numbers: if data needs a paid license, it says so." },
        { h: "Property analyzer", p: "Upload a T-12 or fill in the form, and it computes NOI from the itemized line items, geocodes the address with the Census geocoder, and estimates fair market value as NOI ÷ a cap rate proxied from public REIT dividend yields, with a confidence level. It grew out of the NOI models I built at Peoples Capital Group." },
        { h: "How I built it", p: "A single-page front end (Chart.js for charts, Leaflet for maps) backed by a Cloudflare Worker that proxies FRED, Census, Yahoo Finance, RSS, and SEC EDGAR while keeping every API key server-side. Accounts use PBKDF2 password hashing and two-factor auth, with Cloudflare KV for storage and Resend for email. The rule from day one: no paid APIs." },
        { h: "What I learned", p: "Free tiers are a design constraint. Cloudflare KV allows 1,000 writes a day for the whole account, and my rate limiter was writing on every request, so I rewrote it to write only on cache misses and real changes." }
      ]
    },
    {
      id: "edgar-watch",
      name: "EDGAR Watch",
      year: "2026",
      kind: "Independent project · free tool",
      stack: ["Python", "SEC EDGAR & XBRL", "GitHub Actions", "Beautiful Soup", "Gmail SMTP"],
      oneLiner: "Watches SEC filings and earnings releases and emails summaries with beat/miss scorecards within minutes. Free, no AI, no API keys. Used by 10+ Penn State students.",
      from: ["software"],
      links: { github: "", live: "" },   // repo stays private: no code link
      image: "",      // e.g. "assets/media/edgar-watch-email.png" once you have a screenshot
      imageAlt: "",
      // A real report, trimmed. Each block can have: h, note, p, table { head, rows }, list.
      sample: {
        label: "Sample email",
        title: "Ulta Beauty, Inc. (ULTA): earnings release",
        meta: "Filed December 3, 2026",
        links: [
          ["Press release", "https://www.sec.gov/Archives/edgar/data/1403568/000110465926134325/ulta-ex99d1.htm"],
          ["Filing index", "https://www.sec.gov/Archives/edgar/data/1403568/000110465926134325/0001104659-26-134325-index.htm"]
        ],
        headline: "ULTA up 5.3% on earnings: +6.0 pts vs. XLY",
        blocks: [
          { h: "Results vs. analyst expectations",
            note: "Quarter ended October 2026. Surprise = actual minus consensus; EPS compared to the cent.",
            table: {
              head: ["", "Actual", "Consensus", "Surprise", "Result", "vs. yr ago"],
              rows: [
                ["Revenue", "$3.08B", "$3.00B", "+$76.8M (+2.6%)", "Beat", "+7.8%"],
                ["EPS, GAAP diluted", "$5.90", "$5.67", "+$0.23 (+4.1%)", "Beat", "+14.8%"],
                ["EPS, Zacks-adjusted", "$5.90", "$5.71", "+$0.19 (+3.3%)", "Beat", ""]
              ]
            },
            list: [
              "Revenue estimates ranged $2.94B–$3.06B, 23 analysts.",
              "EPS estimates ranged $5.46–$5.86, 16 analysts; revised up 1 and down 0 times in the 30 days before the report."
            ] },
          { h: "Stock reaction",
            p: "ULTA +5.3% ($670.36 vs. $636.45 close on Dec 3); sector XLY −0.7%; relative +6.0 pts. Measured from the last close before the release, including pre-market and after-hours trades." },
          { h: "Topic watch",
            note: "Sentences mentioning each topic, vs. the prior filing.",
            table: {
              head: ["Topic", "Mentions", "Prior", ""],
              rows: [
                ["Buybacks & dividends", "3", "4", "▼"],
                ["Guidance & outlook", "1", "2", "▼"],
                ["Capital spending & capacity", "1", "1", "–"],
                ["7 other topics (AI, M&A, tariffs…)", "0", "0", "–"]
              ]
            } },
          { h: "Also in the full email",
            p: "Where every number comes from and when the consensus was captured, next-quarter and full-year estimates, the analyst price target, the last three EPS surprises, and quoted passages on guidance, management commentary, and buybacks." }
        ],
        foot: "Quoted from the company’s press release (8-K Exhibit 99.1); selected by rules, without AI. Not investment advice."
      },
      sections: [
        { h: "What it does", list: [
          "Earnings digest when a watchlist company reports (8-K Item 2.02): revenue and EPS vs. consensus, guidance, management quotes, buybacks, and the stock’s move vs. its sector",
          "Full 10-Q and 10-K summaries: financial tables, MD&A highlights, risk factors, what changed since the last filing, and red flags",
          "Mover alerts when any S&P 500 company is up on earnings day and beating its sector ETF by 5+ points",
          "Topic watch for themes like AI, M&A, guidance, and tariffs (or any phrase), counting mentions vs. the prior filing and flagging new and forward-looking sentences",
          "On-demand reports for any ticker from a button on GitHub or the phone app"
        ], ordered: false },
        { h: "How I built it", p: "Python, with Requests, Beautiful Soup, and lxml. The numbers come from the SEC’s structured XBRL data, consensus from Yahoo Finance and Nasdaq/Zacks, and every passage is quoted straight from the filing and picked by rules, not AI. It runs on GitHub Actions every 15 minutes on weekdays, even when my computer is off, and commits its own state back so nothing gets emailed twice." },
        { h: "How I know it’s right", p: "Before trusting it, I tested the press-release reader on about 250 S&P 500 companies across three samples, reading each release as it looked on earnings day and grading it against the 10-Q filed afterward. It read revenue correctly for 166 companies and GAAP EPS for 144, with no wrong values. When it can’t confirm a number, it leaves it out instead of guessing." },
        { h: "What I learned", p: "Comparing GAAP EPS to an adjusted consensus manufactures fake beats. Apple’s June 2026 quarter looked like a 6.9% beat on GAAP EPS but was a 1.6% beat like-for-like, so every scorecard now shows each EPS basis side by side, labeled." }
      ]
    },
    {
      id: "this-site",
      name: "This website",
      year: "2026",
      kind: "Independent project",
      stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      oneLiner: "Hand-built, no frameworks. Every page comes from one content file.",
      from: [],
      links: { github: "", live: "" },
      sections: [
        { h: "What it does", p: "A home for my pitches and projects. Pages are generated from a single content file, so adding a new pitch takes a couple of minutes." }
      ]
    }
  ]
};
