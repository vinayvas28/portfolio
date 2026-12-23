// All site copy lives here. Edit text without touching components.
// Rule: no invented numbers, employers, clients or links. Placeholders start with "TODO".

export const profile = {
  name: "Vinay Vasishth",
  role: "Customer Success Engineer",
  location: "Noida, India",
  tagline:
    "I investigate production failures from logs, separate bot-side from user-side causes, and escalate with evidence. I build automations that business teams actually trust.",
  intro:
    "Under 2 years building and debugging full-stack and automation systems for internal Finance and HR users across Romania, Germany, Poland, South Korea and the US.",
  interests: "Also interested in cybersecurity and risk.",
  resumeUrl: `resume.pdf?v=${__BUILD_ID__}`, // file lives in public/resume.pdf
  email: "vinayvas28@gmail.com",
  linkedin: "https://www.linkedin.com/in/vinay-vasishth-a6135433b",
  github: "https://github.com/vinayvas28",
};

// Hero animation: one incident, start to finish.
export const traceCaption = "How I work a production failure, step by step.";
export const trace = [
  { code: "ERR", text: "Orchestrator job faulted. Retry did not recover it." },
  { code: "LOG", text: "Compare first error with post-retry error." },
  { code: "RCA", text: "Classify: bot-side or user-side." },
  { code: "FIX", text: "Raise incident, fix, verify in debug mode." },
];

// Pixel-art scene above Contact.
export const pixelScene = {
  alt: "Pixel-art animation: at 3 a.m., a person at a desk sees an error in the logs and fixes it, while a cat sits beside the monitor.",
};

export const sections = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "ai", label: "AI" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

// Role attribution matches public/resume.pdf.
export const experience = [
  {
    title: "Associate Engineer, Automation",
    team: "RPA Center of Excellence",
    company: "MKS Instruments",
    place: "Gurugram",
    dates: "Jan 2026 – Sep 2026",
    bullets: [
      "Automated Oracle ERP credit hold release, a twice-daily manual task, with Power Automate Cloud and Desktop.",
      "Sole developer for Romania VAT filing (ANAF D390/D394): a monthly task of 300+ manual entries now runs unattended in minutes.",
      "Built a Power Apps interface over AI Builder invoice extraction, used daily by a team of four, and checked its output against the source PDF.",
      "Ran walkthroughs and wrote process design documents (PDDs) for Credit Hold Release and other automations.",
    ],
  },
  {
    title: "Graduate Intern, SAP Training and RPA & Automation",
    team: "",
    company: "MKS Instruments",
    place: "Gurugram",
    dates: "Aug 2025 – Jan 2026",
    bullets: [
      "Monitored UiPath Orchestrator production runs (10–12 failures a day, most recovered by retry logic) and separated bot-side from user-side causes using the logs.",
      "Raised ServiceNow incidents with evidence, coordinated fixes across time zones, and verified each fix in debug mode.",
      "Covered off-hours support for global stakeholders, including incidents raised until 3 a.m.",
      "Launched the birthday and work-anniversary email program, personalised from HR data, reaching 500+ employees.",
    ],
  },
  {
    title: "Graduate Intern, Full Stack Developer",
    team: "",
    company: "MKS Instruments",
    place: "Gurugram",
    dates: "Jan 2025 – Jul 2025",
    bullets: [
      "Built Creativity Corner, an org-wide idea platform: React, Node.js/Express REST APIs on SQL Server, Microsoft sign-in with role-based access.",
      "Dockerised the app, pushed to Azure Container Registry and deployed on Azure.",
      "Added Edit and Delete with a confirmation step after user feedback.",
    ],
  },
];

export type CaseStudy = {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  tags: string[];
  problem: string;
  built: string;
  failsSafe: string;
  outcome: string;
  pipeline: string[];
  debug?: { failed: string; found: string; recovers: string };
};

export const caseStudies: CaseStudy[] = [
  {
    id: "credit-hold",
    title: "Credit Hold Release",
    kicker: "Oracle ERP · Finance",
    summary: "A twice-daily manual task, now run by a bot from the Excel file Finance already sends.",
    tags: ["Power Automate Cloud", "Power Automate Desktop", "Oracle ERP", "Java Access Bridge"],
    problem:
      "Finance released credit holds by hand, twice a day. Each order took 1–2 minutes and 8–10 clicks. The first run had about 150–200 orders, the second 30–40.",
    built:
      "Finance emails their usual Excel file. A Power Automate Cloud flow triggers a Power Automate Desktop bot that drives Oracle through Java Access Bridge selectors, with retry and recovery. Each outcome, Released or Not Released, is written back to the file and emailed.",
    failsSafe:
      "Any error or popup sends a screenshot to support, so that order is released manually.",
    outcome:
      "Finance keeps its existing file and gets a per-order result back by email. The clicking is done by the bot.",
    pipeline: ["Excel email", "PA Cloud", "PAD bot", "Oracle ERP", "Excel result", "Email"],
    debug: {
      failed: "An Oracle popup or UI error interrupts an order.",
      found: "The bot catches it and captures a screenshot of the screen it was on.",
      recovers: "Selectors retry and recover first. If that fails, support gets the screenshot and releases the order manually.",
    },
  },
  {
    id: "vat",
    title: "Romania VAT Filing",
    kicker: "ANAF D390 / D394 · Tax",
    summary: "300+ manual entries a month, now unattended in minutes. Sole developer, end to end.",
    tags: ["UiPath", "Excel", "Adobe PDF forms"],
    problem:
      "A monthly filing task of 300+ manual entries into ANAF D390/D394 PDF forms that took several hours.",
    built:
      "I owned discovery, requirements, build and delivery. UiPath fills each Excel row into the Adobe PDF form, saves after every value, and resumes from the last filled row.",
    failsSafe:
      "Saving after every value means a crash loses nothing. Row-level status flags in Excel, plus separate business and system exception emails, separate user-side problems from bot-side ones. Tax judgement and final submission stay with the business.",
    outcome: "The task runs unattended in minutes instead of several hours.",
    pipeline: ["Excel rows", "UiPath", "PDF form", "Save per value", "Row status", "Exception email"],
    debug: {
      failed: "The bot crashes partway through a form, or a row has bad data.",
      found: "Row-level status flags show exactly which row stopped. The exception email says whether it was business or system.",
      recovers: "The bot resumes from the last filled row. Nothing already entered is lost.",
    },
  },
  {
    id: "support",
    title: "Production Support & Monitoring",
    kicker: "UiPath Orchestrator · Ops",
    summary: "10–12 failures a day. Retries catch most. I handle the rest from the logs.",
    tags: ["UiPath Orchestrator", "ServiceNow", "Log analysis", "RCA"],
    problem:
      "UiPath Orchestrator showed 10–12 failures a day. Retry logic recovered most of them. The rest needed a person.",
    built:
      "For each remaining failure I compared the first error with the post-retry error in the logs to separate bot-side from user-side causes, then raised a ServiceNow incident with that evidence.",
    failsSafe:
      "Fixes were verified in debug mode before closing. I coordinated across time zones, including off-hours support until 3 a.m.",
    outcome: "Each escalation went out with a classified cause and log evidence, not a guess.",
    pipeline: ["Job fails", "Retry", "Compare logs", "Bot or user?", "ServiceNow", "Verify fix"],
    debug: {
      failed: "A job still fails after retry logic.",
      found: "The first error and the post-retry error are compared. If they differ, the retry changed something; if they match, the cause is stable.",
      recovers: "Incident raised with evidence, fix coordinated, then verified in debug mode.",
    },
  },
  {
    id: "creativity-corner",
    title: "Creativity Corner",
    kicker: "Internal platform · Org-wide",
    summary: "Idea-submission platform with Microsoft sign-in and admin roles, deployed on Azure.",
    tags: ["React", "Node.js", "Express", "SQL Server", "Docker", "Azure"],
    problem: "The organisation needed one place to submit and track ideas.",
    built:
      "React front end, Node.js/Express REST APIs (CRUD) on SQL Server, Microsoft sign-in with role-based authorization: admins can edit or delete ideas and change status. Dockerised, pushed to Azure Container Registry and deployed on Azure.",
    failsSafe: "Edit and Delete ask for confirmation. Only admins can change another user's idea or its status.",
    outcome: "Used org-wide. Edit and Delete with confirmation were added after user feedback.",
    pipeline: ["React", "Express API", "SQL Server", "MS sign-in", "Docker", "Azure"],
    debug: {
      failed: "Users could not easily fix or remove an idea they had submitted.",
      found: "User feedback after launch.",
      recovers: "Added Edit and Delete, each behind a confirmation step.",
    },
  },
  {
    id: "invoice",
    title: "Invoice Extraction",
    kicker: "Power Apps · AI Builder",
    summary: "An interface used daily by a team of four, with a human check on what the model reads.",
    tags: ["Power Apps", "AI Builder"],
    problem: "A team of four needed PO numbers and amounts pulled from invoice PDFs.",
    built:
      "A Power Apps interface on top of AI Builder extraction. I checked extracted PO numbers and amounts against the source PDF.",
    failsSafe: "The confidence score is a cue, not proof. Values are compared with the source document.",
    outcome: "Used daily by the team. Misreads on unclear handwriting were caught at the check step.",
    pipeline: ["Invoice PDF", "AI Builder", "PO + amount", "Check vs source", "Power App"],
    debug: {
      failed: "AI Builder misread unclear handwriting.",
      found: "Compared extracted values with the source PDF instead of trusting the confidence score.",
      recovers: "Misreads are caught at the check step instead of passing through.",
    },
  },
  {
    id: "celebrations",
    title: "Birthday & Anniversary Emails",
    kicker: "HR · Microsoft Graph",
    summary: "Personalised emails from HR data, reaching 500+ employees.",
    tags: ["HR data", "Microsoft Graph API"],
    problem: "HR wanted personalised birthday and work-anniversary emails.",
    built:
      "A program that builds each email from HR data. Later I added a private post-anniversary email with a \"Post to LinkedIn\" button, using the Microsoft Graph API. Nobody asked for it.",
    failsSafe: "The LinkedIn email is private to the employee. They choose whether to post.",
    outcome: "Reached 500+ employees.",
    pipeline: ["HR data", "Personalise", "Email", "Anniversary +1", "Post to LinkedIn"],
  },
];

export const ai = {
  headline: "AI writes, Python decides.",
  principle:
    "A local model invented job requirements, so scoring moved to rule-based Python. The model only writes summaries. Its output is validated, and each claim is checked against the source or dropped.",
  jobHunter: {
    name: "Daily Job Hunter",
    blurb:
      "Built in 8 phases. Runs daily via Task Scheduler. Reads about 60 company boards through public Greenhouse, Lever and Ashby APIs, plus my Naukri alert emails. No scraping.",
    stack: ["Python", "Flask", "SQLite", "SQLAlchemy", "Playwright", "Gmail API", "Ollama"],
    flow: [
      { label: "Collect", detail: "~60 boards via public APIs + Naukri alert emails", who: "py" },
      { label: "Score", detail: "Rule-based match against my resume, with quoted evidence", who: "py" },
      { label: "Summarise", detail: "Local model writes a short summary", who: "ai" },
      { label: "Verify", detail: "Each claim checked against the source, or dropped", who: "py" },
      { label: "Email top 3", detail: "Sent to me daily", who: "py" },
      { label: "Reply APPLY", detail: "My decision, by email", who: "me" },
      { label: "Fill form", detail: "Real browser, approved answers only", who: "py" },
      { label: "Stop", detail: "Halts before Submit", who: "me" },
    ],
  },
  safeguards: [
    "Read/send-only Gmail scopes",
    "DKIM/SPF sender verification",
    "No CAPTCHA or login bypass",
    "Secrets kept out of Git and logs",
    "Audit trail of every status change",
    "Crash recovery",
  ],
  chatbot: {
    name: "Azure OpenAI Chatbot Assistant",
    stack: ["React", "Node.js", "Azure AI Foundry"],
    features: ["Chat history", "PDF summaries", "Q&A on a pre-loaded PDF", "Dark mode", "PDF export"],
  },
  fitThali: {
    name: "FitThali",
    url: "https://vinayvas28.github.io/fitthali-site/",
    blurb:
      "A fitness app for Indian kitchens, coming soon to Android. It plans a day of home food (poha, dal, roti, sabzi) to your calorie target, tracks what you eat, and guides your workouts. The whole app works offline.",
    howAI:
      "I build it with Claude from a written spec, one phase at a time, and each phase waits for my go-ahead. The meal planner itself is a fixed algorithm, not an AI call, so it runs without internet and treats diet and allergies as hard rules.",
    facts: ["150 home-style dishes", "44 workouts", "6 programmes", "131 exercises"],
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Supabase"],
  },
  tools: ["Claude", "v0", "Lovable", "Bolt", "Ollama", "AI Builder"],
};

export const skills = [
  { group: "Languages & Frontend", items: ["Python", "JavaScript", "SQL", "React"] },
  { group: "Backend & APIs", items: ["Node.js", "Express", "REST", "SQL Server", "Microsoft Graph API"] },
  { group: "Cloud & DevOps", items: ["Azure", "Docker", "Azure Container Registry", "Git/GitHub", "Azure Repos"] },
  {
    group: "Automation & Enterprise",
    items: ["UiPath (Orchestrator)", "Power Automate (Cloud + Desktop)", "Power Apps", "Oracle ERP", "SAP (foundational)", "Excel"],
  },
  {
    group: "Support & Troubleshooting",
    items: [
      "Log analysis",
      "Root-cause analysis",
      "Escalation with evidence",
      "ServiceNow",
      "ITIL 4",
      "Production monitoring",
      "Documentation",
      "User onboarding & training",
      "Requirement gathering",
    ],
  },
];

// url: paste the certificate's verify link (e.g. https://www.coursera.org/account/accomplishments/verify/...). Empty = shown without a link.
export const certifications = [
  { issuer: "Meta · Coursera", name: "Introduction to Front-End Development", url: "https://www.coursera.org/account/accomplishments/verify/BSBNVADPZVSM" },
  { issuer: "Meta · Coursera", name: "Introduction to Back-End Development", url: "https://www.coursera.org/account/accomplishments/verify/VCCHYD9JNDP5" },
  { issuer: "Coursera", name: "Generative AI for Customer Success", url: "https://coursera.org/share/891d5e2992feb60cfe2dc6610d7f27f7" },
  { issuer: "Coursera", name: "Voice of the Customer (VoC): Enhancing Experiences", url: "https://coursera.org/share/42cb5f1bd44eb651aa69930e899d1ddc" },
  { issuer: "Coursera", name: "Prompt Engineering for Generative AI: Build Better AI Prompts", url: "https://coursera.org/share/3160ea80bbbeb14298623001f521cde8" },
  { issuer: "Coursera", name: "Generative AI Essentials: From Fundamentals to Real-World Applications", url: "https://coursera.org/share/00b7ba4e76f64cd299a71b05a00eb637" },
  { issuer: "Coursera", name: "AI for Customer Experience with Chatbots and Analytics", url: "https://coursera.org/share/9bfe497891cd01cfbebbadfb89007f8d" },
  { issuer: "Coursera", name: "ITIL 4: Foundations", url: "https://coursera.org/share/07cacba55e73dbfd0efeb7fcebfff1ff" },
];

export const education = {
  degree: "B.Tech in Artificial Intelligence and Analytics",
  school: "MIT-ADT University, Pune",
  dates: "Aug 2021 – May 2025",
};

// Scripted assistant: fixed answers only, no AI model. Matched by keywords in the visitor's question.
// An entry with an empty answer is hidden until you fill it in (nothing is ever made up).
export type QA = { q: string; keywords: string[]; a: string; link?: { label: string; href: string } };

export const assistant: { intro: string; fallback: string; smallTalk: string; logUrl: string; qa: QA[] } = {
  // Reply to greetings, thanks, "ok" etc. These are never logged to Jira.
  smallTalk: "Hi! Ask me anything about Vinay's experience, skills or availability, or pick a question:",
  // Cloudflare Worker that logs unanswered questions as Jira tickets (see /worker). Empty = logging off.
  logUrl: "https://portfolio-assistant.vinayvas28.workers.dev",
  intro:
    "Hi. I answer common recruiter questions about Vinay from a fixed set of answers he wrote. No AI model, so nothing is made up. Pick a question or type your own.",
  fallback: "I don't have a written answer for that. Ask Vinay directly at vinayvas28@gmail.com, or try one of these:",
  qa: [
    {
      q: "What did you do in production support?",
      keywords: ["production", "support", "incident", "monitor", "orchestrator", "servicenow", "failure", "on-call", "oncall"],
      a: "I monitored UiPath Orchestrator runs: 10–12 failures a day, most recovered by retry logic. For the rest, I compared the first error with the post-retry error in the logs to separate bot-side from user-side causes, raised ServiceNow incidents with that evidence, coordinated fixes with users across time zones, and re-ran the automation in debug mode to verify each fix.",
      link: { label: "See the case study", href: "#work" },
    },
    {
      q: "Are you open to relocation?",
      keywords: ["relocat", "move", "relocation", "onsite", "on-site", "hybrid", "remote"],
      a: "Yes, I'm open to relocation.",
    },
    {
      q: "What is your notice period?",
      keywords: ["notice", "join", "available", "availability", "start"],
      a: "My notice period is open, so the start date is flexible.",
    },
    {
      q: "What role are you looking for?",
      keywords: ["role", "looking", "position", "seeking", "job", "cse", "customer success"],
      a: "A Customer Success Engineer role. I'm also interested in cybersecurity and risk.",
    },
    {
      q: "How much experience do you have?",
      keywords: ["experience", "years", "worked", "background", "mks", "company"],
      a: "Under 2 years at MKS Instruments, building and debugging full-stack and automation systems for internal Finance and HR users across Romania, Germany, Poland, South Korea and the US. Most recently Associate Engineer, Automation (RPA Center of Excellence), Jan–Sep 2026.",
      link: { label: "See the timeline", href: "#experience" },
    },
    {
      q: "How do you handle an escalation?",
      keywords: ["escalat", "pressure", "difficult", "urgent", "customer", "stakeholder", "time zone", "timezone", "off-hours"],
      a: "With evidence. I find the first error in the logs, check whether a retry changed it, decide bot-side or user-side, and raise the incident with that. I've covered off-hours support for global stakeholders, including raising ServiceNow incidents until 3 a.m.",
    },
    {
      q: "What's a project you owned end to end?",
      keywords: ["project", "owned", "end to end", "proud", "biggest", "vat", "built"],
      a: "Romania VAT filing (ANAF D390/D394). I was the sole developer, from discovery to delivery. A monthly task of 300+ manual entries that took several hours now runs unattended in minutes. It saves after every value so a crash loses nothing, and resumes from the last filled row.",
      link: { label: "See all case studies", href: "#work" },
    },
    {
      q: "How do you use AI?",
      keywords: ["ai", "llm", "model", "gpt", "claude", "ollama", "job hunter", "automation tool"],
      a: "AI writes, Python decides. In my Daily Job Hunter, a local model invented requirements, so scoring moved to rule-based Python. The model only writes summaries, and each claim is checked against the source or dropped.",
      link: { label: "See the AI section", href: "#ai" },
    },
    {
      q: "What's your tech stack?",
      keywords: ["stack", "skills", "tech", "language", "tools", "python", "react", "uipath", "power automate", "azure"],
      a: "Python, JavaScript, SQL and React; Node.js/Express REST APIs on SQL Server; Azure, Docker and Git; UiPath, Power Automate (Cloud and Desktop) and Power Apps; ServiceNow and ITIL 4 for support work.",
      link: { label: "See all skills", href: "#skills" },
    },
    {
      q: "What's your education?",
      keywords: ["education", "degree", "college", "university", "b.tech", "btech", "study"],
      a: "B.Tech in Artificial Intelligence and Analytics, MIT-ADT University, Pune (Aug 2021 – May 2025).",
    },
    {
      q: "Where are you based?",
      keywords: ["based", "location", "where", "city", "live", "noida"],
      a: "Noida, India.",
    },
    {
      q: "How can I contact you?",
      keywords: ["contact", "email", "reach", "resume", "cv", "linkedin", "call", "phone"],
      a: "Email vinayvas28@gmail.com or message me on LinkedIn. My resume is linked at the top of the page.",
      link: { label: "Go to contact", href: "#contact" },
    },
    {
      q: "How are unanswered questions logged?",
      keywords: ["unanswered", "questions logged", "questions are logged"],
      a: "When I have no written answer, the site sends your question to a small Cloudflare Worker. It strips links and email addresses, skips duplicates, and creates a Jira ticket with the question, your name if you gave one, the date and the page section. Vinay reviews the tickets and adds answers here.",
    },
  ],
};