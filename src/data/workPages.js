// The /work index: one skill per row, each backed by a real project.
export const workPages = [
  {
    path: "/visual-design",
    skill: "Frontend leadership",
    title: "Scenario Planning",
    summary: "Leading the frontend of Smartsheet’s tool for testing a plan before committing to it.",
  },
  {
    path: "/work/component-library",
    skill: "Component architecture and standards",
    title: "Component libraries",
    summary: "Taking a design from Figma to Storybook to production, and improving the shared library along the way.",
  },
  {
    path: "/work/timeline-filtering",
    skill: "Cross-functional technical design",
    title: "Timeline filtering",
    summary: "Turning a customer request into a technical plan, and coordinating it across three teams.",
  },
  {
    path: "/work/capacity-grid",
    skill: "Performance and production issues",
    title: "A faster capacity grid",
    summary: "Finding out why a grid lagged on large plans, and fixing it without a rewrite.",
  },
  {
    path: "/work/mentoring",
    skill: "Mentoring and technical guidance",
    title: "Teaching the workflow",
    summary: "Code review, written guidelines and hands-on training that keep going without me.",
  },
  {
    path: "/work/compare-scenarios",
    skill: "Customer advocacy",
    title: "Numbers people can trust",
    summary: "Choosing a brief wait over a wrong number in the view customers decide from.",
  },
  {
    path: "/work/release-checks",
    skill: "Tooling and automation",
    title: "Checks on every release",
    summary: "A test that uses the product like a customer, run by the teams whose changes could break it.",
  },
];

export const findWorkPage = (path) => workPages.find((page) => page.path === path);
