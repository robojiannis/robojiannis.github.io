window.PORTFOLIO = {
  // One view per CV: ?role= picks it. Each view has its own line under the claim, intro, four facts
  // ([count, prefix, suffix, caption]) and CV.
  views: {
    all: {
      facts: [[18, "", "", "years building software products"], [300, "", "K", "users: scaled a product from prototype"], [5, "€", "M", "managed for a single project"], [14, "", "", "industry awards for shipped work"]],
      sub: ["Product, code and operations,", "in one person."],
      lede: "Co-founder of Honig Studios in Berlin, 2010 to 2026: sixteen years of games, apps and web platforms, from first prototype to live ops.",
      cv: null,
    },
    hop: {
      facts: [[300, "", "K", "users: scaled a product from prototype"], [5, "€", "M", "managed for a single project"], [8, "", "", "platforms shipped in one launch"], [35, "", "", "people led across product and engineering"]],
      sub: ["A Head of Product", "who also writes code and runs operations."],
      lede: "Head of Product at Honig Studios for games, apps and web platforms: a live game grown to 300,000 players, €5M in funding raised, and a launch on eight platforms at once.",
      cv: { EN: "media/CVs/Sotiropoulos - Head of Product - CV (en).pdf", DE: "media/CVs/Sotiropoulos - Head of Product - CV (de).pdf" },
    },
    tpm: {
      facts: [[18, "", "", "years building software products"], [10, "", "", "engineers managed directly"], [8, "", "", "platforms shipped in one launch"], [300, "", "K", "users on a backend I built for live ops"]],
      sub: ["A technical PM", "who has also run product and operations."],
      lede: "Technical product manager who picks the stack and writes code when it helps. At Honig Studios I shipped games, apps and web platforms, built payments across three storefronts and cut release-to-test from days to hours.",
      cv: { EN: "media/CVs/Sotiropoulos - TPM - CV(en).pdf", DE: "media/CVs/Sotiropoulos - TPM -CV(de).pdf" },
    },
    ops: {
      facts: [[16, "", "", "years running a company"], [35, "", "", "people hired and led, from a team of 4"], [5, "€", "M", "managed for a single project"], [10, "", "+", "public funding programmes delivered"]],
      sub: ["An operations lead", "who also builds the product."],
      lede: "Co-founder and managing director of Honig Studios for sixteen years, behind its games, apps and web platforms: budgets, contracts, payroll and hiring, a team grown from 4 to 35, and 10+ public funding programmes delivered.",
      cv: { EN: "media/CVs/Sotiropoulos - Operations - CV (en).pdf" },
    },
  },
  projects: [
    {
      id: "whether",
      name: "whether.games",
      org: "whether",
      type: "own",
      roles: ["tpm","hop"],
      kind: "web",
      outcome: "B2B AI platform, first accounts onboarded",
      card: {"role": "I designed, built and run it alone. Developers submit a pitch and get a fit report against a publisher’s own criteria.", "impact": "First B2B accounts are onboarded and it processes hundreds of pitch submissions.", "did": "Product, the LLM evaluation pipeline on Vertex AI, the Next.js app on Google Cloud, payments, and the automation for outreach and onboarding.", "story": "Scores market fit, competition and presentation, so developers can fix the game and the pitch before a publisher says no.", "tile": "   ·  ~    ·   -   ~  ·\n       _.-~~-._      ·\n  ><(  · ~ ·  o )   ~\n ·     `-~~~-'    -\n   whether.games   ·  ~", "title": "Technical Lead"},
      roleLabel: "Product Lead & Engineer",
      years: "Jan 2026 – present",
      yearStart: 2026,
      yearSort: 2026,
      scope: null,
      partners: [],
      team: "1",
      story:
        "whether.games is a B2B AI platform that scores inbound pitch decks against each publisher’s investment criteria, giving developers an honest, data-backed read before the pitch goes out.\n\nA hybrid-RAG pipeline (Vertex AI, TypeScript, GCP, PostgreSQL) combines full-deck context, vector retrieval and live market data. Developers get the same read, so they can change the game and the pitch instead of guessing why it was a pass.",
      responsibilities:
        {
        all: "I designed, built and launched the platform and run it in production, with automated alerting and latency checks. The first B2B accounts are onboarded and it now processes hundreds of submissions.",
        tpm: "I built the platform myself and run it in production: the LLM evaluation pipeline on Vertex AI, the Next.js app on Google Cloud, payments, and the automation for outreach and onboarding, with automated alerting and latency checks.",
        hop: "I designed the product and made the product decisions, from the fit report developers get against a publisher’s own criteria to the first B2B accounts. I also built it and run it in production. It now processes hundreds of submissions.",
      },
      scopeNote: null,
      partnersNote: null,
      result:null,      awards: null,
      visual: { kind: "image", src: "media/whether.jpg", pos: "left center" },
    },
    {
      id: "lost-glitches",
      name: "The Lost Glitches",
      org: "honig",
      type: "own",
      roles: ["hop","tpm","ops"],
      kind: "game",
      outcome: "300k registered users, €5M funding",
      card: {"stat": "300k", "statLabel": "registered users, 10k peak daily players", "role": "Head of Product and technical product manager for a team of 35, directly managing 10 engineers.", "impact": "We competed with AAA games for the same players. A Twitch partnership, close work with the community and careful feature choices got us to 300,000 registered users.", "did": "Set the roadmap around engagement and retention. Built the LiveOps backend, a payment pipeline across three storefronts with fully automated reconciliation, and the CI/CD path. Ran business development, publishing and the BMWK and investor milestones behind €5M in funding.", "story": "A tactical card battler for short PvP matches, live from 2025 until August 2026."},
      years: "2022–Aug 2026",
      yearStart: 2022,
      yearSort: 2026,
      scope: "high",
      partners: ["BMWK", "equity investment"],
      team: "35",
      story:
        "The Lost Glitches is a tactical card battler built for short PvP matches. Five free starter decks get you into the fight; the 5-slot battlefield and unlockable skills are where the depth sits if you want it.",
      responsibilities:
        {
        all: "As product owner and technical product manager I coordinated ten engineers in a team of thirty-five. I directed the game, handled business development and publishing, and programmed the LiveOps backend — the stores, the economy, live operations, and streaming. I also owned the CI/CD path from local test through merge, build, and promotion onto staging and preview environments (Jenkins and custom scripting), including database updates and seed data so a test environment came up ready to play on Steam and Epic.",
        tpm: "As Head of Product I coordinated engineering, art, game design, QA, marketing and business development, about 25 people in the product team plus 8 in business development, community and marketing. I set the technical contracts the team built against: a payment pipeline across the Xsolla web shop, our own marketplace, Steam, the game client and crypto, with signed webhooks and idempotent grants so nothing was granted twice. I wrote the load tests for full purchase flows, set up alerts on every failed transaction, and programmed the LiveOps backend. I also owned the CI/CD path from local test to staging and preview environments, with seed data so a test environment came up ready to play on Steam and Epic.",
        ops: "As managing director and product owner I ran a 35-person team and directly managed ten engineers. I hired the team leads, who hired their own teams, and handled contracts and payroll. I ran business development and publishing and reported delivery milestones to BMWK every month, including drawdowns, and to our investors.",
        hop: "As Head of Product I set the roadmap around engagement and retention. I directed the game across engineering, art, game design, QA and marketing, and ran business development and publishing, including the Twitch partnership. I redesigned the quest system from random daily tasks to personalised quests with difficulty ranges, tied to a seasonal cycle of tournaments, new cards and streams. I also built the LiveOps backend and the payment pipeline.",
      },
      impact: {
        all: "A live game with thirty-five of us. Development started in 2022, we released in 2025 and continued live ops until August 2026.\n\nWe were competing with AAA games for the same players. A strategic partnership with Twitch, listening to the community, and choosing which features to ship got us to 300,000 registered users, and a peak of 10,000 daily players.",
        tpm: "Development started in 2022, we released in 2025 and ran live ops until August 2026. 300,000 registered users and a peak of 10,000 daily players. Purchases across all storefronts reconciled automatically.",
        ops: "Development started in 2022, we released in 2025 and ran live ops until August 2026. Funded with BMWK money and equity investment, €5M in funding from publishing and public and private agreements. 300,000 registered users and a peak of 10,000 daily players.",
        hop: "Development started in 2022, we released in 2025 and ran live ops until August 2026. We were competing with AAA games for the same players. 300,000 registered users and a peak of 10,000 daily players. €5M in funding from publishing and public and private agreements.",
      },
      scopeNote: "A live game with thirty-five of us. Development started in 2022, we released in 2025 and continued live ops until August 2026.",
      partnersNote: "BMWK funded the production, along with equity investors.",
      result:
        "We were competing with AAA games for the same players. A strategic partnership with Twitch, listening to the community, and choosing which features to ship got us to 300,000 registered users, and a peak of 10,000 daily players.",
      awards: null,
      visual: { kind: "video", src: "media/lost-glitches.mp4?v=2", poster: "media/lost-glitches.jpg?v=2" },
    },
    {
      id: "hochdrei",
      name: "hochdrei – Visionenspiel",
      org: "honig",
      type: "hired",
      roles: ["tpm","hop"],
      kind: "web",
      outcome: "Used by libraries across Germany for their workshops",
      card: {"impact": "Launched on German Library Day, 24 October 2022, after eighteen months of building and testing. Libraries across Germany run their workshops on it.", "did": "Product owner and technical product manager. I programmed it and iterated on rapid prototypes with the partner libraries.", "story": "A browser game where library teams and citizens spend two hours turning scattered wishes into one plan. Commissioned by the Kulturstiftung des Bundes, concept by Die Baupiloten."},
      years: "2021–2022",
      yearStart: 2021,
      yearSort: 2022,
      scope: "low",
      partners: ["Kulturstiftung des Bundes", "Die Baupiloten"],
      team: null,
      story:
        "You want to rethink a library — maybe even rebuild it — and you want the people who use it in the room. hochdrei – Visionenspiel is a browser game the Kulturstiftung des Bundes made for that: library teams, administrations, and citizens sit together and turn scattered wishes into one shared concept.\n\nYou book a slot, send a link, and meet in the browser for about two hours, webcam and microphone on. The game walks the group from rough ideas — how the place should look, what it should do, how it should feel — to a plan you can download and keep using. Desktop only; phones and tablets stay out.",
      responsibilities:
        {
        all: "I was the product owner and technical product manager, and I programmed it. I worked iteratively, with rapid prototypes, so the tool could change as we learned what actually happened in the room.",
        tpm: "I was the technical product manager, and I programmed it. I worked iteratively, with rapid prototypes, so the tool could change as we learned what actually happened in the room.",
        hop: "As Head of Product I owned the product and programmed it. I worked iteratively with the partner libraries, with rapid prototypes, so the tool could change as we learned what actually happened in the room.",
      },
      scopeNote:
        "We spent a year and a half developing and testing it. The partner libraries we worked with asked for an intentionally simple design — they wanted the focus on the conversation and the ideation, not the interface. It launched on 24 October 2022, the German Day of Libraries.\n\nLibraries across Germany use the page as a foundation for their workshops.",
      partnersNote:
        "The Kulturstiftung des Bundes commissioned it. Die Baupiloten BDA, with Prof. Dr. Susanne Hofmann, did idea and concept.",
      result: null,
      awards: null,
      visual: { kind: "image", src: "media/hochdrei.jpg?v=2" },
    },
    {
      id: "migrant-lives",
      name: "Migrant Lives in Pandemic Times",
      org: "honig",
      type: "hired",
      roles: ["tpm"],
      kind: "web",
      outcome: "Platform for twelve film portraits with policy briefs",
      card: {"impact": "Twelve film portraits, each paired with a scholar’s video and a policy brief.", "did": "I programmed the platform.", "story": "People living between countries during Covid, filmed in 2021. Produced by CERC Migration at Toronto Metropolitan University and Migration Matters in Berlin."},
      years: "2021",
      yearStart: 2021,
      yearSort: 2021,
      scope: "low",
      partners: ["Migration Matters", "CERC Migration"],
      team: null,
      story:
        "Twelve short portraits of people living between countries during Covid, each paired with a scholar’s video and a policy brief. Recorded in the summer of 2021. From a Chilean tutor in Oakland to a Senegalese street seller in Bilbao, the platform puts voices that were missing from the debate next to the analysis that might change the conditions around them.\n\nThe people in the films took part in making their own stories, from start to finish.",
      responsibilities:
        "I was the software engineer and I programmed the platform.",
      scopeNote: "A social documentary platform, made in 2021.",
      partnersNote:
        "It was produced by CERC Migration at Toronto Metropolitan University and Migration Matters in Berlin.",
      result: null,
      awards: null,
      visual: { kind: "video", src: "media/migrant-lives.mp4", poster: "media/migrant-lives.jpg" },
    },
    {
      id: "ooigo",
      name: "Ooigo · Sony Music",
      org: "honig",
      type: "hired",
      roles: ["tpm","hop"],
      kind: "app",
      outcome: "Children’s audiobook app; catalogue listens grew after launch",
      card: {"impact": "The recommendation engine made new audiobooks easy to find, so families listened longer and Sony’s catalogue listens grew.", "did": "Product owner and technical product manager, coordinating four engineers from first idea to after launch with Sony’s Head of New Business. I built the backend APIs, the Spotify, Apple Music, Deezer and Napster connections, and the recommendation algorithms.", "story": "A children’s audiobook app that connects to Spotify or Apple Music and recommends stories by age and interest, behind a parental gate."},
      years: "2017–2020",
      yearStart: 2017,
      yearSort: 2020,
      scope: "high",
      partners: ["Sony Music"],
      team: "8",
      story:
        "Ooigo is a children’s audiobook app we built for Sony Music. It connects to Spotify or Apple Music and recommends stories by age and interest. The app remembers favourite series, continues where listening stopped, and suggests series that fit the child’s profile.\n\nChildren can search for series and episodes; if a result leaves the preset profile, a parental gate kicks in.",
      responsibilities:
        {
        all: "As product owner and technical product manager I coordinated four other engineers from the first idea through after launch, and I sat with Sony’s Head of New Business the whole way. I built the backend APIs, streaming (Spotify, Apple Music, Deezer, Napster) connections, and the recommendation algorithms.",
        tpm: "As technical product manager I coordinated four other engineers from the first idea through after launch. I built the backend APIs, the streaming connections (Spotify, Apple Music, Deezer, Napster) and the recommendation algorithms.",
        hop: "As Head of Product I took Ooigo from the first idea through after launch, with four other engineers, and I sat with Sony’s Head of New Business the whole way. I also built the backend APIs, the streaming connections (Spotify, Apple Music, Deezer, Napster) and the recommendation algorithms.",
      },
      scopeNote: "A live product with eight of us, from 2017 to 2020.",
      partnersNote: "Sony Music was the partner.",
      result:
        "The recommendation engine made new audiobooks discoverable, so kids and families spent more time listening and Sony's catalogue listens grew.",
      awards: null,
      press: [
        {
          quote:
            "Dank intuitiver Swipe-Gesten und einem simplen Layout mit großem Coverbild wird es den Kleinen leicht gemacht, sich in der App zurecht zu finden.",
          source: "appgefahren.de",
        },
        {
          quote:
            "Umso willkommener heißen wir eine App wie den Ooigo Kidsplayer, die uns genau das ermöglicht, was wir uns wünschen: Kinder mit der heutigen Technik aufwachsen zu lassen, das allerdings auf kindgerechte Art und Weise und in einem sicheren Umfeld.",
          source: "baby, kind und meer",
        },
      ],
      visual: { kind: "video", src: "media/ooigo.mp4", poster: "media/ooigo.jpg" },
    },
    {
      id: "kunstlabore",
      name: "Kunstlabore",
      org: "honig",
      type: "hired",
      roles: ["tpm","hop","ops"],
      kind: "web",
      outcome: "Platform and workbook so teachers can bring art methods into class",
      card: {"impact": "Workshops with teachers and artists produced the platform and a workbook teachers use to run the methods in their own classes.", "did": "Product owner and engineer. I led a team of five, coordinated six partner teams from schools, education and art, and owned the concept and the code.", "story": "The record of three years of five art groups working in schools. Made with Mutik, funded by Stiftung Mercator.", "stat": "6", "statLabel": "partner teams from schools, education and art", "role": "Product owner and engineer. I led a team of five and owned the concept and the code."},
      years: "2018–2019",
      yearStart: 2018,
      yearSort: 2019,
      scope: "mid",
      partners: ["Mutik", "Stiftung Mercator"],
      team: "5",
      story:
        "Make more art at school. Art and creative thinking are fundamental building blocks of a child’s education, but bringing the artistic method into schools is a complicated task. For three years, five art groups — fine arts, literature, music, dance and theater — worked with schools to develop formats and methods for qualitative art in the classroom.\n\nKunstlabore is the online platform documenting that work, made to inspire educators and artists to work together.",
      responsibilities:
        {
        all: "As product owner and software engineer I led a team of five and coordinated six other teams from schools, education, and art — people who were not tech-savvy. I owned the digital concept and the code, and ran workshops and iterations with those partners until educators could use the site and a workbook to carry the methods into their own classrooms.",
        tpm: "As product owner and software engineer I owned the digital concept and the code, with a team of five. I ran workshops and iterations with six partner teams from schools, education and art until educators could use the site and a workbook in their own classrooms.",
        hop: "As product owner I led a team of five and coordinated six partner teams from schools, education and art, people who were not tech-savvy. I owned the concept, ran the workshops and iterations, and shipped a site and a workbook teachers use to carry the methods into their own classes.",
        ops: "I led a team of five and coordinated six partner teams from schools, education and art, people who were not tech-savvy. I ran the workshops and iterations with them, together with Mutik, until educators could use the site and a workbook in their own classrooms.",
      },
      scopeNote:
        "An arts-education platform with five of us, from 2018 to 2019. Multiple workshops and iterations led to a workbook so teachers across the country could replicate the methods for teaching art in schools.",
      partnersNote:
        "We made this with Mutik GmbH. Stiftung Mercator funded the programme.",
      result: null,
      awards: null,
      visual: { kind: "video", src: "media/kunstlabore.mp4", poster: "media/kunstlabore.jpg" },
    },
    {
      id: "el-hijo",
      name: "El Hijo",
      org: "honig",
      type: "own",
      roles: ["hop","ops"],
      kind: "game",
      outcome: "8 platforms with THQ Nordic, Gamescom Best Indie",
      card: {"stat": "8", "statLabel": "platforms at launch, published by THQ Nordic", "role": "Product owner and technical product manager for a team of 16, coordinating 6 engineers.", "impact": "Released in 2020 on eight platforms at once, published by THQ Nordic.", "did": "Owned business development and funding with Medienboard and Nordmedia, and the release-to-test CI/CD loop across Steam, Epic, GOG, Switch, Xbox, PlayStation and Stadia, cutting it from days to hours.", "story": "A spaghetti-western stealth game: a boy escapes a monastery to find his mother."},
      years: "from 2016 · released 2020",
      yearStart: 2016,
      yearSort: 2020,
      scope: "high",
      partners: ["THQ Nordic Mobile", "Medienboard", "Nordmedia"],
      team: "16",
      story:
        "El Hijo is a spaghetti western, an indie stealth game set in a mythical place that resembles the American west as we know it from Sergio Leone: gangs of outlaws, shady saloons, and desert landscapes, all served with a helping of sarcasm and irony. The journey begins when a farmer and her son El Hijo are attacked by bandits who raze their farm. The mother, confronted with a difficult choice, leaves El Hijo with a group of old monks at a secluded monastery. El Hijo decides the monastic life is not for him, and he escapes.\n\nYou sneak through three environments — a remote monastery, a harsh stretch of desert, and a frontier town rife with crime — and in each one El Hijo has to contend with different opponents. Progress means combining stealth and puzzle-solving into a mischievous master plan, and the further he goes, the more complex those combinations become.",
      responsibilities:
        {
        all: "As product owner and technical product manager I coordinated six engineers from first concept through launch and beyond, and owned business development and funding. I also owned the release-to-test CI/CD loop across Steam, Epic, GOG, Switch, Xbox, PlayStation, Apple TV, and Google Stadia (Jenkins and custom scripting), and brought that time down from days to a few hours.",
        ops: "As product owner I led six engineers from first concept through launch and beyond, and owned business development and funding with Medienboard and Nordmedia. I worked with THQ Nordic Mobile (HandyGames) as publisher across eight platform releases.",
        hop: "As Head of Product I took El Hijo from first concept through launch and beyond. I owned the product with a team of six engineers, business development and funding, and the publishing partnership with THQ Nordic Mobile, and I built the release pipeline that got it onto eight platforms.",
      },
      impact: {
        all: "A console, streaming, and PC game with sixteen of us, from 2016 until it released in 2020.\n\nIt took Gamescom 2019 Best Indie Game, the Deutscher Computerspielpreis 2021 for best Family Game, and Apple TV Game of the Year 2022.",
        ops: "From 2016 to its release on December 3, 2020. Published by THQ Nordic Mobile, with additional funding from Medienboard and Nordmedia. Gamescom 2019 Best Indie Game, Deutscher Computerspielpreis 2021.",
        hop: "Released on December 3, 2020 on eight platforms: Steam, Epic, GOG, Switch, Xbox, PlayStation, Stadia and Apple TV. Gamescom 2019 Best Indie Game, Deutscher Computerspielpreis 2021, Apple TV Game of the Year 2022.",
      },
      scopeNote: "A console, streaming, and PC game with sixteen of us, from 2016 until it released in 2020.",
      partnersNote: "THQ Nordic Mobile published it, with additional funding from Medienboard and Nordmedia.",
      result: null,
      awards:
        "It took Gamescom 2019 Best Indie Game, the Deutscher Computerspielpreis 2021 for best Family Game, and Apple TV Game of the Year 2022.",
      awardTags: ["Gamescom Best Indie Game", "Deutscher Computerspielpreis"],
      press: [
        {
          quote: "Gamescom’s Best Indie Winner El Hijo’ Brings A New Look To The Western",
          source: "Matt Paprocki, Forbes",
        },
        {
          quote: "‘El Hijo’ is a Spaghetti Western stealth game with heart",
          source: "Jessica Conditt, Engadget",
        },
        {
          quote:
            "Honig Studios’s awareness of the genre it’s stepping into and its visual sophistication suggests good things for a dreamlike spaghetti-western",
          source: "Gareth Damian Martin, Kill Screen",
        },
        {
          quote:
            "With soft cell-shaded, sepia tones El Hijo is definitely a pretty game, but it impresses on a gameplay level as well.",
          source: "Rebecca Stow, Daily Star",
        },
        {
          quote:
            "a brilliant non-violent stealth game where El Hijo must sneak around to escape and find his mother.",
          source: "Maggie Wall, Indie Toaster",
        },
      ],
      visual: { kind: "video", src: "media/el-hijo.mp4", poster: "media/el-hijo.jpg" },
    },
    {
      id: "richard-the-stork",
      name: "Richard the Stork",
      org: "honig",
      type: "hired",
      roles: ["hop","ops"],
      kind: "app",
      outcome: "Film companion app, Medienboard funding secured",
      card: {"impact": "Shipped on iOS and Android with Medienboard funding.", "did": "Product owner for a team of twelve. I scoped the app from the film’s 3D world, coordinated delivery with the film partners and secured the funding.", "story": "A Unity companion app for the 3D cinema film about a sparrow who thinks he is a stork. Made with Knudsen & Streuber."},
      years: "2017",
      yearStart: 2017,
      yearSort: 2017,
      scope: "high",
      partners: ["Knudsen & Streuber", "Medienboard"],
      team: "12",
      story:
        "Richard is a little sparrow who is convinced he is a stork. The 3D cinema film follows him, Olga, Kiki, and a flock of pigeons. The companion app puts those same characters on iOS and Android — games and playful features, built in Unity from the film’s 3D world.",
      responsibilities:
        {
        all: "As product owner I led a team of twelve. I owned production and funding of the companion app — scoping the mobile experience from the cinema world, coordinating delivery on iOS and Android with the film partners, and securing Medienboard funding — while programming and game design sat with others on the team.",
        hop: "As product owner I led a team of twelve and scoped the mobile experience from the cinema world, then delivered it on iOS and Android with the film partners. Programming and game design sat with others on the team.",
      },
      scopeNote: "A 3D Unity game app — cinema assets cut down for phones — with twelve of us, in 2017.",
      partnersNote:
        "We made this with Knudsen & Streuber Medienmanufaktur, with funding from Medienboard.",
      result: null,
      awards: null,
      visual: { kind: "image", src: "media/richard-the-stork.jpg?v=3" },
    },
    {
      id: "movie-creator",
      name: "Movie Creator",
      org: "honig",
      type: "hired",
      roles: ["hop"],
      kind: "app",
      outcome: "Licensed preschool movie-maker app with Fox and Sheep",
      card: {"did": "Product owner for a team of six, working with Fox and Sheep on the licensed characters, effects and delivery.", "story": "A preschool app for making short films with characters from Little Fox Music Box and Nighty Night."},
      years: "2017",
      yearStart: 2017,
      yearSort: 2017,
      scope: "low",
      partners: ["Fox and Sheep"],
      team: "6",
      story:
        "Fox and Sheep Movie Studio gives you the chance to create a birthday film for granny, explain something complicated in an easy way, or finally put the stories in your head on screen. You can bring in characters from Little Fox Music Box and Nighty Night, dress the film with effects, and make it yours with an opening and a closing.",
      responsibilities:
      "As product owner I led a team of six and sat with Fox and Sheep while the preschool movie-maker app came together — keeping the licensed characters, effects, and delivery path clear with the client while programming and UI sat with others on the team.",
      scopeNote: "A licensed kids app with six of us, in 2017.",
      partnersNote: "We made this with Fox and Sheep.",
      result: null,
      awards: null,
      press: [
        {
          quote: "Für kreativen Filmspaß ist mit dem Fox & Sheep Filmstudio daher definitiv gesorgt",
          source: "appgefahren",
        },
      ],
      visual: { kind: "video", src: "media/movie-creator.mp4", poster: "media/movie-creator.jpg" },
    },
    {
      id: "obstgarten",
      name: "Obstgarten",
      org: "honig",
      type: "hired",
      roles: ["hop"],
      kind: "app",
      outcome: "HABA anniversary app, delivered in 17 languages",
      card: {"impact": "Released in seventeen languages for the thirtieth anniversary of HABA’s board game Orchard.", "did": "Product owner for a team of five. I ran production with Fox and Sheep and HABA.", "story": "Children harvest the fruit before Theo the Raven steals it. Mini-games change each round."},
      years: "2016",
      yearStart: 2016,
      yearSort: 2016,
      scope: "low",
      partners: ["HABA", "Fox and Sheep"],
      team: "5",
      story:
        "What a lovely fruit garden — the fruit looks ripe and juicy — but Theo the Raven, the cheeky thief, wants to swipe it. He will try every trick to distract you and get the fruit from your basket. Only a quick harvest of cherries, apples, pears and plums keeps the raven from snatching them.\n\nThe child plays directly against Theo. When it is his turn he creeps a little closer, or starts one of many mini-games, which loosens the course of play and creates little surprises. This mobile version was made for the thirtieth anniversary of HABA’s classic board game Orchard, inviting children to play and learn about fruit and colours, in seventeen languages.",
      responsibilities:
        "As product owner I led a team of five on the digital version of HABA’s Orchard. I ran production management with Fox and Sheep and HABA for the thirtieth-anniversary mobile release — including delivery in seventeen languages — while programming and art sat with others on the team.",
      scopeNote: "A licensed board-game app with five of us, in 2016.",
      partnersNote: "HABA and Fox and Sheep were the partners.",
      result: null,
      awards: null,
      press: [
        {
          quote:
            "Beautiful and smoothly animated. There are little surprises here and there that keep the game lighthearted.",
          source: "Camila Amanda, Geeks With Juniors",
        },
        {
          quote:
            "The Orchard is a neat and well-crafted app that offers stress-free fun for kids aged three and above",
          source: "Stuart Dredge, Apps Playground",
        },
        {
          quote:
            "der Klassiker wurde wunderbar in die digitale Welt übertragen und ist nun eine hervorragende Spiele App mit Lerneffekt",
          source: "Ene Mene Mobile",
        },
      ],
      visual: { kind: "video", src: "media/obstgarten.mp4", poster: "media/obstgarten.jpg" },
    },
    {
      id: "milli",
      name: "Milli The Snail",
      org: "honig",
      type: "own",
      roles: ["hop","tpm","ops"],
      kind: "app",
      outcome: "Red Dot Design Award, distribution rights sold",
      card: {"stat": "Red Dot", "statLabel": "Design Award, distribution rights sold", "role": "Product owner and engineer for a team of 6. Programmed the app and published it on iOS and Android.", "impact": "Distribution rights sold to a major publisher.", "did": "Programmed the app, ran business development and funding with Medienboard and MFG, and coordinated the sale of distribution rights.", "story": "An original story app for children aged 3 to 6 on iPad and Android tablets."},
      years: "2014–2015",
      yearStart: 2014,
      yearSort: 2015,
      scope: "mid",
      partners: ["Medienboard", "MFG"],
      team: "6",
      story:
        "On a perfectly normal, totally magical hill stands a very special apple tree, full of confetti blossom, autumn leaves and rosy apples all at the same time. Beneath the apple tree lives a very small and very curious young snail called Milli. She is the only snail on Apple-Tree Hill, and when we first meet her she is not sure what it means to be a snail. She is very slow, she knows that much.\n\nBut Milli is also inquisitive, and it is her constant need to understand the world around her that fuels her adventures. When she sees Harry the Stag Beetle’s magnificent antlers, she doesn’t think “oh, that’s interesting.” She thinks: I wonder what it would be like to have antlers like that? And thus another adventure begins.",
      responsibilities:
        {
        all: "As product owner and software engineer I led a team of six. I programmed the app, handled business development and funding, and published it on the iOS and Android stores.",
        tpm: "As software engineer and product owner I programmed the app and published it on the iOS and Android stores, with a team of six.",
        hop: "As product owner I led a team of six and took Milli from the original idea to the iOS and Android stores. I programmed the app and handled business development and funding.",
        ops: "As product owner I led a team of six and handled business development and funding. I coordinated the efforts that ended in selling the distribution rights to mixtvision, and I published the app on iOS and Android.",
      },
      scopeNote: {
        all: "An original children’s app with six of us, from 2014 to 2015. I coordinated the efforts that resulted in selling the distribution rights to a major publisher.",
        tpm: "An original children’s app with six of us, from 2014 to 2015.",
        ops: "An original children’s app with six of us, from 2014 to 2015. The distribution rights were sold to mixtvision.",
      },
      partnersNote: "Medienboard and MFG funded it.",
      result: null,
      awards:
        "It picked up a GIGA Maus, a Red Dot Design Award, FWA Mobile, Cinekid, and Communication Arts.",
      awardTags: ["Red Dot Design Award", "GIGA Maus"],
      press: [
        {
          quote: "Milli might just be the most beautiful app for the iPad",
          source: "Brain Pickings",
        },
        {
          quote:
            "Milli the Snail is both thematically and artistically an exceptionally interesting storybook app.",
          source: "beste kinder apps",
        },
        {
          quote:
            "In addition to a fabulous, charming animated story with a positive message, Milli the Snail includes plenty of fun and games.",
          source: "iPhone Kinder Apps",
        },
        {
          quote:
            "A small celebration for children and parents, full of details, funny ideas and cute heroes from forest and grassland.",
          source: "myToys",
        },
        {
          quote:
            "Milli has great artwork, age-appropriate approach, international appeal and well-thought through usage of various platforms to engage the audience.",
          source: "Cinekid Festival",
        },
      ],
      visual: { kind: "video", src: "media/milli.mp4", poster: "media/milli.jpg" },
    },
    {
      id: "atterwasch",
      name: "Atterwasch",
      org: "honig",
      type: "hired",
      roles: ["tpm"],
      kind: "web",
      outcome: "Lovie Award and Lead Award",
      card: {"did": "I programmed the site, shaped the scrolling so readers set their own pace, and coordinated with the media partners.", "story": "A web documentary about a Brandenburg village facing an open-cast coal mine. With ARTE Future, MIZ Babelsberg and the Rudolf Augstein Stiftung."},
      years: "2013–2014",
      yearStart: 2013,
      yearSort: 2014,
      scope: "low",
      partners: ["ARTE Future", "MIZ Babelsberg", "Rudolf Augstein Stiftung"],
      team: "5",
      story:
        "Atterwasch is a web-documentary about the German village of the same name, under pressure to make way for a brown-coal open-cast mine, even though the village exemplifies Germany’s energy transition. Over a year, from 2013 to 2014, it follows the uncertainty the residents were living with. With interactive parallax scrolling, it takes a detailed inventory of the mining area of Lower Brandenburg, and unfolds the fate of a region and its inhabitants between relocation and home, unemployment and large corporations, conservation and energy policy — a black-and-white footprint of a village that will soon be history.",
      responsibilities:
        "As software engineer I worked with a team of five. I programmed the site and shaped the UX, so you could set your own pace through the village. I helped coordinate the project with the partners and the team as well as the integration with the other media partners.",
      scopeNote: "A public-media web-documentary with five of us, from 2013 to 2014.",
      partnersNote: "We made this with ARTE Future, MIZ Babelsberg, and the Rudolf Augstein Stiftung.",
      result: null,
      awards: "It picked up a Lovie Award, a Lead Award, Communication Arts, and an Awwwards.",
      awardTags: ["Lovie Award", "Awwwards"],
      press: [
        {
          quote: "A compelling scroll-documentary that captures the humanity of a small town.",
          source: "Leica Camera Blog",
        },
        {
          quote: "A haunting cautionary tale about a tiny German town struggling to exist.",
          source: "Made by Morel",
        },
      ],
      visual: { kind: "video", src: "media/atterwasch.mp4?v=2", poster: "media/atterwasch.jpg?v=2" },
    },
    {
      id: "disaster-resilience",
      name: "Disaster Resilience Journal",
      org: "honig",
      type: "hired",
      roles: ["tpm"],
      kind: "web",
      outcome: "Reached 9.3 million people in under two months",
      card: {"impact": "Reached more than 9.3 million people in under two months.", "did": "I programmed the mini-games and coordinated the partner and media integrations.", "story": "A web documentary for the International Federation of Red Cross and Red Crescent Societies: 42 pieces in 11 languages, made with Helios Design Labs."},
      years: "2014",
      yearStart: 2014,
      yearSort: 2014,
      scope: "mid",
      partners: ["Red Cross", "Helios Design Labs"],
      team: "5",
      story:
        "An interactive web-documentary built around forty-two short pieces — photo and video essays, interviews, games and quizzes — in eleven languages. Viewers were invited to contribute their own resilience stories, and the campaign lived across web, mobile, social and live events.",
      responsibilities: "I was the software engineer — I programmed the mini-games inside it and helped coordinate the project with the partners and the team as well as the integration with the other media partners.",
      scopeNote: "A humanitarian web-documentary with five of us, in 2014.",
      partnersNote:
        "The Red Cross — the International Federation of Red Cross and Red Crescent Societies — commissioned it; Helios Design Labs produced it with us.",
      result: "The campaign reached more than 9.3 million people in less than two months in 2014.",
      awards: "It was recognised by Communication Arts and with a Digital Communications NGO award.",
      awardTags: ["Digital Communications NGO"],
      visual: {
        kind: "video",
        src: "media/disaster-resilience.mp4",
        poster: "media/disaster-resilience.jpg",
      },
    },
    {
      id: "everyday-rebellion",
      name: "Everyday Rebellion",
      org: "honig",
      type: "hired",
      roles: ["tpm"],
      kind: "app",
      outcome: "User-generated companion app for a feature documentary",
      card: {"impact": "People sent in their own material, and the best of it was curated and shown next to the film.", "did": "I programmed the app and the backend that screens, curates and highlights what people sent in.", "story": "Companion app to a feature documentary about creative nonviolent activism. With Kloos & Co. and Golden Girls Filmproduktion, funded by Medienboard."},
      years: "2014",
      yearStart: 2014,
      yearSort: 2014,
      scope: "mid",
      partners: ["Kloos & Co.", "Golden Girls Filmproduktion", "Medienboard"],
      team: "6",
      story:
        "A companion app to a feature documentary about creative nonviolent activism: a practical guide and information hub connected to the film and the site. The app was built around user-generated content — people could contribute their own material, so the project kept growing beyond the film.",
      responsibilities:
        "I was the software engineer — I programmed the app and built the backend to screen, curate, and highlight user-generated content, and to connect it to the film.",
      scopeNote: "A documentary companion with six of us, in 2014.",
      partnersNote:
        "Kloos & Co. and Golden Girls Filmproduktion were the partners. Medienboard funded it.",
      result:
        "People could contribute their own material, and the pieces that belonged could be screened, curated, and shown next to the film.",
      awards: null,
      visual: {
        kind: "video",
        src: "media/everyday-rebellion.mp4",
        poster: "media/everyday-rebellion.jpg",
      },
    },
    {
      id: "spiral",
      name: "The Spiral",
      org: "honig",
      type: "hired",
      roles: ["tpm"],
      kind: "web",
      outcome: "Two million viewers, Digital Emmy nomination",
      card: {"impact": "About two million viewers, 100,000 players and 10,000 people who made something inside the story.", "did": "Technical producer in a team of twelve. I built the mini-games that ran alongside the series.", "story": "A crime series broadcast live in several languages by seven European broadcasters, with more than twenty games and a live event in Brussels."},
      years: "2010–2012",
      yearStart: 2010,
      yearSort: 2012,
      scope: "high",
      partners: ["Caviar Films", "NRK", "SVT", "VARA", "Arte", "TV3", "YLE", "Eén"],
      team: "12",
      story:
        "A European transmedia crime series that went out live, in several languages, at the same time across a group of state broadcasters — with online games and a live event in Brussels. Players moved between the broadcast, a map of the city, and more than twenty minigames.",
      responsibilities:
        "As software engineer I worked with a team of twelve. I was the technical producer and I built the mini-games that sat alongside the series.",
      scopeNote: "A transmedia series with twelve of us, from 2010 to 2012.",
      partnersNote:
        "Caviar Films produced the series with a group of European broadcasters — NRK, SVT, VARA, Arte, TV3, YLE, and Eén.",
      result:
        "Around two million people watched. A hundred thousand played, and ten thousand created something inside the story — fewer than a straight broadcast would gather, but the people who jumped in went much deeper.",
      awards: "The series was nominated for a Digital Emmy and a Prix Europa Award.",
      awardTags: ["Digital Emmy nomination", "Prix Europa"],
      visual: { kind: "video", src: "media/spiral.mp4?v=2", poster: "media/spiral.jpg?v=2" },
    },
    {
      id: "jessie-j",
      name: "Sing with Jessie J",
      org: "honig",
      type: "hired",
      roles: ["tpm"],
      kind: "web",
      outcome: "8 languages, 30+ countries",
      card: {"impact": "More than 10,000 views and 1,000 shares in the first weeks, in eight languages and 30+ countries. Universal Music Germany’s first interactive project distributed internationally.", "did": "I programmed the karaoke app with one other developer: webcam sync, bitmap tracking, Facebook Connect and the backend.", "story": "A Facebook karaoke app promoting Jessie J’s single Price Tag."},
      years: "2011",
      yearStart: 2011,
      yearSort: 2011,
      scope: "low",
      partners: ["Universal Music"],
      team: "8",
      story:
        "A Facebook karaoke app and a YouTube video for Universal Music, promoting Jessie J’s single Price Tag to teenage girls. Your webcam synced to a prerecorded video, Facebook Connect folded in some of your info, and the tracking rewarded you for dancing along.",
      responsibilities:
        "I was the software engineer — I programmed the karaoke app and coordinated with another developer — the webcam, the bitmap tracking, Facebook Connect, and the backend that ran it in eight languages.",
      scopeNote: "A music-campaign experiment with eight of us, in 2011.",
      partnersNote: "Universal Music was the partner.",
      result:
        "In the first weeks it picked up more than 10,000 views and 1,000 shares. It ran in eight languages and more than 30 countries — the first Universal Music Germany interactive project they distributed internationally.",
      awards: null,
      press: [
        {
          quote: "eine einzigartige Aktion",
          source: "Dominic Hesse, Universal Music",
        },
      ],
      visual: { kind: "image", src: "media/jessie-j.jpg?v=2" },
    },
    {
      id: "notruf",
      name: "Notruf Deutschland",
      org: "honig",
      type: "hired",
      roles: ["tpm"],
      kind: "web",
      outcome: "Web platform with MyVideo, Medienboard funded",
      card: {"impact": "The interactive page went viral with hundreds of thousands of views.", "did": "I programmed the interactive player: the viewer’s photo composited live into the episodes, Facebook import, and face detection so only single-face photos were used.", "story": "An interactive drama about how reality TV manipulates people, made for MyVideo with Medienboard funding. Seven five-minute episodes."},
      years: "2010–2011",
      yearStart: 2010,
      yearSort: 2011,
      scope: "mid",
      partners: ["MyVideo", "Medienboard"],
      team: "8",
      story:
        "Notruf Deutschland is an interactive drama told across multiple platforms, which aims to provoke a public debate around the subject of reality TV. It reveals how reality shows actually work: framing the participants, manipulating content and deceiving the viewers. At its core is a scripted reality show, which gradually exceeds all moral and social conventions.\n\nIt blends reality and fiction in a puzzle the audience is invited to unravel: discover backstage material of the show, discuss the implications of such a format and eventually take action to stop it. Seven episodes of five minutes.",
      responsibilities:
        "I was the software engineer — I programmed the interactive player — live compositing of the viewer’s photo at preset timecodes, Facebook photo import, and a face-recognition step so only pictures with one face were used.",
      scopeNote: "An experimental web series with eight of us, from 2010 to 2011.",
      partnersNote: "We made this for MyVideo, with funding from Medienboard.",
      result: null,
      awards: "The interactive page went viral with hundreds of thousands of views.",
      awardTags: null,
      visual: { kind: "video", src: "media/notruf.mp4?v=2", poster: "media/notruf.jpg?v=2" },
    },
  ],
};
