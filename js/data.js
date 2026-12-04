window.goodsideData = {
  services: {
    currency: "KES",
    services: [
      {
        id: "brand-identity",
        name: "Brand identity",
        summary: "Positioning, naming, visual systems, and brand guidelines.",
        startingPrice: 480000
      },
      {
        id: "digital-experiences",
        name: "Digital experiences",
        summary: "Websites, e-commerce, creative direction, and digital products.",
        startingPrice: 650000
      },
      {
        id: "packaging-print",
        name: "Packaging & print",
        summary: "Packaging, editorial, campaigns, and the things you can hold.",
        startingPrice: 320000
      }
    ],
    packages: [
      {
        name: "Good beginnings",
        subtitle: "For a new idea finding its feet.",
        price: 320000,
        featured: false,
        features: [
          "Discovery workshop",
          "Creative direction",
          "One primary design deliverable",
          "Two feedback rounds"
        ]
      },
      {
        name: "Brand essentials",
        subtitle: "A complete identity, made to grow.",
        price: 480000,
        featured: true,
        features: [
          "Brand strategy & positioning",
          "Full visual identity system",
          "Brand guidelines",
          "Launch-ready asset suite"
        ]
      },
      {
        name: "Digital launch",
        subtitle: "A thoughtful home for your brand online.",
        price: 650000,
        featured: false,
        features: [
          "Digital strategy & sitemap",
          "Custom responsive website design",
          "Interactive prototype",
          "Developer-ready handoff"
        ]
      }
    ]
  },
  portfolio: {
    categories: [
      { id: "identity", label: "Identity" },
      { id: "digital", label: "Digital" },
      { id: "packaging", label: "Packaging" }
    ],
    projects: [
      {
        id: "kinfolk-market",
        number: "01",
        title: "Kinfolk Market",
        category: "identity",
        services: "Brand identity · Strategy",
        year: 2025,
        featured: true,
        artwork: "kin",
        kicker: "GOOD FOOD\nGOOD MOOD",
        mark: "kinfolk",
        submark: "market"
      },
      {
        id: "slow-form",
        number: "02",
        title: "Slow Form",
        category: "digital",
        services: "Digital · Art direction",
        year: 2025,
        artwork: "slow",
        kicker: "LESS, BUT\nBETTER.",
        mark: "slow form®"
      },
      {
        id: "good-day-coffee",
        number: "03",
        title: "Good Day Coffee",
        category: "packaging",
        services: "Packaging · Identity",
        year: 2024,
        artwork: "goodday",
        mark: "GOOD\nDAY",
        submark: "coffee for the\nin-between"
      },
      {
        id: "open-house",
        number: "04",
        title: "Open House",
        category: "identity",
        services: "Identity · Campaign",
        year: 2024,
        featured: true,
        artwork: "open",
        mark: "OPEN\nHOUSE",
        submark: "ROOM TO GROW / NYC"
      },
      {
        id: "field-notes",
        number: "05",
        title: "Field Notes",
        category: "digital",
        services: "Digital · Art direction",
        year: 2024,
        artwork: "field",
        mark: "field\nnotes®",
        submark: "A GROWING GUIDE\nTO GROWING THINGS"
      },
      {
        id: "sunday-supply",
        number: "06",
        title: "Sunday Supply",
        category: "packaging",
        services: "Packaging · Identity",
        year: 2023,
        artwork: "sunday",
        mark: "sunday\nsupply",
        submark: "SUN CARE, SANS WORRY"
      }
    ]
  },
  team: {
    members: [
      {
        id: "alex-rivera",
        name: "Alex Rivera",
        role: "Founder · Creative Director",
        initials: "AR",
        avatarClass: "avatar-one",
        artClass: "profile-art--alex",
        intro: "Alex started Goodside to make thoughtful design feel more human, collaborative, and useful.",
        bioHeading: "Big-picture thinker.\nPeople-first maker.",
        bio: "Alex guides the studio from the first conversation through the final details. Their work brings strategy and visual storytelling together to help good ideas find their voice.",
        focusAreas: ["Creative direction", "Brand strategy", "Visual identity", "Studio leadership"],
        artNote: "GOOD IDEAS\nSTART TOGETHER",
        featuredLabel: "Selected collaboration",
        featuredProject: "Kinfolk Market",
        featuredHref: "../portfolio.html",
        contactText: "Have a good idea? Alex would love to hear about it."
      },
      {
        id: "jordan-lee",
        name: "Jordan Lee",
        role: "Design Director",
        initials: "JL",
        avatarClass: "avatar-two",
        artClass: "profile-art--jordan",
        intro: "Jordan makes sure every detail feels intentional, from the first sketch to the finished experience.",
        bioHeading: "Curious by nature.\nPrecise by design.",
        bio: "Jordan leads design across the studio, shaping clear and distinctive visual systems. They bring a thoughtful eye, a generous process, and a love of the small things that make a brand memorable.",
        focusAreas: ["Art direction", "Design systems", "Typography", "Visual storytelling"],
        artNote: "DETAILS MAKE\nTHE DIFFERENCE",
        featuredLabel: "Selected collaboration",
        featuredProject: "Open House",
        featuredHref: "../portfolio.html",
        contactText: "Have a good idea? Jordan would love to hear about it."
      },
      {
        id: "sam-patel",
        name: "Sam Patel",
        role: "Digital Designer",
        initials: "SP",
        avatarClass: "avatar-three",
        artClass: "profile-art--sam",
        intro: "Sam builds useful, welcoming digital spaces where good brands can come to life.",
        bioHeading: "Digital with purpose.\nDetails with care.",
        bio: "Sam turns complex ideas into simple, accessible web experiences. From structure and prototypes to polished interfaces, they keep the people using the product at the center of the process.",
        focusAreas: ["Web design", "Prototyping", "Accessibility", "Interaction design"],
        artNote: "MADE FOR\nREAL PEOPLE",
        featuredLabel: "Selected collaboration",
        featuredProject: "Slow Form",
        featuredHref: "../portfolio.html",
        contactText: "Have a good idea? Sam would love to hear about it."
      },
      {
        id: "taylor-nguyen",
        name: "Taylor Nguyen",
        role: "Brand Designer",
        initials: "TN",
        avatarClass: "avatar-four",
        artClass: "profile-art--taylor",
        intro: "Taylor gives good ideas a clear point of view and a visual identity built to last.",
        bioHeading: "Good stories.\nGood visual language.",
        bio: "Taylor partners with clients to find the character at the heart of a brand. They translate that character into expressive identities, thoughtful packaging, and flexible design systems.",
        focusAreas: ["Brand identity", "Packaging", "Illustration", "Design systems"],
        artNote: "MAKE IT\nMEAN SOMETHING",
        featuredLabel: "Selected collaboration",
        featuredProject: "Good Day Coffee",
        featuredHref: "../portfolio.html",
        contactText: "Have a good idea? Taylor would love to hear about it."
      },
      {
        id: "morgan-ellis",
        name: "Morgan Ellis",
        role: "Project Manager",
        initials: "ME",
        avatarClass: "avatar-five",
        artClass: "profile-art--morgan",
        intro: "Morgan keeps the moving parts moving and makes the whole process feel a little easier.",
        bioHeading: "Calm, clear,\none step ahead.",
        bio: "Morgan brings people, plans, and deadlines together so the team can focus on doing its best work. They make space for collaboration while keeping every project clear and on track.",
        focusAreas: ["Project planning", "Client partnership", "Team coordination", "Production"],
        artNote: "GOOD PROCESS.\nBETTER OUTCOMES.",
        featuredLabel: "How Morgan helps",
        featuredProject: "From kickoff to handoff",
        featuredHref: "../services.html",
        contactText: "Have a good idea? Morgan would love to hear about it."
      },
      {
        id: "casey-brooks",
        name: "Casey Brooks",
        role: "Studio Coordinator",
        initials: "CB",
        avatarClass: "avatar-six",
        artClass: "profile-art--casey",
        intro: "Casey makes the studio a welcoming place to work, collaborate, and make good things happen.",
        bioHeading: "Thoughtful details.\nWarm welcomes.",
        bio: "Casey keeps the day-to-day running smoothly, from studio operations to making sure every guest and collaborator feels at home. They bring care and order to all the details around the work.",
        focusAreas: ["Studio operations", "Scheduling", "Team support", "Hospitality"],
        artNote: "HERE TO HELP\nTHINGS HAPPEN",
        featuredLabel: "Need a hand?",
        featuredProject: "Reach the studio",
        featuredHref: "mailto:hello@goodside.studio?subject=Hello%20Casey",
        contactText: "Have a good idea? Casey will help get you to the right person."
      }
    ]
  }
};
