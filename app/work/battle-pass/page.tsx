import { BATTLE_SCREENS, NextProject } from "@/components/folio/NextProject";
import { Figure, Phones } from "@/components/folio/Picture";
import { Column, Divider, Section, Shell } from "@/components/folio/Shell";
import { Decision, Heading, Steps, Story } from "@/components/folio/Text";
import { Top } from "@/components/folio/Top";
import { caseMetadata } from "@/lib/projects";

export const metadata = caseMetadata("battle-pass");

export default function BattlePassPage() {
  return (
    <Shell page="Battle Pass">
      <Top
        title="Battle Pass"
        lead="The first battle pass for Warhammer: Chaos & Conquest, a mobile strategy game that had been live for years."
        facts={["UX designer", "Mobile game", "Shipped"]}
        points={[
          {
            title: "A banner that folds away",
            text: "It used to take up space all day. Now it opens by itself when there’s something to claim.",
          },
          {
            title: "Two clear offers",
            text: "Both ways to unlock sit together, and the ribbon shows the extra points.",
          },
        ]}
      >
        <Phones panel="hero" screens={BATTLE_SCREENS} priority />
      </Top>
      <Divider />

      <Section>
        <Story
          eyebrow="The problem"
          title="Finding room in a familiar game"
          body={[
            "The spec defined the tiers, rewards, names and mechanics. It didn’t define how they would fit into an interface that wasn’t built for them. The main screen was dense, and players had spent years building habits around it.",
          ]}
          keyLine="The hardest part of the project was finding room for it."
        />
      </Section>
      <Divider />

      <Steps
        items={[
          {
            title: "Started with the brief",
            text: "The tiers, rewards and names were set. My job was to work out how they would look and fit into the game.",
          },
          {
            title: "Audited every screen",
            text: "I checked what each screen needed to show, then decided what to keep, shrink or move to make space.",
          },
          {
            title: "Studied other strategy games",
            text: "I used the conventions that helped players and left out the ones that didn’t suit this game’s tone.",
          },
          {
            title: "Reviewed with senior designers",
            text: "I refined the layout, components and flows with their feedback. The art team made the final illustrations.",
          },
        ]}
      />
      <Divider />

      <Section gap="decisions">
        <Column>
          <Heading eyebrow="Key decisions">Changes that made room</Heading>
        </Column>
        <Decision
          title="Move Daily Trials into the pass"
          body={[
            "Daily Trials used to sit with all the other trials. They’re the only ones that earn points for the pass, so my boss decided to move them into it, and I agreed.",
            "One player told us they’d rather it had all stayed with the other trials. We explained that a portrait phone had no room for another tab. Even with the room, a rewards tab there wouldn’t have shown that only Daily Trials count towards the pass. They understood, and thanked us for explaining the thinking.",
          ]}
        />
        <Decision
          title="Use a floating chest to navigate"
          body={[
            "I’d seen this pattern in another game, and it suited a pass this long. The pass always opens on the tier you’re at. From there, one tap on the chest jumps to the midpoint, the next goes to the end, and another brings you back to your tier.",
          ]}
        />
        <Decision
          title="Add a way in from the main screen"
          body={[
            "Every part of the main screen was already in use, and players knew that layout well. I put the button in the top left, where it’s easy to spot without relearning anything.",
          ]}
        >
          <Figure caption="The main screen, with the pass button in the top left.">
            <Phones
              panel="column"
              screens={[{ name: "bp-main-screen", alt: "The game’s main screen, with the pass button in the top left" }]}
            />
          </Figure>
        </Decision>
        <Decision
          title="Explain the pass in one place"
          body={[
            "New players needed to know what the pass was and what premium unlocked. An info popup starts with the benefits, explains how points work, and ends with two actions: view the daily trials or unlock premium. Players can read it without leaving the pass.",
          ]}
        >
          <Figure caption="The info popup players can open from the pass.">
            <Phones
              panel="column"
              screens={[{ name: "bp-info", alt: "The info popup, with the benefits first and two buttons at the end" }]}
            />
          </Figure>
        </Decision>
      </Section>
      <Divider />

      <Section>
        <Story
          eyebrow="The outcome"
          title="Making a large feature fit"
          body={[
            "This was an early project, and it’s still the one I learned the most from. The tab, the dropdown and the way in from the main screen are each small changes. Together they gave a large feature a place in a game people already knew. In a live product, I now look for the smallest set of changes that will do the job.",
          ]}
        />
      </Section>
      <Divider />

      <NextProject after="battle-pass" />
    </Shell>
  );
}
