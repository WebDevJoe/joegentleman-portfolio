import { NextProject } from "@/components/folio/NextProject";
import { Figure, Shot } from "@/components/folio/Picture";
import { Column, Divider, Section, Shell } from "@/components/folio/Shell";
import { Heading, Points, Steps, Story } from "@/components/folio/Text";
import { Top } from "@/components/folio/Top";
import { caseMetadata, PROJECTS } from "@/lib/projects";

export const metadata = caseMetadata("fs2");

export default function FallenSwordPage() {
  return (
    <Shell page="Fallen Sword II">
      <Top
        title="Fallen Sword II"
        lead={PROJECTS.fs2.blurb}
        facts={["Sole designer", "2 weeks", "Live"]}
        points={[
          {
            title: "Wishlist comes first",
            text: "The page asks for a few things, so the top focuses on just one.",
          },
          {
            title: "Mobile stores alongside",
            text: "Pre-registering is the same request on another platform, so it sits right below Steam.",
          },
          {
            title: "Drawn to match the art",
            text: "I drew the buttons, dividers and icons using the game’s design bible.",
          },
        ]}
      >
        <Shot
          name="fs-cover"
          alt="The top of the landing page, with the game’s logo and a Wishlist on Steam button"
          width="full"
          shape="aspect-[329/200] md:aspect-[1104/671]"
          priority
        />
      </Top>
      <Divider />

      <Section>
        <Story
          eyebrow="The problem"
          title="A page for an unfinished game"
          body={[
            "The owner of the company asked the design team for a landing page, and I took it on because I had the most website experience. It needed to introduce the game and give players a place to Wishlist it, reserve a username, log in and find the community. The game was still early on, so much of the art wasn’t ready.",
          ]}
          keyLine="Build a page that works before all the art is finished."
        />
      </Section>
      <Divider />

      <Section>
        <Column>
          <Heading eyebrow="The page">The finished page</Heading>
        </Column>
        <Figure wide caption="The full landing page, top to bottom in three columns.">
          <Shot name="fs-page" alt="Every section of the landing page, split into three columns" width="full" />
        </Figure>
        <Points
          tight
          items={[
            {
              title: "One layout for every feature",
              text: "Art, a title and a short description, so late art and copy could drop straight in.",
            },
            {
              title: "Reserve your username",
              text: "Returning players log in to keep the name they already had.",
            },
            {
              title: "The wishlist again",
              text: "Anyone who reads this far gets another clear chance to wishlist.",
            },
          ]}
        />
      </Section>
      <Divider />

      <Steps
        items={[
          {
            title: "Started from the design bible",
            text: "I was new to Fallen Sword, so I took its world, tone and colours from the design bible instead of my own taste.",
          },
          {
            title: "Planned for two audiences",
            text: "Returning players come looking for their old name. New players first need to understand the world.",
          },
          {
            title: "Worked with the art we had",
            text: "Some art was ready and some wasn’t, so I built a template and filled the gaps with makeshift assets.",
          },
        ]}
      />
      <Divider />

      <Section>
        <Story
          eyebrow="The outcome"
          title="Live in two weeks"
          body={[
            "The page went from first frame to launch in two weeks, with me as the only designer, and it’s live at fs2.game.",
          ]}
        />
      </Section>
      <Divider />

      <NextProject after="fs2" />
    </Shell>
  );
}
