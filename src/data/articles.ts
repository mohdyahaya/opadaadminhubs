export interface Article {
  slug: string;
  category: string;
  categoryColor: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  initials: string;
  color: string;
  body: Section[];
}

interface Section {
  type: "paragraph" | "heading" | "subheading" | "bullets" | "callout";
  content?: string;
  items?: string[];
}

const articles: Article[] = [
  {
    slug: "5-signs-your-business-needs-an-admin-assistant",
    category: "Productivity",
    categoryColor: "bg-blue-50 text-blue-700",
    title: "5 Signs Your Business Needs an Administrative Assistant (But You Haven't Hired One Yet)",
    excerpt:
      "If you're spending more than two hours a day on emails, scheduling, and paperwork, your business is quietly losing money. Here's how to spot the tipping point — and what to do about it.",
    readTime: "4 min read",
    date: "May 12, 2026",
    author: "Mohammed Yahaya",
    authorRole: "Managing Director",
    initials: "MY",
    color: "bg-primary",
    body: [
      {
        type: "paragraph",
        content:
          "Running a small or medium-sized business in Nigeria means wearing many hats. At first, managing your own calendar, writing your own letters, and chasing your own invoices feels empowering. But at some point, those same tasks stop being necessary and start being expensive — expensive in the most precious currency you have: time.",
      },
      {
        type: "paragraph",
        content:
          "The tricky part is that most business owners don't realise how much they're losing until they start tracking it. Here are five signs that the tipping point has already passed.",
      },
      {
        type: "heading",
        content: "1. Your inbox has become a second job",
      },
      {
        type: "paragraph",
        content:
          "If you find yourself spending 90 minutes or more every morning just triaging emails — sorting, flagging, replying to routine enquiries — you have an administrative problem, not a communication one. A skilled admin assistant can handle first-line correspondence, filter what truly needs you, and draft standard responses on your behalf. You only ever see what requires your specific expertise or authority.",
      },
      {
        type: "heading",
        content: "2. You've missed a meeting or a deadline in the last 30 days",
      },
      {
        type: "paragraph",
        content:
          "One missed meeting is inconvenient. Two is a pattern. When your scheduling lives in your head, conflicts are inevitable. A dedicated assistant manages your diary proactively — confirming appointments, sending reminders to all parties, blocking travel time, and flagging clashes before they become emergencies.",
      },
      {
        type: "heading",
        content: "3. Your filing system is \"I'll remember where that is\"",
      },
      {
        type: "paragraph",
        content:
          "Contracts tucked in a WhatsApp chat. Invoices spread across three email accounts. Registration documents somewhere on your laptop. This is not a system — it is a liability. When an auditor, a client, or a regulator asks for a document and it takes you four hours to find it, the administrative cost shows up immediately.",
      },
      {
        type: "heading",
        content: "4. You're personally handling tasks you could teach someone in an hour",
      },
      {
        type: "paragraph",
        content:
          "Bank runs. Printing and scanning. Following up on payment. Preparing routine reports. If a task can be documented and delegated, it should be. Your value to your business lies in decisions only you can make — strategy, relationships, vision. Every hour you spend on routine process work is an hour not spent on those things.",
      },
      {
        type: "heading",
        content: "5. You feel like you're always behind",
      },
      {
        type: "paragraph",
        content:
          "This one is subtle but important. A persistent feeling of being behind — of unread messages, unanswered calls, half-finished tasks — is often a symptom of administrative overload rather than a time management failure. Adding more discipline to a broken system doesn't fix the system.",
      },
      {
        type: "callout",
        content:
          "If three or more of these signs are familiar, it is worth calculating what a single hour of your time is worth, then multiplying that by the number of hours per week you spend on tasks you could hand off. For most business owners in Abuja, the number is humbling.",
      },
      {
        type: "paragraph",
        content:
          "At Opada Admin Hubs, we offer flexible administrative support packages starting at plans that fit growing businesses — no long-term contracts, no HR overhead, just a professional who makes your operations run smoothly. Book a free consultation and let's talk through what makes sense for your business.",
      },
    ],
  },
  {
    slug: "how-abuja-smes-cut-overhead-costs-by-outsourcing-admin",
    category: "Operations",
    categoryColor: "bg-emerald-50 text-emerald-700",
    title: "How Abuja SMEs Are Cutting Overhead Costs by Outsourcing Their Admin",
    excerpt:
      "Full-time hires come with salary, benefits, PAYE, and office overheads. Discover why more Nigerian business owners are switching to outsourced admin — and what they're saving.",
    readTime: "5 min read",
    date: "Apr 28, 2026",
    author: "Rabi Garba Tumba",
    authorRole: "HR Manager",
    initials: "RG",
    color: "bg-violet-600",
    body: [
      {
        type: "paragraph",
        content:
          "A few years ago, outsourcing administrative work was seen as something only large corporations did — something complicated, expensive, or impersonal. That perception has shifted dramatically. Today, some of the most efficiently run SMEs in Abuja don't employ a single full-time administrator. They outsource the function entirely, and they're better for it.",
      },
      {
        type: "heading",
        content: "What does a full-time hire actually cost?",
      },
      {
        type: "paragraph",
        content:
          "When business owners think about hiring an in-house admin, they tend to focus on the salary figure. But the true cost of employment is considerably higher. Consider what comes alongside that salary:",
      },
      {
        type: "bullets",
        items: [
          "PAYE contributions and NHF deductions",
          "Pension fund contributions (employer share)",
          "Annual leave, sick leave, and public holiday pay",
          "13th-month pay and end-of-year bonuses (industry norm)",
          "Office space, desk, computer, and internet",
          "Onboarding time, HR management, and termination risk",
          "Periods of underutilisation — slow weeks when you're still paying full salary",
        ],
      },
      {
        type: "paragraph",
        content:
          "For most SMEs in Abuja, the all-in cost of a competent in-house admin assistant runs between ₦90,000 and ₦180,000 per month, depending on experience and role scope. And that figure assumes everything goes smoothly.",
      },
      {
        type: "heading",
        content: "What outsourcing actually looks like",
      },
      {
        type: "paragraph",
        content:
          "Outsourcing admin doesn't mean sending your work to a call centre in another city. At Opada Admin Hubs, our clients get a named, accountable professional who becomes familiar with their business, their preferences, and their calendar. The difference from a full-time employee is in the contract structure — not in the quality of service.",
      },
      {
        type: "paragraph",
        content:
          "A typical engagement looks like this: you choose a plan that matches your volume of work, onboard your assistant with a brief on your operations and communication style, and then stop thinking about admin. Your assistant handles correspondence, diary management, document preparation, vendor follow-ups, and reporting — and you're billed a flat monthly fee with no surprises.",
      },
      {
        type: "heading",
        content: "The numbers that matter",
      },
      {
        type: "paragraph",
        content:
          "Our clients consistently report savings of 35–55% on their previous administrative costs when switching from in-house to outsourced admin. Beyond the direct cost savings, they also report something harder to quantify but equally valuable: clarity. When admin is handled professionally and consistently, decisions get made faster, documents are always findable, and the business simply runs better.",
      },
      {
        type: "callout",
        content:
          "The question isn't whether you can afford to outsource your admin. For most Abuja SMEs, the real question is whether you can afford not to.",
      },
      {
        type: "paragraph",
        content:
          "Ready to see what the numbers look like for your specific business? Book a free 30-minute consultation with our team. We'll walk you through a cost comparison based on your current setup and show you exactly where Opada Admin Hubs fits.",
      },
    ],
  },
  {
    slug: "the-ceos-guide-to-delegating-without-losing-control",
    category: "Growth",
    categoryColor: "bg-amber-50 text-amber-700",
    title: "The CEO's Guide to Delegating Without Losing Control",
    excerpt:
      "Delegation doesn't mean disappearing. The most effective executives delegate precisely — they define what to hand off, who to hand it to, and how to stay informed without micromanaging.",
    readTime: "6 min read",
    date: "Apr 10, 2026",
    author: "Mohammed Yahaya",
    authorRole: "Managing Director",
    initials: "MY",
    color: "bg-primary",
    body: [
      {
        type: "paragraph",
        content:
          "There is a version of delegation that goes wrong and a version that transforms a business. The version that goes wrong looks like this: the CEO, overwhelmed, hands something off without adequate context, the person receiving the task does it incorrectly or incompletely, the CEO fixes it themselves, and concludes that \"it's just easier to do it myself.\" The cycle repeats.",
      },
      {
        type: "paragraph",
        content:
          "The version that works looks entirely different. Here is what it actually requires.",
      },
      {
        type: "heading",
        content: "Principle 1: Delegate outcomes, not tasks",
      },
      {
        type: "paragraph",
        content:
          "When you delegate a task — \"send this email\", \"file these documents\", \"prepare this report\" — you are creating a dependency. When you delegate an outcome — \"I need our client correspondence managed so nothing falls through the cracks\", \"I need our filing system to be queryable within 30 seconds\" — you are creating a capability.",
      },
      {
        type: "paragraph",
        content:
          "Outcome-based delegation gives the person you're working with the context they need to make good decisions in your absence. It also surfaces their competence or gaps quickly, because you see whether they can figure out how to achieve the outcome — not just follow a set of steps.",
      },
      {
        type: "heading",
        content: "Principle 2: Define the handoff fully, once",
      },
      {
        type: "paragraph",
        content:
          "The most common reason delegation fails is an incomplete handoff. The delegator assumes shared context that doesn't exist. A proper handoff covers:",
      },
      {
        type: "bullets",
        items: [
          "What the desired end state looks like",
          "What resources, access, and authority they have",
          "What decisions they can make independently vs. what requires your input",
          "How and when to update you on progress",
          "What \"done\" looks like and how you'll know",
        ],
      },
      {
        type: "paragraph",
        content:
          "Spending 20 minutes on a thorough handoff saves hours of back-and-forth later. It also respects the time and intelligence of the person you're working with.",
      },
      {
        type: "heading",
        content: "Principle 3: Create a reporting rhythm, not a surveillance system",
      },
      {
        type: "paragraph",
        content:
          "The fear of losing control leads many executives to check in constantly — which is exhausting for everyone and signals distrust. The alternative is a structured reporting rhythm: a weekly or bi-weekly brief that tells you what was completed, what is in progress, what is blocked, and what decisions are needed from you.",
      },
      {
        type: "paragraph",
        content:
          "When this system is working, you don't need to ask \"where are we on X?\" because the answer arrives before you think to ask. Your only job is to consume the brief and make the decisions flagged for you.",
      },
      {
        type: "heading",
        content: "Principle 4: Match the task to the person's actual capability",
      },
      {
        type: "paragraph",
        content:
          "Effective delegation requires honest assessment. Not every task can be handed to every person. The skill is in knowing what someone can do today, what they can do with guidance, and what requires someone else entirely. A good administrative partner is invaluable here — someone experienced in business operations who can take on significant complexity without needing their hand held.",
      },
      {
        type: "callout",
        content:
          "Delegation is not about trusting blindly. It is about building systems and relationships where trust becomes the natural outcome of consistent, clear, accountable work.",
      },
      {
        type: "heading",
        content: "Where to start",
      },
      {
        type: "paragraph",
        content:
          "If you haven't delegated much before, start with administrative functions. They are high-frequency, well-defined, and don't require the judgement that your core business decisions do. Administrative work is also where the volume of delegation is highest — which means you'll build the muscle quickly.",
      },
      {
        type: "paragraph",
        content:
          "At Opada Admin Hubs, we work with business owners to define the handoff properly from day one. Book a consultation and let us show you what a well-structured delegation relationship looks like in practice.",
      },
    ],
  },
];

export default articles;
