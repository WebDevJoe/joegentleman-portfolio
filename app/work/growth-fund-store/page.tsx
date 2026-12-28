import { NextProject } from "@/components/folio/NextProject";
import { Figure, Pair, Shot } from "@/components/folio/Picture";
import { Divider, Section, Shell } from "@/components/folio/Shell";
import { Decision, Steps, Story } from "@/components/folio/Text";
import { Top } from "@/components/folio/Top";
import { caseMetadata } from "@/lib/projects";

export const metadata = caseMetadata("growth-fund-store");

export default function GrowthFundsPage() {
  return (
    <Shell page="Growth Funds">
      <Top
        title="Growth Funds"
        lead="A growth fund is a one-off purchase that pays out rewards as a player progresses. I designed one for two live games, each with its own store and design system."
        facts={["UI/UX designer", "2 live games", "Shipped"]}
        points={[
          {
            title: "A nudge when they’re close",
            text: "When a player is one step from a reward, the card says so and gives them a target.",
          },
          {
            title: "Every state is clear",
            text: "Claimed, ready to claim and locked all look different at a glance.",
          },
          {
            title: "The next step on top",
            text: "The banner shows when the next reward unlocks and takes players to their HQ.",
          },
        ]}
      >
        <Shot
          name="gf-cover"
          alt="An active growth fund in Titan Chasers, with claimed, ready and locked rewards"
          width="full"
          priority
        />
      </Top>
      <Divider />

      <Section>
        <Story
          eyebrow="The problem"
          title="One feature, two existing stores"
          body={[
            "The growth fund’s rules were already defined. Where it would live in each game wasn’t. Players knew both stores, so a new paid feature had to fit in without looking out of place. Operation New Earth was the harder of the two, because every tab in its shop was already taken.",
          ]}
          keyLine="Add the same feature to two games, using the store and design system each one already had."
        />
      </Section>
      <Divider />

      <Steps
        items={[
          {
            title: "Mapped every state",
            text: "Locked, near unlock, ready to claim, claimed and maxed. Listing them first kept both games consistent.",
          },
          {
            title: "Studied other live games",
            text: "I looked at how they present growth funds and milestone rewards, then kept the patterns that suited each game.",
          },
          {
            title: "Worked within each design system",
            text: "I used each game’s existing components, and anything new followed the same rules. The artists made the item art.",
          },
          {
            title: "Reviewed and handed off",
            text: "My manager signed off each design, then I passed the final screens to the developers to build.",
          },
        ]}
      />
      <Divider />

      <Section>
        <Story
          eyebrow="Design systems"
          title="Two very different styles"
          body={[
            "Operation New Earth is detailed sci-fi, and Titan Chasers is much flatter and cleaner. Going from one to the other is a big jump, so before designing I go back through that game’s design system to get familiar with it again. It helped that I’d built both systems in Figma myself. They used to be in Photoshop, and I recreated everything, so I already knew how the parts fit together.",
          ]}
        />
      </Section>
      <Divider />

      <Section gap="roomy">
        <Story
          eyebrow="Operation New Earth"
          title="Making room in a full shop"
          body={[
            "I explored scrolling tabs to fit one more in, but they made the shop feel clunky. One of the existing tabs was the loyalty level, so I moved that out and gave the space to the growth fund. Players buy the fund once, upgrade their HQ as they play, and claim shards at each milestone.",
          ]}
        />
        <Figure caption="The offer first, then the milestone list.">
          <Shot name="gf-one-fund" alt="The growth fund offer in Operation New Earth beside its list of milestones" />
        </Figure>
        <Decision
          title="Turning the loyalty level into a header"
          body={[
            "The loyalty level filled a whole screen and didn’t need to. I turned it into a header that appears on every screen where a purchase counts towards the loyalty bonus. It shows progress to the next bonus, changes when there’s a reward to claim, and opens the full detail when tapped. Players can now see how a purchase adds to their loyalty while they’re deciding what to buy.",
          ]}
        >
          <Figure caption="Progress to the next bonus, above the bundles.">
            <Shot name="gf-one-header" alt="The shop’s bundles with the loyalty header along the top" />
          </Figure>
        </Decision>
        <Pair>
          <Figure wide caption="The same header when a reward is ready to claim.">
            <Shot name="gf-one-reward" alt="The loyalty header showing a reward to claim" width="half" />
          </Figure>
          <Figure wide caption="Tapping it opens the full loyalty detail.">
            <Shot name="gf-one-loyalty" alt="The full loyalty detail, opened from the header" width="half" />
          </Figure>
        </Pair>
      </Section>
      <Divider />

      <Section gap="roomy">
        <Story
          eyebrow="Godzilla x Kong: Titan Chasers"
          title="Building it into the IAP store"
          body={[
            "There was no existing layout to rework here, so I designed the growth fund from scratch inside the game’s IAP store. I matched its flatter, cleaner style so the new screens look like part of the game.",
          ]}
        />
        <Pair>
          <Figure wide caption="Before buying: one price, up to 100K crystals.">
            <Shot name="gf-gxk-offer" alt="The growth fund offer in the Titan Chasers store" width="half" />
          </Figure>
          <Figure wide caption="A pop up that helps players find the offer.">
            <Shot name="gf-gxk-popup" alt="A pop up advertising the growth fund" width="half" />
          </Figure>
        </Pair>
      </Section>
      <Divider />

      <Section>
        <Story
          eyebrow="The outcome"
          title="Live in both games"
          body={[
            "Both growth funds shipped and are live on the App Store. Working in two visual styles at once taught me how to extend a design system without breaking its rules, because the principles behind each one were easier to see side by side.",
          ]}
        />
      </Section>
      <Divider />

      <NextProject after="growth-fund-store" />
    </Shell>
  );
}
