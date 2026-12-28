import { NextProject } from "@/components/folio/NextProject";
import { Figure, Shot } from "@/components/folio/Picture";
import { Column, Divider, Section, Shell } from "@/components/folio/Shell";
import { Decision, Heading, Steps, Story } from "@/components/folio/Text";
import { Top } from "@/components/folio/Top";
import { caseMetadata } from "@/lib/projects";

export const metadata = caseMetadata("reconpass");

export default function ReconPassPage() {
  return (
    <Shell page="Recon Pass">
      <Top
        title="Recon Pass"
        lead="The first battle pass for Operation: New Earth, a mobile sci-fi base builder. The challenge was fitting it into a game with no free space on its main screen."
        facts={["UX designer", "Mobile game", "Shipped"]}
        points={[
          {
            title: "Tiers that grow",
            text: "Each tier stretches to fit one to four rewards, which landscape gave me room for.",
          },
          {
            title: "What the points lead to",
            text: "The arrows by the progress bar hint that points can be spent to skip ahead.",
          },
          {
            title: "Missions one tap away",
            text: "The Routine Missions button takes players straight to where they earn more points.",
          },
        ]}
      >
        <Shot
          name="rp-cover"
          alt="The Recon Pass, with free and premium rewards on each tier"
          width="full"
          shape="aspect-[329/200] md:aspect-[1104/671]"
          priority
        />
      </Top>
      <Divider />

      <Section>
        <Story
          eyebrow="The problem"
          title="The brief didn’t say where to put it"
          body={[
            "The spec covered the tiers, the free and premium rewards, and how players earn Recon Points. It didn’t cover how players would reach any of it. That part was mine to solve.",
          ]}
          keyLine="Fit a new feature in without asking players to relearn where anything was."
        />
      </Section>
      <Divider />

      <Section>
        <Story
          eyebrow="The main screen"
          title="The main screen was already full"
          body={[
            "Resources run along the top and timers down the left. Sales and events sit on the right, with chat and the menu along the bottom. Adding a button would have meant demoting something else.",
          ]}
        />
        <Figure wide caption="The main screen, full from corner to corner.">
          <Shot name="rp-main-screen" alt="The game’s main screen, with buttons along every edge" width="full" />
        </Figure>
      </Section>
      <Divider />

      <Steps
        items={[
          {
            title: "Started before it was confirmed",
            text: "I’d designed one for our Warhammer game and expected it here too, so I used some free time to get ahead.",
          },
          {
            title: "Went back to the design system",
            text: "I move between games often, so I reviewed this one’s components and icons before drawing anything.",
          },
          {
            title: "Worked without new art",
            text: "I reused older assets, designed the badge and the points icon, and tried different colours and shapes.",
          },
          {
            title: "Refined it with my manager",
            text: "Once it was approved, I worked the final tiers, rewards and pricing into the draft over a few rounds of feedback.",
          },
        ]}
      />
      <Divider />

      <Section gap="decisions">
        <Column>
          <Heading eyebrow="Key decisions">How the pass fits into the game</Heading>
        </Column>
        <Decision
          title="Put the pass inside missions"
          body={[
            "I considered a new button on the main screen, but it was already too dense to take one. Players earn Recon Points from Routine Missions, so I nested the pass there as a card, in the game’s existing card style. A banner on the main screen points to it, in the slot already used for events and sales, and it comes and goes with the season.",
          ]}
        >
          <Figure caption="The Recon Pass card, pinned to the Routine tab, with the points icon I designed beside each mission.">
            <Shot name="rp-missions" alt="The Routine Missions tab with the Recon Pass card at the top" />
          </Figure>
        </Decision>
        <Decision
          title="Explain it the first time it’s opened"
          body={[
            "Most people know how a battle pass works, so it didn’t need a long tutorial. The first time players open it, a short popup tells them it’s new and how to earn points, with the key words highlighted. It’s delivered by a character the game already uses.",
          ]}
        >
          <Figure caption="The popup players see the first time they open the pass.">
            <Shot name="rp-popup" alt="A character explaining how to earn Recon Points" />
          </Figure>
        </Decision>
        <Decision
          title="Make the two offers easy to compare"
          body={[
            "There were two things to sell: a Premium Pass, and a Premium Bundle that adds extra Recon Points. I placed them side by side in the same card shape, with a ribbon on the bundle showing the extra points. Players can see the difference without a written explanation.",
          ]}
        >
          <Figure caption="Premium Pass and Premium Bundle, side by side.">
            <Shot name="rp-offers" alt="Two matching offer cards, with a ribbon on the bundle" />
          </Figure>
        </Decision>
      </Section>
      <Divider />

      <Section>
        <Story
          eyebrow="The outcome"
          title="Added without a new button"
          body={[
            "The pass went in without a permanent new button on the main screen. In a game this established, it’s usually better to find a place inside what’s already there than to add to it. Starting early also meant most of the design was done when the feature was approved.",
          ]}
        />
      </Section>
      <Divider />

      <NextProject after="reconpass" />
    </Shell>
  );
}
