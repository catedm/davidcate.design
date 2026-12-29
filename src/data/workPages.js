// The /work index, in page order. Each piece backs one skill with a real
// project. `fact` is the line a visitor should remember; `wide` pieces take the
// full row and the rest sit in pairs.
export const workPages = [
  {
    path: "/visual-design",
    skill: "Frontend leadership",
    title: "Scenario Planning",
    fact: "I led the frontend, from UX spec to shipped product.",
    summary: "Smartsheet’s tool for testing a plan before committing to it.",
    wide: true,
  },
  {
    path: "/work/capacity-grid",
    skill: "Performance and production issues",
    title: "A faster capacity grid",
    fact: "Visible rows went from 18.2 seconds to 4.3.",
    summary: "Finding out why a grid lagged on large plans, and fixing it without a rewrite.",
  },
  {
    path: "/work/timeline-filtering",
    skill: "Cross-functional technical design",
    title: "Timeline filtering",
    fact: "Three teams, one API contract, shipped on schedule.",
    summary: "Turning a customer request into a technical plan, then building the unfamiliar half myself.",
  },
  {
    path: "/work/compare-scenarios",
    skill: "Customer advocacy",
    title: "Numbers people can trust",
    fact: "Launched on time, with accurate numbers.",
    summary: "Choosing a brief wait over a wrong number in the view customers decide from.",
    wide: true,
  },
  {
    path: "/work/component-library",
    skill: "Component architecture and standards",
    title: "Component libraries",
    fact: "From two or three components to about 30 at Flexera.",
    summary: "Taking designs from Figma to Storybook to production, and improving the shared library along the way.",
  },
  {
    path: "/work/release-checks",
    skill: "Tooling and automation",
    title: "Checks on every release",
    fact: "One test, running in three teams’ pipelines.",
    summary: "It uses the product like a customer, and early on it caught a missing toolbar button.",
  },
  {
    path: "/work/mentoring",
    skill: "Mentoring and technical guidance",
    title: "Teaching the workflow",
    fact: "325 merge requests reviewed, from 43 people across 13 repositories.",
    summary: "Code review, written guidelines and hands-on training that keep going without me.",
    wide: true,
  },
];

export const findWorkPage = (path) => workPages.find((page) => page.path === path);
