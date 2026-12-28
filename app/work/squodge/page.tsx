import { NextProject } from "@/components/folio/NextProject";
import { Pair, Shot } from "@/components/folio/Picture";
import { Divider, Section, Shell } from "@/components/folio/Shell";
import { Heading, Intro } from "@/components/folio/Text";
import { caseMetadata, PROJECTS } from "@/lib/projects";

export const metadata = caseMetadata("squodge");

export default function SquodgePage() {
  return (
    <Shell page="Squodge">
      <section className="flex flex-col gap-8 px-4 py-12 md:gap-12 md:px-10 md:pb-20 md:pt-24 xl:px-12">
        <Intro
          wide
          title="Squodge"
          lead={PROJECTS.squodge.blurb}
          facts={["Solo", "Brand identity", "Concept"]}
        />
        <div className="fo-rise [animation-delay:210ms]">
          <Shot
            name="squodge-cover"
            alt="The Squodge logo, colours, photos and layouts in one collage"
            width="full"
            shape="aspect-[329/200] md:aspect-[1104/671]"
            priority
          />
        </div>
      </section>
      <Divider />

      <Section>
        <Heading>The logo</Heading>
        <Shot name="squodge-logo" alt="The Squodge symbol and wordmark" width="full" />
        <Pair>
          <Shot name="squodge-introduction" alt="An introduction to the Squodge brand" width="half" />
          <Shot
            name="squodge-lockup"
            alt="The primary lockup, with the symbol beside the wordmark"
            width="half"
          />
        </Pair>
        <Pair>
          <Shot name="squodge-symbol" alt="The Squodge symbol on its own" width="half" />
          <Shot name="squodge-spacing" alt="The clear space to leave around the logo" width="half" />
        </Pair>
      </Section>
      <Divider />

      <Section>
        <Heading>Type and colour</Heading>
        <Shot name="squodge-typeface" alt="Google Sans Flex, the Squodge typeface" width="full" />
        <Pair>
          <Shot name="squodge-colours" alt="The primary colours" width="half" />
          <Shot name="squodge-logo-on-colour" alt="The logo on each of the brand colours" width="half" />
        </Pair>
      </Section>
      <Divider />

      <Section>
        <Heading>The brand in use</Heading>
        <Shot name="squodge-social" alt="A Squodge social profile" width="full" />
        <Pair>
          <Shot name="squodge-browser" alt="The Squodge symbol in a browser tab" width="half" />
          <Shot
            name="squodge-borrow-five"
            alt="A layout that reads: An hour has sixty minutes. Borrow five."
            width="half"
          />
        </Pair>
        <Pair>
          <Shot
            name="squodge-dinner-chat"
            alt="A Squodge advert with a photo of people talking"
            width="half"
          />
          <Shot name="squodge-bit-by-bit" alt="A Squodge layout about learning bit by bit" width="half" />
        </Pair>
      </Section>
      <Divider />

      <NextProject after="squodge" />
    </Shell>
  );
}
