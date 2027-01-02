import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { WorkPage } from "./WorkPage";
import { ModeToggle } from "./ModeToggle";
import { DemoFrame, DemoBody, DemoStatus, DemoButton, StageList, SignInCard } from "../../styles";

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

  let status = "This is the version in use today. Press Continue.";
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

// What a script running on the page could read, for each way of remembering who
// is signing in. Sample data.
const STORES = {
  browser: {
    email: "sam@example.com",
    status: "The refresh works, but any script that gets onto the page can read the email.",
  },
  cookie: {
    email: "Not visible",
    status: "The refresh works, and only the server can read the email.",
  },
};

const StorageDemo = () => {
  const [store, setStore] = useState("browser");
  const { email, status } = STORES[store];
  return (
    <DemoFrame>
      <ModeToggle
        name="store"
        legend="Where the email is kept between steps"
        value={store}
        onChange={setStore}
        options={[
          { value: "browser", label: "Browser storage" },
          { value: "cookie", label: "Encrypted cookie" },
        ]}
      />
      <DemoBody>
        <h3>What a script on the page can read</h3>
        <StageList>
          <li data-result={store === "browser" ? "Failed" : "Passed"}>
            <span>Email</span>
            <strong>{email}</strong>
          </li>
          <li>
            <span>Preferred way to sign in</span>
            <strong>Google</strong>
          </li>
        </StageList>
      </DemoBody>
      <DemoStatus role="status">{status}</DemoStatus>
    </DemoFrame>
  );
};

const LoginRebuild = () => (
  <WorkPage
    title="Rebuilding the login"
    intro="I joined Smartsheet’s identity team to help move the login out of an older system and into its own React app. I built the interface, wrote the first API contracts and set up the checks on each change."
  >
    <h2>Out of the monolith</h2>
    <p>
      The old login was part of a large system that built each page on the server. Trying a new design or
      adding a way to sign in meant waiting for that whole system to release.
    </p>
    <p>
      The plan was to split it. The screens would become a separate app with a small service behind it, and
      the older system would still be the only place that checks a password.
    </p>
    <p>
      I turned a basic Vite project into a React and TypeScript app with a screen for each step: enter an
      email, choose how to sign in, then enter a code. The app is static files, so opening or refreshing any
      screen but the first would normally give a “not found” error. I worked through the hosting setup so
      every address loads the app.
    </p>

    <h2>What the browser gets to remember</h2>
    <p>
      I wrote the first API contracts between the browser, the new service and the older system. They
      settled what each side is allowed to know.
    </p>
    <p>
      One bug put that to the test. Refreshing the second step failed, because the browser no longer had the
      email to send. Saving it in browser storage would have been the quick fix. I ruled that out, since any
      script on the page can read it, and pushed for the server to read it from an encrypted cookie instead.
      Browser storage is only for harmless hints, like someone’s preferred way to sign in.
    </p>
    <StorageDemo />
    <p className="note">Sample data, to show the tradeoff.</p>
    <p>
      I also helped separate two kinds of lookup. One starts from a person’s email. The other starts from a
      company’s domain, and never reads or saves anything about the person. Switching accounts clears what
      was remembered.
    </p>

    <h2>One flow, start to finish</h2>
    <p>
      Entering a verification code used to send people to a separate page. I moved that step into the app, so
      they stay in one flow. That included adding bot protection to the code check, and testing that the
      emails with the codes arrived.
    </p>

    <h2>Review the change, not just the code</h2>
    <p>
      It’s hard to judge a login change by reading it. So I set up branch previews: a reviewer could open a
      running site with a branch’s version of the login loaded, and click through it.
    </p>
    <PreviewDemo />
    <p className="note">A made-up login and a made-up change, to show the idea. Nothing you do here is sent.</p>
    <p>
      I did the CI/CD work too, and added Cypress end-to-end tests to the pipeline. When the final routing
      wasn’t ready, a backend engineer and I set up a temporary path, so both sides could keep building.
    </p>

    <h2>Problems caught early</h2>
    <ul>
      <li>
        The system couldn’t reliably tell a returning customer from someone signing in for the first time, so
        some new people would have been told “Welcome back”.
      </li>
      <li>
        A planned design change would have affected people who use their Smartsheet login to get into another
        product. I knew that product well, so I spotted it in the spec.
      </li>
      <li>
        Automated tests across the company relied on the old login’s address. I raised it early, so they could
        be updated before customers were moved over.
      </li>
    </ul>

    <h2>Handing it over</h2>
    <p>
      I left the team with documentation and ran knowledge-sharing sessions, so they could carry on without
      me. <Link to="/work/mentoring">More on how I teach and review</Link>.
    </p>
  </WorkPage>
);

export { LoginRebuild };
