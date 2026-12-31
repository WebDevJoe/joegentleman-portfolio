import { Journey, type Stage } from "@/components/folio/Journey";
import { NextProject } from "@/components/folio/NextProject";
import { Figure, Phones, Shot } from "@/components/folio/Picture";
import { Column, Divider, Section, Shell } from "@/components/folio/Shell";
import { Slideshow, type Slide } from "@/components/folio/Slideshow";
import { BODY, Decision, Heading, Points, PointText, Steps, Story } from "@/components/folio/Text";
import { Top } from "@/components/folio/Top";
import { caseMetadata, PROJECTS } from "@/lib/projects";

export const metadata = caseMetadata("worksheets");

const PEOPLE = [
  { name: "Caitlin", tile: "caitlin", text: "Cleaner. Logs the hours on a phone, between jobs." },
  { name: "Andrew", tile: "andrew", text: "Owner. Checks and approves them on a computer." },
  { name: "Caroline", tile: "caroline", text: "Payroll manager. Turns them into pay." },
];

// What I expect each of them to feel, worked out before launch. Not results.
const CAITLIN: Stage[] = [
  {
    stage: "Hears about it",
    feeling: "Sceptical",
    happens: "It could sound like one more thing to learn.",
    designed: "An invite link and a PIN, with nothing to install.",
    y: 112.5,
  },
  {
    stage: "Tries it",
    feeling: "Nervous",
    happens: "Worried about pressing the wrong thing.",
    designed: "Three labelled tabs, and one main button on a screen.",
    y: 138.5,
  },
  {
    stage: "First shift",
    feeling: "Unsure",
    happens: "Might not know if the shift has saved.",
    designed: "The shift shows on its day straight away, with Undo.",
    y: 124.5,
  },
  {
    stage: "Books a day off",
    feeling: "Reassured",
    happens: "Needs to know how much holiday is left.",
    designed: "The hours left come first, and update before the request is sent.",
    y: 80.5,
  },
  {
    stage: "Every week",
    feeling: "Settled",
    happens: "Wants it done in seconds.",
    designed: "Recent shifts and saved weeks fill in most of it.",
    y: 50.5,
  },
];

const ANDREW: Stage[] = [
  {
    stage: "Hears about it",
    feeling: "Hopeful",
    happens: "Wants to stop typing up timesheets at night.",
    designed: "Hours, leave and documents all in one place.",
    y: 108.5,
  },
  {
    stage: "Sets it up",
    feeling: "Doubtful",
    happens: "Has a whole team to add, and isn’t sure they’ll use it.",
    designed: "Invite one person, or paste in a whole list from Excel.",
    y: 134.5,
  },
  {
    stage: "First approvals",
    feeling: "Wary",
    happens: "Could miss a mistake that costs money.",
    designed: "Unusual hours are flagged, and an approval can be undone.",
    y: 124.5,
  },
  {
    stage: "First payroll",
    feeling: "Under pressure",
    happens: "Needs to know what’s holding it up.",
    designed: "Payroll shows who hasn’t sent, who’s waiting and who’s approved.",
    y: 112.5,
  },
  {
    stage: "Every week",
    feeling: "In control",
    happens: "Wants to see what needs doing at a glance.",
    designed: "The overview shows what needs doing and how long is left.",
    y: 50.5,
  },
];

const CAROLINE: Stage[] = [
  {
    stage: "Hears about it",
    feeling: "Sceptical",
    happens: "It could be one more format to deal with.",
    designed: "The export follows the sheet already in use.",
    y: 122.5,
  },
  {
    stage: "Tries it",
    feeling: "Cautious",
    happens: "Will want to compare it with the usual sheet.",
    designed: "The same columns, in the same order.",
    y: 100.5,
  },
  {
    stage: "First payroll",
    feeling: "Nervous",
    happens: "Has a real deadline, and new numbers to trust.",
    designed: "A summary shows how many timesheets and hours are in the file.",
    y: 140.5,
  },
  {
    stage: "Late changes",
    feeling: "Wary",
    happens: "A correction halfway through means starting again.",
    designed: "Closing the week locks the hours, so nothing changes halfway through.",
    y: 108.5,
  },
  {
    stage: "Every week",
    feeling: "Confident",
    happens: "Wants to finish without having to chase Andrew.",
    designed: "Weeks that aren’t approved are marked, and left out of the total.",
    y: 50.5,
  },
];

const SLIDES: Slide[] = [
  {
    title: "The overview, in dark mode",
    screens: [{ name: "ws-overview-dark-2", alt: "The overview dashboard in dark mode" }],
  },
  {
    title: "Joining with an invite and a PIN",
    screens: [
      { name: "ws-join-invite-2", alt: "An invite to join" },
      { name: "ws-join-pin-2", alt: "Choosing a PIN" },
      { name: "ws-join-day-2", alt: "A PIN set, and what happens next" },
    ],
  },
  {
    title: "A leave request, with who else is off",
    screens: [{ name: "ws-leave-request-2", alt: "A leave request, with the other people off that week" }],
  },
  {
    title: "An empty week, and choosing a site and a time",
    screens: [
      { name: "ws-week-empty-2", alt: "An empty week" },
      { name: "ws-site-picker-2", alt: "A list of sites to choose from" },
      { name: "ws-time-picker-2", alt: "The time picker, with five times showing" },
    ],
  },
  {
    title: "The team’s leave on one calendar",
    screens: [{ name: "ws-leave-calendar-2", alt: "A month of the team’s leave, with pending requests in amber" }],
  },
  {
    title: "Checking the week, sending it, and past weeks",
    screens: [
      { name: "ws-due-today-2", alt: "The week listed day by day, with a reminder that it’s due today" },
      { name: "ws-sent-2", alt: "The week sent, with who has it and when they’ll be paid" },
      { name: "ws-past-weeks-2", alt: "Past weeks" },
    ],
  },
  {
    title: "Rejecting a timesheet, with a reason",
    screens: [{ name: "ws-reject-2", alt: "Writing a reason for rejecting a timesheet" }],
  },
  {
    title: "Saved weeks and saved sites",
    screens: [
      { name: "ws-saved-weeks-2", alt: "A list of saved weeks" },
      { name: "ws-saved-week-2", alt: "Every shift inside a saved week, with a button to add them" },
      { name: "ws-my-sites-2", alt: "Saved sites" },
    ],
  },
  {
    title: "Everyone, with their access and holiday left",
    screens: [{ name: "ws-people-2", alt: "The list of people, with their access and holiday left" }],
  },
  {
    title: "Holiday, counted in hours",
    screens: [
      { name: "ws-holiday-left-2", alt: "The holiday screen, with the hours left at the top" },
      { name: "ws-holiday-request-2", alt: "Picking days off on a calendar, with the hours added up" },
      { name: "ws-week-day-off-2", alt: "A week with a day off" },
    ],
  },
  {
    title: "Adding several people at once",
    screens: [{ name: "ws-people-add-2", alt: "Pasting in a list of people from a spreadsheet" }],
  },
  {
    title: "Typing in a week for someone on paper",
    screens: [{ name: "ws-paper-week-2", alt: "The owner typing in someone’s week" }],
  },
  {
    title: "Documents, a policy to read, and notifications",
    screens: [
      { name: "ws-docs-2", alt: "The documents list" },
      { name: "ws-policy-2", alt: "A policy to read" },
      { name: "ws-notifications-2", alt: "The notifications list" },
    ],
  },
  {
    title: "Closing the week, with who would be left out",
    screens: [{ name: "ws-close-week-2", alt: "A warning before closing the week, listing who would be left out" }],
  },
  {
    title: "Exporting the week",
    screens: [{ name: "ws-export-2", alt: "The export for a week of approved hours" }],
  },
  {
    title: "Setting the pay week and overtime",
    screens: [{ name: "ws-pay-week-2", alt: "The pay week and overtime settings" }],
  },
];

/** One person: who they are, what they need, and the journey I expect. */
function Persona({
  eyebrow,
  name,
  about,
  needs,
  blockers,
  stages,
  edge,
}: {
  eyebrow: string;
  name: string;
  about: string;
  needs: string;
  blockers: string;
  stages: Stage[];
  edge: [number, number];
}) {
  return (
    <Section>
      <Story tight eyebrow={eyebrow} title={`Designing for ${name}`} body={[about]} />
      <Column className="flex flex-col gap-6">
        <PointText title={`What ${name} needs`} text={needs} />
        <PointText title="What gets in the way" text={blockers} />
      </Column>
      <Journey
        id={name.toLowerCase()}
        stages={stages}
        edge={edge}
        caption={`How I expect ${name} to feel at each stage, with what I designed for it marked in lime. I’ll check it against how people really feel after launch.`}
      />
    </Section>
  );
}

export default function WorksheetsPage() {
  return (
    <Shell page="Worksheets">
      <Top
        title="Worksheets"
        lead={PROJECTS.worksheets.blurb}
        facts={["Sole designer", "Web app", "Launching January 2027"]}
        pointsLabel="The decisions that mattered most"
        points={[
          {
            title: "No clocking in or out",
            text: "Cleaners log their hours and send the week once. A missed clock in would be one more thing for the owner to chase.",
          },
          {
            title: "No approve all button",
            text: "Every week turns into someone’s pay, so the owner checks them one at a time.",
          },
          {
            title: "The same payroll sheet as before",
            text: "The export matches the sheet payroll already keeps, so nothing changes at their end.",
          },
        ]}
      >
        <Shot
          name="ws-cover-2"
          alt="The overview dashboard, with hours by day, a payroll countdown and who’s off"
          width="full"
          priority
        />
      </Top>
      <Divider />

      <Section>
        <Story
          eyebrow="The problem"
          title="It had to be quicker than paper"
          body={[
            "More than 40 cleaners send in their hours as photos of paper timesheets, and the owner types them up at night. I designed and built an app to replace both.",
            "They had tried other apps, but most are built around clocking in and out. This one follows how the business already runs. The week is Monday to Sunday, hours are due by 18:00 on Monday, and everyone is paid on Friday.",
          ]}
          keyLine="If it’s slower than paper, they’ll go back to paper."
        />
      </Section>
      <Divider />

      <Section>
        <Story
          tight
          eyebrow="Who it’s for"
          title="Three people, one set of hours"
          body={[
            "The same hours pass through three people every week, and each needs something different from them.",
            "I know this business and its people well, so I built the initial personas from that, and from talking to the owner about how a week really runs. They’re grouped by what people do and how comfortable they are with technology. The names and details are made up.",
          ]}
        />
        <Column>
          <ul className="grid gap-6 md:grid-cols-3">
            {PEOPLE.map((p) => (
              <li key={p.name} className="flex items-center gap-4 md:flex-col md:items-start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/portfolio/tile-${p.tile}.svg`}
                  alt=""
                  width={88}
                  height={96}
                  className="h-auto w-16 shrink-0 md:w-[88px]"
                />
                <PointText title={p.name} text={p.text} />
              </li>
            ))}
          </ul>
        </Column>
      </Section>
      <Divider />

      <Steps
        items={[
          {
            title: "Put the cleaners first",
            text: "If they don’t fill it in, nothing else works. They also gain the least from it, so I designed their side first.",
          },
          {
            title: "Kept it simple",
            text: "Most of the people using it are older, and some aren’t confident with technology. There’s nothing to install, a PIN instead of a password, and three labelled tabs.",
          },
          {
            title: "Used AI to move faster",
            text: "AI helped with first drafts and with building my ideas. Seeing them work early meant awkward cases came up while they were still easy to change.",
          },
          {
            title: "Redesigned the first version",
            text: "I tested an earlier design and got useful feedback, but it had no personality. I changed the approach and made it nicer to use.",
          },
        ]}
      />
      <Divider />

      <Persona
        eyebrow="The cleaner"
        name="Caitlin"
        about="Caitlin has been a cleaner for six years, and moves between several sites in a week. She has never used a work app, and worries about pressing the wrong thing and losing her hours."
        needs="To log hours in seconds, know the pay will be right, and book a day off without a back and forth."
        blockers="Things buried in menus, small text, and icons that aren’t clear."
        stages={CAITLIN}
        edge={[108.4, 40.4]}
      />
      <Divider />

      <Section>
        <Story
          eyebrow="The staff app"
          title="The week is the home screen"
          body={[
            "Every day sits along the top with its hours, even the empty ones, so nothing gets forgotten. One button shows the whole week to check and send.",
            "I decided to leave out clocking in and out, and the owner agreed. People forget to do it, some sites have no signal, and every one they miss is a correction for the owner to chase.",
          ]}
        />
        <Figure wide caption="The week on the left, and the check before it’s sent on the right.">
          <Phones
            panel="wide-2"
            screens={[
              { name: "ws-week-2", alt: "The week, with each day’s hours along the top" },
              { name: "ws-check-2", alt: "The whole week listed, with a button to send it" },
            ]}
          />
        </Figure>
      </Section>
      <Divider />

      <Section gap="decisions">
        <Column>
          <Heading eyebrow="Key decisions">Quick to log, hard to get wrong</Heading>
        </Column>
        <Decision
          title="Suggest the shift, but don’t assume it"
          body={[
            "Recent shifts sit at the top of the form. Picking one fills in the site and times, but nothing is logged until they save it, because a guess shouldn’t end up in someone’s pay.",
          ]}
        >
          <Figure caption="A recent shift filled this in. The finish was changed to 21:30, and it’s only logged once it’s saved.">
            <Phones
              panel="column"
              screens={[
                { name: "ws-usual-filled-2", alt: "The form filled in from a recent shift, with a button to save it" },
                { name: "ws-week-logged-2", alt: "The shift logged on its day, with a button to undo it" },
              ]}
            />
          </Figure>
        </Decision>
        <Decision
          title="Lock a sent week, but leave a way to fix it"
          body={[
            "Once a week is sent it can’t be edited, so everyone is looking at the same hours. They can still ask for a change and say why, and if it’s declined they can see the reason.",
          ]}
        >
          <Figure caption="Asking for a later finish time, and why it was declined.">
            <Phones
              panel="column"
              screens={[
                { name: "ws-change-ask-2", alt: "A request for a later finish time, with a reason" },
                { name: "ws-change-declined-2", alt: "The declined request, with the owner’s reason" },
              ]}
            />
          </Figure>
        </Decision>
        <Points
          items={[
            {
              title: "Make a missing day easy to spot",
              text: "Before a week is sent, every day is listed with its hours, and empty days say “No shifts”. Tapping a day goes back to it.",
            },
            {
              title: "Show a saved week before adding it",
              text: "Staff can reuse a normal week, but they see every shift first, so it doesn’t end up in their pay when they were on holiday.",
            },
            {
              title: "Count holiday in hours",
              text: "Shifts are different lengths, so a day off isn’t always the same amount. The app shows the hours left before and after a request.",
            },
          ]}
        />
      </Section>
      <Divider />

      <Persona
        eyebrow="The owner"
        name="Andrew"
        about="Andrew started the company 12 years ago. There are more than 40 cleaners now, and the payroll admin gets done late at night in a spreadsheet."
        needs="To approve or query a week in seconds, trust the holiday balances, and get the evenings back."
        blockers="Chasing timesheets, working out holiday by hand, and missed corrections that cost money."
        stages={ANDREW}
        edge={[104.4, 40.4]}
      />
      <Divider />

      <Section gap="decisions">
        <Column>
          <Heading eyebrow="Key decisions">Checking hours without the chasing</Heading>
        </Column>
        <Decision
          title="Approve one week at a time"
          body={[
            "I left out an approve all button, because every week turns into someone’s pay. Approving moves straight to the next person, with five seconds to undo it.",
            "Anything unusual, such as working on a day that was booked off, is flagged on the day and again beside the approve button. The owner can still approve it, but doesn’t have to spot it.",
          ]}
        >
          <Figure caption="Hours logged on three days that were booked off.">
            <Shot name="ws-approve-flag-2" alt="A timesheet with three days flagged, and a warning beside the approve button" />
          </Figure>
        </Decision>
        <Decision
          title="Put changes next to the hours they affect"
          body={[
            "When someone asks to change a time, the request sits on that day. The week can’t be approved until the owner has accepted or rejected it.",
          ]}
        >
          <Figure caption="A change to a finish time, shown on the day it happened.">
            <Shot name="ws-approve-change-2" alt="A timesheet with a change request on one of its days" />
          </Figure>
        </Decision>
        <Points
          items={[
            {
              title: "Show leave clashes before approving",
              text: "A leave request shows who else is off, so gaps in cover come up before the owner says yes.",
            },
            {
              title: "Give a reason when rejecting",
              text: "The cleaner sees the reason, so they know what to fix before sending it again.",
            },
            {
              title: "Leave room for paper",
              text: "Some people may stay on paper. The owner can type their week in, and it’s marked as filed on their behalf.",
            },
          ]}
        />
      </Section>
      <Divider />

      <Persona
        eyebrow="The payroll manager"
        name="Caroline"
        about="Caroline runs payroll for six small businesses. Each one sends its hours in a different way, and the deadlines don’t move."
        needs="An export in the right format, hours that are final once they’re approved, and everything on time without chasing Andrew."
        blockers="Formats that keep changing, corrections halfway through a payroll run, and holiday that’s hard to work out."
        stages={CAROLINE}
        edge={[126.1, 40.4]}
      />
      <Divider />

      <Section gap="decisions">
        <Column>
          <Heading eyebrow="Key decisions">Hours that are final</Heading>
        </Column>
        <Decision
          title="Match the sheet payroll already uses"
          body={[
            "Payroll is run by someone who looks after several businesses, each with its own format. The export matches the sheet they already keep, column for column, so there’s nothing to reformat.",
            "It even keeps the US dates, because that’s how the sheet already works. Tidying them up would have made more work at the other end.",
          ]}
        >
          <Figure caption="A closed week, ready to export.">
            <Shot name="ws-week-closed-2" alt="A closed week in the payroll page, with an export button" />
          </Figure>
        </Decision>
        <Points
          items={[
            {
              title: "Show who would be left out",
              text: "Closing the week locks everyone’s hours. Before that, the app lists who hasn’t sent or isn’t approved, and says their hours will move to the next week’s pay.",
            },
          ]}
        />
      </Section>
      <Divider />

      <Section>
        <Column>
          <Heading eyebrow="Real conditions">When things don’t go to plan</Heading>
        </Column>
        <Figure
          wide
          caption="Still time to send last week, too late for this Friday, and the week in dark mode."
        >
          <Phones
            panel="wide-3"
            screens={[
              { name: "ws-last-week-2", alt: "A reminder that there’s still time to send last week" },
              { name: "ws-too-late-2", alt: "A late week, with its new payday" },
              { name: "ws-dark-week-2", alt: "The week in dark mode" },
            ]}
          />
        </Figure>
        <Points
          items={[
            {
              title: "Late weeks still get paid",
              text: "If someone misses the deadline, the app tells them their new payday before they send, and the week goes into the next payroll run.",
            },
            {
              title: "No signal",
              text: "Changes made without signal are kept on the phone and sent once it’s back. If something couldn’t be saved, the app says so.",
            },
          ]}
        />
      </Section>
      <Divider />

      <Section>
        <Story
          tight
          eyebrow="Before launch"
          title="Checked before anyone relies on it"
          body={["Going through every task as a cleaner, the owner and payroll turned up problems that looked fine on screen."]}
        />
        <Points
          items={[
            {
              title: "Payroll was counting two things as one",
              text: "With test data, it said 38 were still to approve, but only 10 were waiting. The other 28 hadn’t been sent. They’re now counted separately.",
            },
            {
              title: "Failed saves looked like they’d worked",
              text: "If the connection dropped, a shift could look saved when it wasn’t. The app now says it isn’t saved.",
            },
            {
              title: "The accessibility scan missed things",
              text: "The staff app was checked against WCAG 2.1 AA. The scan came back clean, but going through it by keyboard and with text at 200% found more, such as a button hidden behind the tabs. The serious ones are fixed. It still needs checking with a screen reader on a phone.",
            },
          ]}
        />
      </Section>
      <Divider />

      <Section>
        <Story
          tight
          eyebrow="What’s next"
          title="Launching in January 2027"
          body={[
            "The main thing I want to know is how much time it saves. I’ll compare how long a week’s payroll takes on paper with how long it takes in Worksheets, and add the result here.",
            "Next is testing it with the people who’ll use it, starting with the cleaners. If they find it slower than paper, that’s the first thing I’ll fix.",
          ]}
        />
      </Section>
      <Divider />

      <section className="flex flex-col gap-8 py-12 md:gap-12 md:py-20">
        <div className="px-4 md:px-10 xl:px-12">
          <Column className="flex flex-col gap-6">
            <Heading eyebrow="The app">More of the app</Heading>
            <p className={BODY}>Screens that didn’t fit above, from joining to payday.</p>
          </Column>
        </div>
        <Slideshow slides={SLIDES} />
      </section>
      <Divider />

      <NextProject after="worksheets" />
    </Shell>
  );
}
