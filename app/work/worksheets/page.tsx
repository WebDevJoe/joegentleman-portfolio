import { Journey, type Stage } from "@/components/folio/Journey";
import { NextProject } from "@/components/folio/NextProject";
import { Figure, Phones, Shot } from "@/components/folio/Picture";
import { Column, Divider, Section, Shell } from "@/components/folio/Shell";
import { Slideshow, type Slide } from "@/components/folio/Slideshow";
import { BODY, Decision, Heading, KeyLine, Points, PointText, Steps, Story } from "@/components/folio/Text";
import { Top } from "@/components/folio/Top";
import { caseMetadata, PROJECTS } from "@/lib/projects";

export const metadata = caseMetadata("worksheets");

const PEOPLE = [
  { name: "Caitlin", tile: "caitlin", text: "Cleaner. Logs the hours on a phone, between jobs." },
  { name: "Andrew", tile: "andrew", text: "Owner. Checks and approves them on a computer." },
  { name: "Caroline", tile: "caroline", text: "Payroll manager. Turns them into pay." },
];

const CAITLIN: Stage[] = [
  {
    stage: "Hears about it",
    feeling: "Sceptical",
    happens: "The team is moving off paper, and it sounds like one more thing to learn.",
    designed: "An invite link and a PIN, with nothing to install.",
    y: 152.5,
  },
  {
    stage: "Tries it",
    feeling: "Apprehensive",
    happens: "Opens it between jobs, worried about pressing the wrong thing.",
    designed: "Three labelled tabs, and one main button on a screen.",
    y: 137.5,
  },
  {
    stage: "First week",
    feeling: "Relieved",
    happens: "Logs the first shifts and wonders if they’ve saved.",
    designed: "The shift shows on its day straight away, with Undo.",
    y: 106.5,
  },
  {
    stage: "Settles in",
    feeling: "Reassured",
    happens: "Checks how much holiday is left and books a day off.",
    designed: "The hours left come first, and update before the request is sent.",
    y: 75.5,
  },
  {
    stage: "Relies on it",
    feeling: "Trusting",
    happens: "Logs the week without thinking about it.",
    designed: "Recent shifts and saved weeks fill in most of it.",
    y: 44.5,
  },
];

const ANDREW: Stage[] = [
  {
    stage: "Hears about it",
    feeling: "Sceptical",
    happens: "The spreadsheet can’t keep up with the size of the team.",
    designed: "Hours, leave and documents all in one place.",
    y: 144.5,
  },
  {
    stage: "Sets it up",
    feeling: "Cautious",
    happens: "Adds everyone, not sure the team will use it.",
    designed: "Invite one person, or paste in a whole list from Excel.",
    y: 121.5,
  },
  {
    stage: "First week",
    feeling: "Hopeful",
    happens: "Approves the first timesheets.",
    designed: "Unusual hours are flagged, and an approval can be undone.",
    y: 90.5,
  },
  {
    stage: "Settles in",
    feeling: "Relieved",
    happens: "Gets through the first full month of payroll.",
    designed: "Payroll shows who hasn’t sent, who’s waiting and who’s approved.",
    y: 59.5,
  },
  {
    stage: "Relies on it",
    feeling: "Trusting",
    happens: "Uses it to run the week.",
    designed: "The overview shows what needs doing and how long is left.",
    y: 44.5,
  },
];

const CAROLINE: Stage[] = [
  {
    stage: "Hears about it",
    feeling: "Sceptical",
    happens: "Expects another format to deal with.",
    designed: "The export follows the sheet already in use.",
    y: 152.5,
  },
  {
    stage: "Tries it",
    feeling: "Cautious",
    happens: "Checks a sample export against the usual process.",
    designed: "The same columns, in the same order.",
    y: 129.5,
  },
  {
    stage: "First export",
    feeling: "Reassured",
    happens: "Runs payroll from it for the first time.",
    designed: "A summary shows how many timesheets and hours are in the file.",
    y: 98.5,
  },
  {
    stage: "Settles in",
    feeling: "Confident",
    happens: "Processes a week without having to contact Andrew.",
    designed: "Weeks that aren’t approved are marked, and left out of the total.",
    y: 67.5,
  },
  {
    stage: "Relies on it",
    feeling: "Trusting",
    happens: "It’s now the easiest of the six businesses.",
    designed: "Closing the week locks the hours, so nothing changes halfway through.",
    y: 44.5,
  },
];

const SLIDES: Slide[] = [
  {
    title: "The overview, in dark mode",
    screens: [{ name: "ws-overview-dark", alt: "The overview dashboard in dark mode" }],
  },
  {
    title: "Joining with an invite and a PIN",
    screens: [
      { name: "ws-join-invite", alt: "An invite to join" },
      { name: "ws-join-pin", alt: "Choosing a PIN" },
      { name: "ws-join-day", alt: "The last step before the first week" },
    ],
  },
  {
    title: "A leave request, with who else is off",
    screens: [{ name: "ws-leave-request", alt: "A leave request, with the other people off that week" }],
  },
  {
    title: "A new week, a logged shift and a day off",
    screens: [
      { name: "ws-week-empty", alt: "An empty week" },
      { name: "ws-week-logged", alt: "A week with a shift logged" },
      { name: "ws-week-day-off", alt: "A week with a day off" },
    ],
  },
  {
    title: "Rejecting a timesheet, with a reason",
    screens: [{ name: "ws-reject", alt: "Writing a reason for rejecting a timesheet" }],
  },
  {
    title: "Everyone, with their access and holiday left",
    screens: [{ name: "ws-people", alt: "The list of people, with their access and holiday left" }],
  },
  {
    title: "Adding several people at once",
    screens: [{ name: "ws-people-add", alt: "Pasting in a list of people from a spreadsheet" }],
  },
  {
    title: "Typing in a week for someone on paper",
    screens: [{ name: "ws-paper-week", alt: "The owner typing in someone’s week" }],
  },
  {
    title: "Documents, a policy to read, and notifications",
    screens: [
      { name: "ws-docs", alt: "The documents list" },
      { name: "ws-policy", alt: "A policy to read" },
      { name: "ws-notifications", alt: "The notifications list" },
    ],
  },
  {
    title: "Who hasn’t sent their week yet",
    screens: [{ name: "ws-not-sent", alt: "The people who still have to send their week" }],
  },
  {
    title: "Exporting the week",
    screens: [{ name: "ws-export", alt: "The export for a week of approved hours" }],
  },
  {
    title: "A month of hours",
    screens: [{ name: "ws-month", alt: "The overview showing a month of hours" }],
  },
  {
    title: "Past weeks, saved sites and an approved change",
    screens: [
      { name: "ws-past-weeks", alt: "Past weeks" },
      { name: "ws-my-sites", alt: "Saved sites" },
      { name: "ws-change-approved", alt: "A change that was approved" },
    ],
  },
  {
    title: "Sharing a document",
    screens: [{ name: "ws-share-doc", alt: "Choosing who to share a document with" }],
  },
  {
    title: "Editing a site and who works there",
    screens: [{ name: "ws-edit-site", alt: "A site’s details and the people who work there" }],
  },
  {
    title: "Setting the pay week and overtime",
    screens: [{ name: "ws-pay-week", alt: "The pay week and overtime settings" }],
  },
];

/** One person: who they are, what they said, what they need, and their journey. */
function Persona({
  eyebrow,
  name,
  about,
  quote,
  needs,
  blockers,
  stages,
  edge,
}: {
  eyebrow: string;
  name: string;
  about: string;
  quote: string;
  needs: string;
  blockers: string;
  stages: Stage[];
  edge: [number, number];
}) {
  return (
    <Section>
      <Story tight eyebrow={eyebrow} title={`Designing for ${name}`} body={[about]} />
      <Column className="flex flex-col gap-6">
        <KeyLine quote>{quote}</KeyLine>
        <PointText title={`What ${name} needs`} text={needs} />
        <PointText title="What gets in the way" text={blockers} />
      </Column>
      <Journey
        id={name.toLowerCase()}
        stages={stages}
        edge={edge}
        caption={`How ${name} feels at each stage, with what I designed for it marked in lime.`}
      />
    </Section>
  );
}

function Measure({ label, text }: { label: string; text: string }) {
  return (
    <div className="flex flex-col gap-2 bg-fo-panel p-6">
      <p className="text-[14px] leading-5 text-pv-muted">{label}</p>
      <p className="text-[24px] font-medium leading-8 text-pv-fg">Being measured</p>
      <p className="text-[16px] leading-6 text-pv-muted">{text}</p>
    </div>
  );
}

export default function WorksheetsPage() {
  return (
    <Shell page="Worksheets">
      <Top
        title="Worksheets"
        lead={PROJECTS.worksheets.blurb}
        facts={["Sole designer", "Web app", "Shipped, in testing"]}
        points={[
          {
            title: "The week at a glance",
            text: "Hours worked, how many people worked, and how many timesheets are still due.",
          },
          {
            title: "A countdown to payroll",
            text: "It shows how long is left before payroll closes, with a button straight to the approvals.",
          },
          {
            title: "Who’s off",
            text: "Approved leave for the next five weeks sits underneath, so gaps in cover show up early.",
          },
        ]}
      >
        <Shot
          name="ws-cover"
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
            "More than 40 cleaners sent in their hours as photos of paper timesheets, and the owner typed them up at night. I designed and built the app that replaced both.",
            "The week runs Monday to Sunday, hours are due by 18:00 on Monday, and everyone is paid on Friday. That leaves a few days to collect, check and correct everything.",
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
            "The same hours pass through three people every week, and each needs something different from them. I wrote a persona and mapped a journey for each, and they shaped what I built.",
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
            title: "Kept it simpler than paper",
            text: "There’s nothing to install, a PIN instead of a password, and three labelled tabs.",
          },
          {
            title: "Designed it by building it",
            text: "I coded it with AI as I designed it, so awkward cases came up while they were still easy to change.",
          },
          {
            title: "Tested it with a new starter",
            text: "Watching someone use it for the first time found four problems in ten minutes.",
          },
        ]}
      />
      <Divider />

      <Persona
        eyebrow="The cleaner"
        name="Caitlin"
        about="Caitlin is 34 and has been a cleaner for six years, moving between several sites in a week. She has never used a work app, and worries about pressing the wrong thing and losing her hours."
        quote="“If it takes longer than writing it on paper, what’s the point?”"
        needs="To log hours in seconds, know the pay will be right, and book a day off without a back and forth."
        blockers="Things buried in menus, small text, and icons that aren’t clear."
        stages={CAITLIN}
        edge={[153.9, 28.4]}
      />
      <Divider />

      <Section>
        <Story
          eyebrow="The staff app"
          title="The week is the home screen"
          body={[
            "Every day sits along the top with its hours, even the empty ones, so nothing gets forgotten. One button shows the whole week to check and send. I left out clocking in and out. People forget to do it, some sites have no signal, and every one they miss is a correction for the owner to chase.",
          ]}
        />
        <Figure wide caption="The week on the left, and the check before it’s sent on the right.">
          <Phones
            panel="wide-2"
            screens={[
              { name: "ws-week", alt: "The week, with each day’s hours along the top" },
              { name: "ws-check", alt: "The whole week listed, with a button to send it" },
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
          <Figure caption="A usual shift waiting to be logged, and the form filled in from it.">
            <Phones
              panel="column"
              screens={[
                { name: "ws-usual", alt: "A day with a usual shift ready to log" },
                { name: "ws-usual-filled", alt: "The form with the site and times filled in" },
              ]}
            />
          </Figure>
        </Decision>
        <Decision
          title="Make a missing day easy to spot"
          body={[
            "Before a week is sent, every day is listed with its sites and hours, and the days with nothing logged say “No shifts”. Tapping a day goes back to it, so it can be fixed first. Once the week is sent, they can see who has it and the day they’ll be paid.",
          ]}
        >
          <Figure caption="The check before sending, and what they see after.">
            <Phones
              panel="column"
              screens={[
                { name: "ws-review", alt: "The week listed day by day, with no shifts on Saturday or Sunday" },
                { name: "ws-sent", alt: "The week sent, with who has it and when they’ll be paid" },
              ]}
            />
          </Figure>
        </Decision>
        <Decision
          title="Always show a saved week before adding it"
          body={[
            "Staff can save their usual week and use it again. The app shows every shift before adding any of them, so a normal week doesn’t end up in their pay when they were on holiday.",
          ]}
        >
          <Figure caption="Saved weeks, and the shifts inside one before it’s added.">
            <Phones
              panel="column"
              screens={[
                { name: "ws-saved-weeks", alt: "A list of saved weeks" },
                { name: "ws-saved-week", alt: "Every shift inside a saved week, with a button to add them" },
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
                { name: "ws-change-ask", alt: "A request for a later finish time, with a reason" },
                { name: "ws-change-declined", alt: "The declined request, with the owner’s reason" },
              ]}
            />
          </Figure>
        </Decision>
        <Decision
          title="Count holiday in hours"
          body={[
            "Shifts are different lengths, so a day off isn’t always the same amount. The app shows the hours left first, then what will be left before the request goes in.",
          ]}
        >
          <Figure caption="Holiday left, and a request adding up as days are picked.">
            <Phones
              panel="column"
              screens={[
                { name: "ws-holiday-left", alt: "The holiday screen, with the hours left at the top" },
                { name: "ws-holiday-request", alt: "Picking days off on a calendar, with the hours added up" },
              ]}
            />
          </Figure>
        </Decision>
      </Section>
      <Divider />

      <Persona
        eyebrow="The owner"
        name="Andrew"
        about="Andrew is 62 and started the company 12 years ago. There are more than 40 cleaners now, and the payroll admin gets done late at night in a spreadsheet."
        quote="“I need to trust the numbers without double-checking everything myself.”"
        needs="To approve or query a week in seconds, trust the holiday balances, and get the evenings back."
        blockers="Chasing timesheets, working out holiday by hand, and missed corrections that cost money."
        stages={ANDREW}
        edge={[146.6, 36.7]}
      />
      <Divider />

      <Section gap="decisions">
        <Column>
          <Heading eyebrow="Key decisions">Checking hours without the chasing</Heading>
        </Column>
        <Decision
          title="Put changes next to the hours they affect"
          body={[
            "Timesheets and leave requests share one list. When someone asks to change a time, the request sits on that day, and the week can’t be approved until the owner has accepted or rejected it.",
          ]}
        >
          <Figure caption="A change to a finish time, shown on the day it happened.">
            <Shot name="ws-approve-change" alt="A timesheet with a change request on one of its days" />
          </Figure>
        </Decision>
        <Decision
          title="Point out anything unusual"
          body={[
            "Working on a day that was booked off, or before a start date, is flagged on the day and again beside the approve button. The owner can still approve it, but doesn’t have to spot it.",
          ]}
        >
          <Figure caption="Hours logged on three days that were booked off.">
            <Shot name="ws-approve-flag" alt="A timesheet with three days flagged, and a warning beside the approve button" />
          </Figure>
        </Decision>
        <Decision
          title="Show leave clashes before approving"
          body={[
            "The whole team’s leave is on one calendar, with pending requests in amber. The owner can see who else is off before saying yes.",
          ]}
        >
          <Figure caption="Approved and pending leave in one month.">
            <Shot name="ws-leave-calendar" alt="A month of the team’s leave, with pending requests in amber" />
          </Figure>
        </Decision>
        <Points
          items={[
            {
              title: "Approve one week at a time",
              text: "I left out an approve all button, because every week turns into someone’s pay. Approving moves straight to the next person, with five seconds to undo it.",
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
        about="Caroline is 47 and runs payroll for six small businesses. Each one sends its hours in a different way, and the deadlines don’t move."
        quote="“Give me clean numbers on time.”"
        needs="An export in the right format, hours that are final once they’re approved, and everything on time without chasing Andrew."
        blockers="Formats that keep changing, corrections halfway through a payroll run, and holiday that’s hard to work out."
        stages={CAROLINE}
        edge={[154.6, 32.6]}
      />
      <Divider />

      <Section gap="decisions">
        <Column>
          <Heading eyebrow="Key decisions">Hours that are final</Heading>
        </Column>
        <Decision
          title="Show who would be left out"
          body={[
            "Closing the week locks everyone’s hours. Before that happens, the app shows who hasn’t sent and who’s still waiting for approval, and says that their hours will move to the next week’s pay.",
          ]}
        >
          <Figure caption="Closing the week early, with 14 people still to send.">
            <Shot name="ws-close-week" alt="A warning before closing the week, listing who would be left out" />
          </Figure>
        </Decision>
        <Decision
          title="Match the sheet payroll already uses"
          body={[
            "Payroll is run by someone who looks after several businesses, each with its own format. The export matches the sheet they already keep, column for column, so there’s nothing to reformat.",
          ]}
        >
          <Figure caption="A closed week, ready to export.">
            <Shot name="ws-week-closed" alt="A closed week in the payroll page, with an export button" />
          </Figure>
        </Decision>
        <Points
          items={[
            {
              title: "Keep the dates the way they were",
              text: "The export uses US dates, because that’s how the payroll sheet already works. Tidying them up would have made more work at the other end.",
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
              { name: "ws-late-time", alt: "A reminder that there’s still time to send last week" },
              { name: "ws-late-next", alt: "A late week, with its new payday" },
              { name: "ws-week-dark", alt: "The week in dark mode" },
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
            {
              title: "Easy to read and tap",
              text: "I checked the staff app against WCAG 2.1 AA. The scan came back clean, so I also went through it by keyboard and with text at 200%, which found things the scan had missed.",
            },
          ]}
        />
      </Section>
      <Divider />

      <Section>
        <Story
          tight
          eyebrow="Testing"
          title="Shipped, with testing in progress"
          body={[
            "Worksheets has shipped, and testing is still going. The first test was with a new starter using it for the first time. It found four problems in ten minutes, and I changed all four.",
          ]}
        />
        <Points
          items={[
            {
              title: "One button to save",
              text: "There were two buttons at the end of the form, and the new starter stopped to choose between them. Now there’s one.",
            },
            {
              title: "24-hour times",
              text: "The time picker used AM and PM while the rest of the app used 24-hour times. Now they match.",
            },
            {
              title: "A bigger time picker",
              text: "The times were hard to hit, so the rows got taller and five show at once instead of three.",
            },
            {
              title: "A bigger way to add hours",
              text: "Adding hours to an empty day was a small text link. I made the whole row a button.",
            },
          ]}
        />
        <Figure caption="The time picker after the first test, and choosing a site.">
          <Phones
            panel="column"
            screens={[
              { name: "ws-time-picker", alt: "The time picker, with five times showing" },
              { name: "ws-site-picker", alt: "A list of sites to choose from" },
            ]}
          />
        </Figure>
        <Decision
          title="What walking through every task found"
          body={["Going through each task as a cleaner, the owner and payroll turned up more to fix."]}
        >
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
            ]}
          />
        </Decision>
        <Decision
          title="What I’m measuring now"
          body={[
            "The main thing I want to know is how much time it saves. I’m comparing how long a week’s payroll took before Worksheets with how long it takes now.",
          ]}
        >
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <Measure label="Before" text="Photos of paper timesheets, typed into a spreadsheet" />
            <Measure label="Now" text="Approved weeks, exported to the payroll sheet" />
          </div>
        </Decision>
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
