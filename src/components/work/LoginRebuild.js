import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { WorkPage } from "./WorkPage";
import { ModeToggle } from "./ModeToggle";
import { DemoFrame, DemoBody, DemoStatus, DemoButton, SignInCard } from "../../styles";

// A made-up sign-in page and a made-up change to it. Nothing is sent anywhere.
const PreviewDemo = () => {
  const [version, setVersion] = useState("live");
  const [step, setStep] = useState("ready"); // ready, waiting or done
  const branch = version === "branch";
  const waiting = step === "waiting";

  useEffect(() => {
    if (!waiting) return undefined;
    const timer = setTimeout(() => setStep("done"), 2000);
    return () => clearTimeout(timer);
  }, [waiting]);

  const changeVersion = (next) => {
    setVersion(next);
    setStep("ready");
  };

  let status = "This is what everyone gets today. Press Continue.";
  if (branch) status = "Same site, with the branch’s login loaded. Press Continue.";
  if (waiting)
    status = branch
      ? "The button says it’s working, and can’t be pressed twice."
      : "Did that work? Nothing on the page has changed.";
  if (step === "done")
    status = branch
      ? "Signed in. The reviewer has tried the change, not just read it."
      : "Signed in, after two seconds of silence. Now try the branch.";

  return (
    <DemoFrame>
      <ModeToggle
        name="version"
        legend="Which login to load"
        value={version}
        onChange={changeVersion}
        options={[
          { value: "live", label: "Live version" },
          { value: "branch", label: "A branch" },
        ]}
      />
      <DemoBody>
        <SignInCard>
          <h3>Sign in</h3>
          <p>sam@example.com</p>
          <DemoButton
            type="button"
            disabled={(branch && waiting) || step === "done"}
            onClick={() => setStep("waiting")}
          >
            {step === "done" ? "Signed in" : branch && waiting ? "Signing in…" : "Continue"}
          </DemoButton>
        </SignInCard>
      </DemoBody>
      <DemoStatus role="status">{status}</DemoStatus>
    </DemoFrame>
  );
};

const LoginRebuild = () => (
  <WorkPage
    title="Rebuilding the login"
    intro="I joined Smartsheet’s identity team to rebuild the login flow. I built the interface in React and TypeScript, and the pipeline that checks every change to it."
  >
    <h2>The page everyone goes through</h2>
    <p>
      People can’t do anything in the product until they’ve signed in. So a small mistake on the login page
      can lock out a lot of people, and the code behind it has to be easy to change safely.
    </p>
    <p>
      I designed the frontend architecture from scratch and rebuilt the interface with Vite, React and
      TypeScript. The screens are made from shared parts, so a new one starts from the same layout and
      patterns. I also set the TypeScript standards for the project.
    </p>

    <h2>Review the change, not just the code</h2>
    <p>
      It’s hard to judge a login change by reading it. You want to click through it where it will really
      run.
    </p>
    <p>
      So I set up previews for branches. A reviewer could open the live site with a branch’s version of the
      login loaded, and try the change there before it was merged.
    </p>
    <PreviewDemo />
    <p className="note">A made-up login and a made-up change, to show the idea. Nothing you do here is sent.</p>

    <h2>Checks on every change</h2>
    <p>
      I also did the CI/CD work: the pipeline that builds and ships the login, and the quality checks a
      change has to pass on the way. Reviewers could spend their time on how it
      works for people, and leave the routine checks to the pipeline.
    </p>

    <h2>Handing it over</h2>
    <p>
      I was there to get the new login going, not to own it forever. I wrote the documentation and ran
      knowledge-sharing sessions, so the team could carry on without me.{" "}
      <Link to="/work/mentoring">More on how I teach and review</Link>.
    </p>
  </WorkPage>
);

export { LoginRebuild };
