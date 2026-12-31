import React, { useState } from "react";
import { Link } from "react-router-dom";
import { WorkPage } from "./WorkPage";
import { ModeToggle } from "./ModeToggle";
import { Media, DemoFrame, DemoBody, DemoStatus, DemoButton, RunList, CaptionFields, CaptionPreview } from "../../styles";
import homeImage from "../../assets/copy-and-post-home.webp";

const TOWN = "Asheville";
const COMPANY = "Blue Ridge Homes";

// "Blue Ridge Homes" to "BlueRidgeHomes", the way a hashtag needs it.
const toTag = (text) =>
  text
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join("");

// Written by hand for this demo. The product asks OpenAI for a new version.
const CAPTIONS = [
  (place, firm) =>
    `Thinking about a move in ${place}? Come and see this one in person on Saturday. Message me at ${firm} and I’ll save you a time.`,
  (place, firm) =>
    `Doors open Saturday in ${place}. Walk through, ask me anything, and picture your furniture in it. Find me at ${firm}.`,
  (place, firm) =>
    `Free on Saturday? I’m showing a home in ${place} that photos don’t do justice. Send ${firm} a message for the address.`,
];

const CaptionDemo = () => {
  const [town, setTown] = useState(TOWN);
  const [company, setCompany] = useState(COMPANY);
  const [version, setVersion] = useState(0);
  const place = toTag(town) ? town.trim() : TOWN;
  const firm = toTag(company) ? company.trim() : COMPANY;
  const tags = [`${toTag(place)}Homes`, `${toTag(place)}RealEstate`, toTag(firm), "OpenHouse"];
  return (
    <DemoFrame>
      <DemoBody>
        <CaptionFields>
          <label>
            Your town
            <input value={town} maxLength={30} onChange={(e) => setTown(e.target.value)} />
          </label>
          <label>
            Your company
            <input value={company} maxLength={30} onChange={(e) => setCompany(e.target.value)} />
          </label>
        </CaptionFields>
        <CaptionPreview>
          <p aria-live="polite">{CAPTIONS[version](place, firm)}</p>
          <p className="tags">{tags.map((tag) => `#${tag}`).join(" ")}</p>
        </CaptionPreview>
        <DemoButton type="button" onClick={() => setVersion((version + 1) % CAPTIONS.length)}>
          Regenerate caption
        </DemoButton>
      </DemoBody>
      <DemoStatus>Fill it in once, and every caption is about your town and your company.</DemoStatus>
    </DemoFrame>
  );
};

// Ten made-up scheduled posts. Which ones fail is invented, but the pattern is
// the real one: a run that took the wrong route out never reached the platform.
const POSTS = [true, true, false, true, true, true, false, true, false, true];

const RouteDemo = () => {
  const [routes, setRoutes] = useState("two");
  const fixed = routes === "one";
  return (
    <DemoFrame>
      <ModeToggle
        name="routes"
        legend="How the scheduler reaches the internet"
        value={routes}
        onChange={setRoutes}
        options={[
          { value: "two", label: "Before" },
          { value: "one", label: "After" },
        ]}
      />
      <DemoBody>
        <RunList aria-label="Ten scheduled posts">
          {POSTS.map((reached, i) => {
            const sent = fixed || reached;
            return (
              <li key={i} data-right={sent}>
                {sent ? "Sent" : "Failed"}
              </li>
            );
          })}
        </RunList>
      </DemoBody>
      <DemoStatus role="status">
        {fixed
          ? "Every network the scheduler can use has a way out, so every post gets sent."
          : "One of its two networks has no way out. Which one it gets is down to chance."}
      </DemoStatus>
    </DemoFrame>
  );
};

const CopyAndPost = () => (
  <WorkPage
    title="Copy and Post"
    intro="I co-founded a subscription product that gives real estate agents ready-made social media posts, then publishes them on schedule. I led the technical side, from the first commit to production support."
  >
    <Media>
      <img
        src={homeImage}
        alt="The Copy and Post home page. The heading says Easy to Apply Social Media Posts For REALTORS that are editable, next to a grid of post templates and a button to start a free trial."
        width="1600"
        height="882"
      />
      <figcaption>
        The home page. The product is still live at{" "}
        <a href="https://copyandpost.com/" target="_blank" rel="noopener noreferrer">
          copyandpost.com
        </a>
        .
      </figcaption>
    </Media>

    <h2>Two people and an idea</h2>
    <p>
      Real estate agents are expected to post all the time, and few of them have the hours for it. My
      co-founder is an agent and ran the content and the customers. I ran the technology: what to build,
      how to build it, and who to bring in when we needed help.
    </p>
    <p>
      Agents pick a post from a library that’s refreshed every month. They can edit it in Canva, then
      publish it to Facebook, Instagram and LinkedIn, now or later. I built the app in React and
      TypeScript.
    </p>

    <h2>Captions that sound local</h2>
    <p>
      A template that everyone uses looks like a template. So agents enter their details once, and the
      captions and hashtags are written around them.
    </p>
    <p>
      I also built a caption regenerator with OpenAI. If a caption doesn’t sound right, people can get a
      new version of it before they post, without starting from a blank page.
    </p>
    <CaptionDemo />
    <p className="note">A small version of the idea. These captions are written in advance, not generated.</p>

    <h2>Getting paid</h2>
    <p>
      I wrote the service behind accounts and billing. It starts a 14-day trial, takes the subscription
      through Stripe, and links it to the right account. Customers can manage their plan and payment details
      themselves.
    </p>
    <p>
      Publishing for customers also meant passing Facebook’s app review. We were approved for every
      permission we asked for on the second try.
    </p>

    <h2>Posts that go out on time</h2>
    <p>
      I had the plan for the scheduler, and we wanted to release it sooner. So I brought in a contract
      engineer to speed up delivery. They set up the database and the first version from that plan, and I
      took it from there and extended it to Instagram.
    </p>
    <p>
      Scheduled posts wait in a Postgres database. Every two minutes, small AWS functions send the ones
      that are due.
    </p>
    <p>
      Shortly before launch, some posts failed. Most went out, then a few timed out. I suspected our network
      settings, and took that theory to AWS support.
    </p>
    <p>
      They confirmed it. The function could run in either of two networks, and only one had a working way
      out to the internet. I removed the bad one and added a second good one in another data center, as
      they advised. The timeouts stopped in the tests that followed, and AWS checked the new setup.
    </p>
    <RouteDemo />
    <p className="note">Ten made-up posts, to show the pattern.</p>

    <h2>What I’d improve next</h2>
    <p>
      Copy and Post still asks people to do the planning: browse the library, pick a post, choose a time,
      repeat. I’d build an agent-powered interface for that. Someone could type “I have an open house on
      Saturday, plan my week”, and get a week of posts laid out on their calendar.
    </p>
    <p>
      The regenerator rewrites one caption at a time. The agent would handle the whole week: choose from
      the same library, write the captions and suggest the times. The calendar
      would stay the place where people work, so they could move a post, rewrite it or ask for another one.
      Each suggestion would say why it’s there.
    </p>
    <p>
      Nothing would go out until the person approves it, because it’s their name on the post. I’ve since
      worked on <Link to="/work/agent-progress">showing what an agent is doing</Link> and{" "}
      <Link to="/work/agent-evals">testing whether its answers are right</Link>, and this would need both.
    </p>
  </WorkPage>
);

export { CopyAndPost };
