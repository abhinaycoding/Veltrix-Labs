export const siteContent = {
  hero: {
    eyebrow: "Digital Product Studio",
    headline: "We start from zero, delivering only what matters.",
    subheadline: "Custom software engineering and product design for ambitious teams.",
    ctaText: "Chat With Us",
    secondaryCtaText: "Our Work",
    ratingText: "Trusted by 40+ product teams",
    spotlightLabel: "01",
    spotlightTitle: "Design to explore.",
    partners: ["Veltrix", "NoteNook", "PayFlow", "RetailFlow", "BioPulse", "StudioB"],
  },
  vision: {
    title: "About Us",
    headline:
      "We help teams build lasting digital products through custom <span class='text-[#9A9BA0]'>software engineering, product design, QA, and consulting.</span>",
    description: "Supporting ambitious founders and product teams around the world.",
  },
  services: {
    title: "Capabilities",
    headline: "Focused on <span class='text-[#9A9BA0]'>Craft.</span>",
    items: [
      {
        title: "Product Interfaces",
        description:
          "Clear, responsive interfaces designed around real user workflows and brand identity.",
      },
      {
        title: "Web Architecture",
        description:
          "Clean frontend and API foundations built to grow with your product without slowdowns.",
      },
      {
        title: "Backend Systems",
        description:
          "Reliable server logic and databases tuned for fast response times and steady uptime.",
      },
      {
        title: "Security & Reliability",
        description:
          "Practical authentication, data protection, and automated checks across every release.",
      },
      {
        title: "Workflow Automation",
        description:
          "Internal tools and integrations that remove manual steps and save your team hours.",
      },
      {
        title: "Design Systems",
        description:
          "Reusable component libraries and visual standards that keep your product consistent.",
      },
    ],
  },
  manifesto: {
    title: "How We Work",
    statements: [
      "QUALITY OVER VOLUME.",
      "CLEAR COMMUNICATION.",
      "BUILT FOR USERS.",
      "SHIPPED ON TIME.",
    ],
    paragraph:
      "We pair thoughtful product design with solid engineering — shipping fast, maintainable software without unnecessary complexity.",
  },
  projects: [
    {
      id: "notenook",
      title: "NoteNook",
      shortName: "NN.",
      category: "Portfolio",
      headline: "Focused note-taking, <br />\n<span class='text-[#D07332]'>reimagined.</span>",
      description:
        "NoteNook is a fast, distraction-free workspace for notes and daily tasks. We redesigned the interface and core frontend to make everyday writing effortless.",
      link: "https://notenook-app.vercel.app/",
      ctaText: "View Case Study",
      themeColor: "#C26324",
      image: "src/assets/notenook.png",
      navLinks: ["Product Design", "Frontend", "Web App"],
    },
  ],
  footer: {
    brand: "Rapun Build",
    location: {
      address1: "Remote Studio",
      address2: "Working Worldwide",
      email: "hello@rapunbuild.com",
    },
    links: [
      { label: "About", href: "/#about" },
      { label: "Works", href: "/#products" },
      { label: "Services", href: "/#services" },
      { label: "Contact", href: "/contact" },
    ],
  },
  testimonials: {
    title: "Client Notes",
    headline: "Words from <span class='text-[#9A9BA0]'>our partners.</span>",
    description: "Feedback from founders and engineering leaders we have built with.",
    items: [
      {
        id: 1,
        name: "Arjun Mehta",
        role: "Founder, PayFlow (Mumbai)",
        content:
          "Rapun Build rebuilt our core checkout flow in three weeks. Page load times dropped by half and conversions improved immediately.",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
      },
      {
        id: 2,
        name: "Priya Sharma",
        role: "CTO, RetailFlow (Bangalore)",
        content:
          "We went through our busiest seasonal launch with zero downtime and clean handoff documentation for our internal engineers.",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
      },
      {
        id: 3,
        name: "Vikram Iyer",
        role: "CEO, FieldGrid (Chennai)",
        content:
          "Rare to find a studio that understands both clean UI and backend trade-offs. Every weekly milestone landed on schedule.",
        avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60",
      },
      {
        id: 4,
        name: "Ananya Gupta",
        role: "Head of Product, EduScale (Delhi)",
        content:
          "Our users noticed the difference on day one. Support tickets around navigation dropped sharply after the redesign.",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&h=100&auto=format&fit=crop",
      },
      {
        id: 5,
        name: "Rohan Deshmukh",
        role: "Managing Director, AutoTech (Pune)",
        content:
          "They simplified our messy supplier portal into a tool our operations team actually enjoys opening every morning.",
        avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60",
      },
      {
        id: 6,
        name: "Sneha Reddy",
        role: "CTO, BioPulse (Hyderabad)",
        content:
          "Clean code, zero fluff, and honest estimates. We still reach out to them whenever we ship a major release.",
        avatar: "https://images.unsplash.com/photo-1701615004837-40d8573b6652?q=80&w=200",
      },
    ],
  },
}
