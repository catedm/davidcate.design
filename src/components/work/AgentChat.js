import React, { useEffect, useState } from "react";
import { ChatSheet } from "../../styles";

// A long analysis in a chat, played on a loop. The store, the question and
// every line of it are sample data, invented for this page.
const QUESTION = "Why did returns go up last quarter?";
const UPDATES = [
  { at: 2, text: "Comparing returns with orders to see which products changed most." },
  { at: 8, text: "Checking whether one size or one supplier explains the rise." },
  { at: 14, text: "Reading the reasons customers gave for sending shoes back." },
  { at: 20, text: "Pulling the findings together." },
];
const ANSWER =
  "Most of the rise comes from one running shoe. “Too small” became the top reason after it moved to a new supplier.";

// Times are in ticks.
const TICK = 500; // ms
const ANSWER_AT = 25;
const END = 36;
const STILL = 16; // the moment shown when nothing moves: partway through the wait

export const useChatTick = (playing, wanted) => {
  const [tick, setTick] = useState(() => (wanted ? 0 : STILL));

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => setTick((t) => (t + 1) % END), TICK);
    return () => clearInterval(timer);
  }, [playing]);

  return tick;
};

const AgentChat = ({ tick, live, label }) => {
  const done = tick >= ANSWER_AT;
  // As in the real feature, each update replaces the one before it.
  const update = live ? UPDATES.filter(({ at }) => at <= tick).pop() : undefined;
  const status = update ? update.text : "Analyzing…";
  return (
    <ChatSheet role="img" aria-label={label}>
      <p className="question">{QUESTION}</p>
      {done ? (
        <p className="answer">{ANSWER}</p>
      ) : (
        <p key={status} className="update">
          {status}
        </p>
      )}
    </ChatSheet>
  );
};

export { AgentChat };
