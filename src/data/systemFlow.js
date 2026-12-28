// A generalized flow. Names and details are deliberately generic: keep internal
// service names, identifiers and unreleased features out of this file.
export const stations = [
  { id: "source", name: "Source app", detail: "where people edit" },
  { id: "events", name: "Event stream", detail: "announces changes" },
  { id: "worker", name: "Sync worker", detail: "keeps data current", support: "People directory" },
  { id: "database", name: "Database", detail: "one agreed record" },
  { id: "api", name: "API", detail: "answers questions", support: "Access checks" },
  { id: "interface", name: "Interface", detail: "what people see", support: "Component library" },
];

// Which parts of the system each stage of my career took in.
export const stages = [
  {
    when: "2016",
    name: "The page",
    lit: ["interface"],
    question: "Does this page work?",
    body: "I built landing pages and tested which ones converted. My view ended at the edge of the browser.",
  },
  {
    when: "2019",
    name: "The platform",
    lit: ["interface", "Component library"],
    question: "Will this work for every team?",
    body: "At Flexera I grew a component library from two or three parts to about 30. My decisions started landing in other people’s code.",
  },
  {
    when: "2023",
    name: "The whole feature",
    lit: ["interface", "Component library", "api", "database"],
    question: "What does this need from every layer?",
    body: "Filtering one screen in Smartsheet’s Scenario Planning meant changes in five repositories, down to the reporting engine. The hard part was agreeing on one filter model.",
  },
  {
    when: "Now",
    name: "The system",
    lit: "all",
    question: "What else moves when this changes?",
    body: "I work on a backend service and its infrastructure as well as the interface, so I can raise a risk while it is still a design conversation.",
  },
];

export const flowSteps = [
  {
    at: "source",
    label: "Edit",
    title: "Someone moves a date",
    body: "One task shifts by a week. In the app they are using, that is the whole story.",
    question: "Who else relies on this date?",
  },
  {
    at: "events",
    label: "Announce",
    title: "The change is announced",
    body: "The edit goes out as an event. Filtering at the source means we only hear about the changes we need.",
    question: "What is the least we can listen to?",
  },
  {
    at: "worker",
    label: "Check",
    title: "A worker checks the current record",
    body: "Events can arrive twice or out of order. So the worker treats one as a hint, reads the latest version, and looks up the people involved.",
    question: "What if this arrives twice, or late?",
  },
  {
    at: "database",
    label: "Save",
    title: "It is saved once, or tried again",
    body: "The task and its assignments are written together. The event is only cleared after the save succeeds, so a failure means a retry, not a lost edit.",
    question: "If this fails halfway, what do we lose?",
  },
  {
    at: "api",
    label: "Work out",
    title: "The API works out the answer",
    body: "When someone asks who is overbooked, the API spreads each assignment across working days and adds it up. Nothing is stored ahead of time, so nothing goes stale.",
    question: "Who should be able to see this, and what does it cost to ask?",
  },
  {
    at: "interface",
    label: "Answer",
    title: "The interface shows who is overbooked",
    body: "One date moved, and one person is now over capacity. Every choice before this one decides how fast and how trustworthy this screen feels.",
    question: "What do people see while it loads, or when a step is down?",
  },
];
