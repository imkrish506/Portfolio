/** EDIT THIS FILE to update your public portfolio. No layout changes required. */
export type Skill = { title: string; category: string; icon: string; description: string };
export type Photo = { src: string; alt: string; caption: string; width: number; height: number };

export const portfolio = {
  name: "Kriish Mehta",
  shortName: "Kriish",
  tagline: "The GenZ pushed in the Grownup World",
  role: "Business Analyst",
  location: "Ahmedabad, India",
  email: "", // Add your real email address here before publishing.
  linkedin: "https://www.linkedin.com/in/kriishhmehta/",
  timezone: "Asia/Kolkata",
  heroLine: ["People.", "Problems.", "Products."],
  intro: "Hey, I'm Kriish. I help people turn messy ideas into clear, buildable products while keeping the human part intact.",
  manifesto: "I didn't set out to become a Business Analyst. I just kept following the questions that interested me most.",
  photos: {
    hero: { src: "/images/hero-kriish.webp", alt: "Kriish smiling in a striped shirt, resting his hand beside his face", caption: "FRAME 001 / THE PERSON BEHIND THE WORK", width: 900, height: 1200 },
    archive: { src: "/images/archive-kriish.webp", alt: "Kriish in a black jacket, photographed in a monochrome portrait", caption: "PERSONAL ARCHIVE / IN BETWEEN CHAPTERS", width: 840, height: 1120 },
    personal: { src: "/images/personal-kriish.webp", alt: "Kriish smiling in a maroon shirt in a candid personal photograph", caption: "OFF THE CLOCK / A PERSONAL MOMENT", width: 720, height: 910 },
    originalPlan: { src: "/images/original-plan-kriish.webp", alt: "AI-generated editorial portrait of Kriish for the original plan chapter", caption: "FIG 01 / THE ORIGINAL PLAN", width: 1010, height: 1147 },
    connect: { src: "/images/connect-kriish.webp", alt: "Kriish smiling in a striped shirt at a cafe", caption: "END FRAME / SAY HELLO", width: 840, height: 1120 },
  } satisfies Record<string, Photo>,
  chapters: [
    {
      number: "01", era: "2020 - 2026 / THE BEGINNING", title: "Embarking on the journey.", subtitle: "The safe choice. The unexpected questions.",
      paragraphs: ["Like a lot of us, I chose computer engineering because it felt like the sensible thing to do. I finished my diploma with First Distinction and went on to study BTech. On paper, the path seemed pretty clear: learn to code, get a developer job, repeat.", "But somewhere between classrooms and assignments, I found myself more interested in why we were building something than in the code itself. I didn't know what to call that curiosity yet. I just knew I wanted to understand the person on the other side of the screen."],
      quote: "Why are we building this?", visual: "education",
    },
    {
      number: "02", era: "2024 - 2026 / THE PLOT TWIST", title: "Sales wasn't the plan.", subtitle: "Turns out, people were the best part.",
      paragraphs: ["My first job wasn't in development. I was in business development, making calls, meeting clients and pitching services. It was intimidating at first. It also taught me more about listening than any lecture could.", "A client would say, ‘We need an app.’ A few questions later, we'd be talking about why customers kept leaving. I started to enjoy that moment when a vague request turned into a real problem worth solving. After working in sales and project coordination for about a year and a half, I wanted to get closer to the things we were actually building."],
      quote: "What people ask for isn't always what they need.", visual: "conversation",
    },
    {
      number: "03", era: "2026 - NOW / THE TURNING POINT", title: "I became the translator.", subtitle: "Business on one side. Technology on the other.",
      paragraphs: ["Business Analysis gave me the middle ground I was looking for. I get to stay close to people while helping a team turn conversations into something that works.", "I listen, ask the uncomfortable questions, document requirements, work through the details with developers and test the result before it reaches the client. I like finding the little gaps early, when they're still easy to fix."],
      quote: "Clarity is a feature, too.", visual: "portrait",
    },
    {
      number: "04", era: "PRESENT DAY / THE WORK", title: "Bridging business, technology and execution.", subtitle: "From complex requirements to real-world software.",
      paragraphs: ["As a Business Analyst in Australian education technology, I am building a deep understanding of how Registered Training Organisations (RTOs) operate — from government regulatory requirements and organisational hierarchies to the processes that shape a student's journey.", "I take responsibility for the end-to-end delivery of a project spanning Student Management Systems (SMS) and Learning Management Systems (LMS). My role connects business requirements, development coordination, system integrations and quality assurance, with a focus on solutions that work for the people using them."],
      quote: "Understand the problem. Connect the systems. Deliver the right solution.", visual: "workflow",
    },
    {
      number: "05", era: "ONGOING / THE NEXT CHAPTER", title: "Still figuring it out.", subtitle: "And genuinely enjoying the process.",
      paragraphs: ["I'm still learning. Along the way, I've picked up certifications in project coordination, back-end development, generative AI and data analysis. I'm not chasing a future where I spend all day coding. I want to understand both languages well enough to bring the right people and ideas together.", "I'm also learning how to build better relationships. Good conversations, a little curiosity and a willingness to keep showing up can take you surprisingly far."],
      quote: "Stay curious. Stay human.", visual: "personal",
    },
  ],
  currentWork: {
    role: "Business Analyst",
    domain: "Australian education technology",
    pillars: [
      { number: "01", label: "DOMAIN & REQUIREMENTS", icon: "book", title: "Business & domain analysis", description: "Understand RTO operations, Australian vocational education regulatory frameworks, stakeholder needs and organisational hierarchies; translate these into clear business and functional requirements.", tags: ["RTO workflows", "Regulatory context", "Requirements"] },
      { number: "02", label: "PROJECT OWNERSHIP", icon: "layers", title: "End-to-end project delivery", description: "Coordinate an SMS and LMS project from discovery and documentation through development, testing and implementation. Use project management tools to track progress, priorities and delivery dependencies.", tags: ["SMS / LMS", "Monday.com", "Zoho"] },
      { number: "03", label: "SYSTEMS THINKING", icon: "network", title: "Systems & API integrations", description: "Analyse how business processes, system hierarchies, data flows and API integration requirements fit together, helping technical teams deliver connected, consistent workflows.", tags: ["APIs", "Data flows", "Process mapping"] },
      { number: "04", label: "QUALITY & ACCEPTANCE", icon: "check", title: "Test cases & UAT", description: "Document functional test cases, conduct User Acceptance Testing (UAT), identify gaps and defects, and validate software against agreed requirements before delivery.", tags: ["Test documentation", "UAT", "Defect tracking"] },
    ],
    lifecycle: ["Discover", "Define", "Coordinate", "Validate", "Deliver"],
  },
  skills: [
    { title: "Prompt Engineering", category: "AI & PRODUCTIVITY", icon: "spark", description: "Structuring prompts, refining outputs and exploring practical ways AI can support analysis, documentation and testing." },
    { title: "Power BI & Data Storytelling", category: "DATA & INSIGHTS", icon: "chart", description: "Working with data visualisation and dashboards to communicate information in a more understandable way." },
    { title: "Business & Technical Documentation", category: "BUSINESS ANALYSIS", icon: "file", description: "Translating discussions into clear requirements, process notes and documentation that teams can use." },
    { title: "Test Case & QA Documentation", category: "QUALITY ASSURANCE", icon: "check", description: "Preparing test scenarios, tracking defects and helping verify that a feature meets the agreed requirements." },
    { title: "Project Management Tools", category: "DELIVERY", icon: "layers", description: "Familiarity with Monday.com and Zoho for task tracking, coordination and project visibility." },
    { title: "EdTech Domain Knowledge", category: "DOMAIN KNOWLEDGE", icon: "book", description: "Understanding student journeys, education operations and workflows within the Australian college software context." },
    { title: "Procurement Domain Knowledge", category: "DOMAIN KNOWLEDGE", icon: "box", description: "Understanding the fundamentals of procurement workflows, requirements and approval processes." },
    { title: "HRMS Domain Knowledge", category: "DOMAIN KNOWLEDGE", icon: "people", description: "Familiarity with human resource management systems and the business processes they support." },
    { title: "Git & Version Control", category: "TECHNICAL FOUNDATIONS", icon: "git", description: "Familiarity with version-control concepts to communicate more effectively with development teams." },
    { title: "UML & Process Design", category: "SYSTEM THINKING", icon: "flow", description: "Representing processes, system behaviour and relationships through diagrams to make requirements easier to understand." },
    { title: "Cross-Functional Collaboration", category: "PEOPLE & DELIVERY", icon: "people", description: "Connecting stakeholders, developers and project teams so everyone works toward the same outcome." },
    { title: "Strategic Networking & Relationship Building", category: "PEOPLE & GROWTH", icon: "network", description: "Turning professional connections into meaningful, long-term relationships built on curiosity, trust and mutual value." },
    { title: "Requirements Elicitation", category: "BUSINESS ANALYSIS", icon: "search", description: "Asking questions, understanding needs and agreeing on what a solution must achieve before work begins." },
    { title: "Stakeholder Communication", category: "PEOPLE & DELIVERY", icon: "chat", description: "Making technical discussions clear, setting expectations and keeping people aligned through a project." },
  ] satisfies Skill[],
  translator: [
    { client: "We need an app.", team: "Make rebooking easier so fewer customers drop off." },
    { client: "Make it faster.", team: "Agree on a measurable load-time target and test against it." },
    { client: "Just add a small button.", team: "Map the affected screens, approval steps and acceptance criteria before building." },
  ],
  process: [
    { title: "Listen", detail: "Understand the real problem." },
    { title: "Define", detail: "Make requirements clear and agree on scope." },
    { title: "Translate", detail: "Bring business and development together." },
    { title: "Track", detail: "Keep work and decisions visible." },
    { title: "Test", detail: "Check that the solution does what it should." },
  ],
  experience: [
    { date: "APR 2026 - NOW", role: "Business Analyst", company: "EdTech company / Australian education sector", detail: "Connecting business requirements, student journeys and development teams." },
    { date: "APR 2025 - MAR 2026", role: "Business Development Executive & Project Coordinator", company: "MultiQoS / Ahmedabad", detail: "Client conversations, service proposals and project coordination." },
    { date: "OCT 2024 - MAR 2025", role: "Business Development Associate", company: "Technman Consulting / Ahmedabad", detail: "The first chapter: learning to listen, pitch and earn trust." },
  ],
  education: [
    { date: "2023 - 2026", title: "BTech, Computer Engineering", institution: "LJ University", note: "" },
    { date: "2020 - 2023", title: "Diploma, Computer Engineering", institution: "AVPTI", note: "" },
  ],
  certifications: [
    { title: "Google Certified Project Coordinator", issuer: "Google", year: "" },
    { title: "Back-End Development with .NET", issuer: "Microsoft", year: "2026" },
    { title: "Building Generative AI Powered Applications", issuer: "Coursera", year: "2025" },
    { title: "Exploratory Data Analysis for Machine Learning", issuer: "Coursera", year: "2024" },
  ],
  now: [
    { label: "BUILDING", value: "Software for the Australian education sector." },
    { label: "LEARNING", value: "How AI can make analysis and testing more useful." },
    { label: "OPEN TO", value: "Good conversations, collaborations and new perspectives." },
  ],
  connectCopy: "Everyone has a CV. Not everyone has a story. This one is mine. If you're hiring, building something, or simply figuring out your own path through tech and business, I'd love to hear from you. A good conversation is always a good start.",
  navigation: [
    { label: "Story", href: "#story" },
    { label: "What I do", href: "#work" },
    { label: "Skills", href: "#skills" },
    { label: "Connect", href: "#connect" },
  ],
};
