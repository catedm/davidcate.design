// The /work index, in page order. Each piece backs one skill with a real
// project. `title` is the name of its page, `headline` is what the index calls
// it, and `lead` is the start of the result line, shown larger.
export const workPages = [
  {
    path: "/visual-design",
    skill: "Frontend leadership",
    company: "Smartsheet",
    title: "Scenario Planning",
    headline: "Scenario Planning, a way to test a plan before committing to it",
    lead: "Frontend lead",
    result: "from UX spec to shipped product",
    summary:
      "I led the frontend of the timeline, the capacity grid and the view that compares one plan with another.",
    tags: ["Product UI", "Synced filters", "Early access feedback"],
  },
  {
    path: "/work/agent-progress",
    skill: "Agent experience",
    company: "Smartsheet",
    title: "An agent that says what it’s doing",
    headline: "Showing people what an AI agent is doing while they wait",
    lead: "Live updates",
    result: "during a long analysis, instead of just “Analyzing”",
    summary:
      "I led this customer-facing feature, wrote the backend plan and built it with two other engineers.",
    tags: ["Agent UX", "Full-stack", "Async tasks"],
  },
  {
    path: "/work/agent-evals",
    skill: "AI evaluation",
    company: "Smartsheet",
    title: "Right answers from an AI agent",
    headline: "Making sure an AI agent gives people right answers",
    lead: "5 out of 5",
    result: "on the weakest scenarios, which cleared the agent to launch",
    summary:
      "I joined the agent team with no background in this. Within weeks I owned the tests that decided whether a new agent was ready.",
    tags: ["LLM evals", "Local test harness", "Agent launch"],
  },
  {
    path: "/work/copy-and-post",
    skill: "Startup and full-stack",
    company: "Copy and Post",
    title: "Copy and Post",
    headline: "Co-founding a product that posts to social media for real estate agents",
    lead: "Hundreds",
    result: "of posts published a week",
    summary:
      "I led the technical side: the app, the billing, an AI caption tool and the scheduler that sends each post on time.",
    tags: ["React and TypeScript", "AWS Lambda", "OpenAI", "Stripe"],
  },
  {
    path: "/work/login",
    skill: "Login and security",
    company: "Smartsheet",
    title: "Rebuilding the login",
    headline: "Moving a login out of a monolith, without loosening security",
    lead: "One flow",
    result: "from email to verification code, in its own React app",
    summary:
      "I built the interface, wrote the first API contracts and kept people’s emails out of browser storage.",
    tags: ["React and TypeScript", "API contracts", "Secure sessions", "CI/CD"],
  },
  {
    path: "/work/compare-scenarios",
    skill: "Customer advocacy",
    company: "Smartsheet",
    title: "Numbers people can trust",
    headline: "Comparing scenarios with numbers people can trust",
    lead: "1 month",
    result: "to launch, and it shipped on time",
    summary:
      "Customers decide from this view, so it waits a moment for the right number instead of showing an old one.",
    tags: ["Figma to code", "Claude Code", "Loading states"],
  },
  {
    path: "/work/mentoring",
    skill: "Mentoring and technical guidance",
    company: "Smartsheet",
    title: "Teaching the workflow",
    headline: "Teaching the workflow, so a team can do it without me",
    lead: "325",
    result: "merge requests reviewed, from 43 people across 13 repositories",
    summary:
      "I also train engineers hands-on, and wrote the guidelines for how my team tests.",
    tags: ["Code review", "Training", "Written guidelines"],
  },
  {
    path: "/work/capacity-grid",
    skill: "Performance and production issues",
    company: "Smartsheet",
    title: "A faster capacity grid",
    headline: "A faster capacity grid for large resource plans",
    lead: "18.2 to 4.3 seconds",
    result: "to fill in the visible rows, timed on one plan",
    summary:
      "Customers said the grid was laggy. I traced it to how we used the grid library, and fixed that instead of rewriting it.",
    tags: ["AG Grid", "State management", "Rendering"],
  },
  {
    path: "/work/release-checks",
    skill: "Tooling and automation",
    company: "Smartsheet",
    title: "Checks on every release",
    headline: "A test that uses the product like a customer, on every release",
    lead: "3 teams",
    result: "run it in their own pipelines",
    summary:
      "It signs in, creates a real plan and checks the page. Early on it caught a missing toolbar button.",
    tags: ["End-to-end tests", "CI", "Datadog"],
  },
  {
    path: "/work/component-library",
    skill: "Component architecture and standards",
    company: "Smartsheet and Flexera",
    title: "Component libraries",
    headline: "Component libraries, from Figma to Storybook to production",
    lead: "About 30",
    result: "components at Flexera, up from two or three",
    summary:
      "I build each piece on its own first, with its loading and disabled states, and check accessibility before it’s shared.",
    tags: ["Storybook", "Accessibility", "Design tokens"],
  },
  {
    path: "/work/timeline-filtering",
    skill: "Cross-functional technical design",
    company: "Smartsheet",
    title: "Timeline filtering",
    headline: "Timeline filtering, planned and shipped across three teams",
    lead: "3 teams",
    result: "one API contract, shipped on schedule",
    summary:
      "As tech lead I turned a customer request into a technical plan, then built the data layer in a service I’d never worked in.",
    tags: ["Tech lead", "API design", "Data layer"],
  },
];

export const findWorkPage = (path) => workPages.find((page) => page.path === path);
