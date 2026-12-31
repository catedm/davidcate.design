import React, { useRef } from "react";
import { PlayToggle, useOnScreenPlay } from "./onScreenPlay";
import { AgentChat, useChatTick } from "./AgentChat";
import { Stage } from "../../styles";

const ProgressStage = () => {
  const ref = useRef(null);
  const { playing, wanted, setWanted } = useOnScreenPlay(ref);
  const tick = useChatTick(playing, wanted);
  return (
    <Stage tone="navy" shape="steps" ref={ref}>
      <AgentChat
        tick={tick}
        live
        label="Sample chat: an agent says what it is checking, one line at a time, then answers"
      />
      <PlayToggle wanted={wanted} setWanted={setWanted} label="the sample chat" />
    </Stage>
  );
};

export { ProgressStage };
