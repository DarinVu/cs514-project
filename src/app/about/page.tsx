import type { Metadata } from "next";
import { Card, CardTitle } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "About Us · SDSU Food" };

const DOWNLOADS = [
  {
    href: "/docs/technical-overview.pdf",
    title: "Technical Overview",
    description: "Design, implementation, and database concepts behind the app.",
  },
  {
    href: "/docs/overview-and-user-instructions.pdf",
    title: "Overview & User Instructions",
    description: "Product overview and a guide to using SDSU Food.",
  },
] as const;

const TEAM = [
  { name: "Arthur", role: "Chief Strategist" },
  { name: "Darin", role: "Chief Technical Lead" },
  { name: "Nester", role: "Client Relations Lead" },
  { name: "Orgun", role: "Cross-functional Lead" },
  { name: "Skyler", role: "Chief Database Designer" },
] as const;

/** One entry per team member; each string in `paragraphs` renders as its own paragraph. */
const BLOG: { author: string; paragraphs: string[] }[] = [
  {
    author: "Darin",
    paragraphs: [
      "SDSU Food is a site that helps SDSU students find places to eat and gives them the information they need to choose between the dining spots on campus. What makes it original is the kind of information students can get, especially live updates on wait times at each eatery. Yelp and Google show \"typical wait times\" for certain hours and days, but those estimates don't update in real time the way ours do. Our wait times come from the students themselves: anyone standing in line can submit a quick report of how busy a place is and how long they waited. Each new report changes the live wait time and busyness level that everyone else sees. This works because of the SDSU community and students' willingness to help each other, which general-public sites built for everyone can't count on.",
      "Beyond live wait times, SDSU Food gives students what they need to decide where to eat. The Discover page lets students search for eateries and sort them by rating, wait time, or price, and filter for places that are open now, accept meal plans, have deals running, or offer vegetarian and vegan options. Each eatery has its own page with its menu, hours, ratings, and reviews from other students, plus a chart of how busy it typically gets throughout the day. The Analytics page goes further and shows the busiest and quietest times of day and week for each eatery, so students can plan around the rush instead of walking into it. We also highlight each day's deals, so students on a budget can see right away where they'll get the most for their money. Students can create an account and sign in to post reviews and wait reports, which keeps the information tied to real members of the community.",
      "Building SDSU Food was a full-stack effort that taught our team a lot about connecting a front end to a real database. We built the front end with Next.js, React, and TypeScript and deployed it on Vercel, so every update we push goes live automatically. Our data lives in a Supabase database, where we wrote SQL functions that do the heavy lifting, such as calculating live wait-time estimates on the server instead of in the browser. Connecting the two meant working through real-world problems, like getting the website to read the database correctly, adding secure sign-in, and making sure every time was shown in Pacific time rather than the servers' default UTC. Each of these problems pushed us to understand how the pieces of a modern web app fit together. As more students submit reports, SDSU Food will keep getting more accurate, and that's what makes it something students at SDSU can rely on.",
    ],
  },
  {
    author: "Nester",
    paragraphs: [
      "SDSU Food is a web-based dining discovery application that is designed to help San Diego State University students make more informed decisions about where and when to eat on campus. The application allows users to explore nearby dining locations, view menus and prices, compare restaurant ratings, and check estimated wait times and crowd levels. One of the main reasons behind the development of our application was the limited amount of time students have between classes. Students may not always have enough time to walk across campus and wait in line for food before attending their next class. By providing students with this information beforehand, we hope to reduce the amount of time students spend searching for a place to eat while also allowing them to explore different dining options around campus.",
      "I believe that our project is unique because of its integration of social features with dining analytics, allowing users to understand and interpret dining activity through a more interactive, user-friendly experience. Students are able to contribute to the application by submitting wait-time reports, leaving reviews, and interacting with other students through the Friends page. The integration of dining analytics also allows students to understand how dining activity varies throughout different hours and days of the week. Throughout the development of our application, we received feedback regarding the reliability of student-reported wait times. To address this feedback, our team incorporated reporting restrictions and a method of calculating estimated wait times based on more recent reports, allowing us to reduce the influence of repeated and outdated submissions.",
      "By combining community tabs, dining analytics, and social interaction into a single website that is designed for the SDSU students we provide a unique and useful experience. As the Client Relations Lead, my main responsibilities throughout the development of our project included developing the product overview and user instructions, updating the About webpage, and incorporating feedback that we received throughout the semester. I also contributed to the generation of additional seed data using Python to provide our database with more sample wait-time reports for dining analytics. Through these contributions, I was able to gain a better understanding of how database systems can be integrated into a web application and how feedback can influence the development of a product. We hope that SDSU Food will continue to develop into a useful resource that students can incorporate into their everyday lives on campus.",
    ],
  },
  {
    author: "Orgun",
    paragraphs: [
      "Our project, SDSU Food, is a website that helps students figure out where to eat around campus. You can see every eatery in one place with its rating, prices, hours, and how busy it is right now, plus any deals running that day. You can sort by top rated, shortest wait, or cheapest, and filter for places that are open right now, take the meal plan, have a deal, or have vegetarian or vegan food. What makes it different from Yelp or Google Maps is that it's built only for SDSU and the wait times come from students themselves. Google can tell you a place is usually busy around noon, but it can't tell you that the line at Trujillo's is 18 minutes right now.",
      "As the Cross-functional Lead, I helped out wherever two parts of the project had to connect. Near the end of the semester I also added two features to the Discover page. The first one is the Open now filter. It sounds easy, but our server runs on UTC time, so if I had just used the server's clock, every place would have been off by eight hours. Now it checks the hours on San Diego time, and it also works for places that stay open past midnight. The second one is a diet filter for vegetarian and vegan food. Every eatery in our data had at least one vegetarian dish, so the filter alone didn't hide anything, which is why every card now shows how many dishes match. After that I rewrote our technical overview so it actually describes the final version of the app.",
      "The biggest change since our first version is that the site now runs on our Supabase database instead of only sample data. Wait reports and reviews actually get saved now, and the current wait is the median of the reports from the last 45 minutes, so one weird report or an old one doesn't mess up the number. You can also only report the same place once every 10 minutes, which came straight from the feedback we got after our presentation. The charts need a lot more reports before they really mean something. So if you're stuck in a line at the Union, take ten seconds and report it. The next person will thank you.",
    ],
  },
  {
    author: "Arthur",
    paragraphs: [
      "SDSU food is a critical tool that can help students streamline their schedule! It’s quite noticeable how during specific time periods, popular class blocks on weekdays flood the campus eateries with high levels of traffic, which often can disappear in a matter of a half-hour. By creating a hub that tracks all the relevant information, students can decide where and when to eat much more effectively, saving time and money, while boosting satisfaction and efficiency. Users have access to critical, time-sensitive information like student-reported waiting times and traffic, active deals, and open hours, along with the help of long-term data like prices, ratings, reviews, convenience, etc. With all of this data and the eating history of each user, the app can even use the current day, time, & history to make judgements and recommendations, alleviating the burden off the student, who already has enough to worry about!",
    ],
  },
  {
    author: "Skyler",
    paragraphs: [
      "SDSU Food solves a problem so pervasive at SDSU that it begs the question: “Why hasn’t someone done this?” When you use SDSU Food, you are armed with knowledge as a convenience that keeps you from spending an entire class period hungry. When you use SDSU Food while hungry in class, you can answer the question “where to next?” without letting that thought consume you instead. When you use SDSU Food, you are given a certainty that you couldn’t have otherwise had. You have your next pit-stop for food planned out for you, and all you need to worry about is getting back to the classes that you have chosen to be in. You get to spend more time doing what you actually came here for, and less time worrying about something so menial as filling up between classes.",
      "How does SDSU Food simplify lunch? It puts all your options in one place. The discover page shows you what’s open and how busy each place is everywhere on campus. You don’t have to click a button. What if you’re not sure? Then you can get to clicking. Each card on the discover page gives you a little more. Want to make sure the live waits are accurate? Click on a card. You will be able to see historical data showing what the typical busyness by hour looks like. Forgot what’s on the menu? Click! Are you shopping for prices? One click away too. Curious about how recent changes have affected a place? The comment section is a great way to learn from your peers ahead of time! This section is shown to you sorted by recency, so all the newest updates will be there, alongside their ratings of course.",
      "All of this is great. But what about those who want to know what things look like a day in advance? In addition to the historical peaks by hours, the Analytics page gives you a closer look at peaks by day of the week. Here you can plan for where you want to go on each day. Want to know what is close to your new classes for the next semester? Try out our map! Have dietary restrictions? Our map has search and filters too! Just like the analytics page. So whether you are planning in the last five minutes of class, or whether you want to make a plan for the new semester, SDSU Food has got your back. Just make sure to give back too. Whenever you go for a bite to eat, make a report. It takes 2 seconds. Click your restaurant, click one of the four busyness tags, and drag the slider to the approximate wait time. That’s it! Now get ready to enjoy never waiting in peak rush hour lines again!",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="Who we are, what we're building, and the documentation behind it."
      />

      <div className="grid gap-4">
        <Card>
          <CardTitle>Our Mission</CardTitle>
          <p className="text-sm text-muted">
            We at SDSU Food strive to ensure that students do not have to
            sacrifice good nutrition in the pursuit of education. Our mission
            is to provide a clean, easy-to-use, community-driven web application
            that helps students determine how busy on-campus restaurants and
            eateries are. By providing estimated wait times and dining
            information, we hope to reduce congestion within campus dining
            areas and allow students to make better use of their time between
            classes. We believe that students who have enough time to enjoy
            a meal are better prepared to succeed in the classroom.
          </p>
        </Card>

        <Card>
          <CardTitle>Meet the Team</CardTitle>
          <ul className="grid gap-2 text-sm">
            {TEAM.map(({ name, role }) => (
              <li key={name} className="flex justify-between gap-4">
                <span>{name}</span>
                <span className="text-muted">{role}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardTitle>The Solution (Value)</CardTitle>
          <p className="text-sm text-muted">
            Maintaining accurate dining activity information requires
            participation from the community that we serve. As SDSU
            students, we understand the difficulties of finding time
            to eat between classes because it is our very own community
            that we seek to serve. SDSU Food brings together restaurant
            information, menus, prices, dining deals, ratings, and
            student-reported wait times into a single web application.

            Throughout development, our team worked toward integrating
            a database to support student accounts, reviews, wait-time
            reports, and dining analytics. By combining these features,
            we hope to give students the information they need to make
            better dining decisions and reduce the time spent searching
            for a place to eat on campus.
          </p>
        </Card>
        <Card>
          <CardTitle>Product Vision</CardTitle>
          <p className="text-sm text-muted">
            Our vision for SDSU Food is to establish a centralized
            dining resource that students can rely on throughout their
            time at SDSU. As more students contribute to the application,
            we hope to provide more useful dining information and
            recommendations based on their needs and preferences.
            In the future, we hope to introduce push notifications,
            public API access, and improved recommendations to further
            assist students in making dining decisions.
          </p>
        </Card>
        <Card>
          <CardTitle>Improvements Based on Feedback</CardTitle>
          <p className="text-sm text-muted">
            Throughout the development of SDSU Food, our team received
            feedback regarding the reliability of student-reported wait
            times. One concern was that students could submit multiple
            reports within a short period of time, while another was
            that older reports could affect the accuracy of current
            wait-time estimates.
          </p>
          <p className="mt-2 text-sm text-muted">
            To address these concerns, our final database implementation
            includes a reporting limit of one submission per user, per
            eatery, every ten minutes. Current wait-time estimates are
            calculated using the median of reports submitted within the
            previous 45 minutes. These improvements are intended to
            provide students with more reliable dining information.
          </p>
        </Card>
        <Card>
          <CardTitle>Downloads</CardTitle>
          <ul className="grid gap-3 sm:grid-cols-2">
            {DOWNLOADS.map(({ href, title, description }) => (
              <li key={href}>
                <a
                  href={href}
                  download
                  className="block rounded-lg border border-border p-4 transition-colors hover:bg-surface-muted"
                >
                  <span className="font-medium text-accent">{title} (PDF)</span>
                  <span className="mt-1 block text-sm text-muted">
                    {description}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardTitle>Summary of Work Without AI</CardTitle>
          <p className="text-sm text-muted">
            Throughout the development of SDSU Food, our team was
            responsible for identifying the problem, researching campus
            dining needs, establishing product requirements, and
            designing the database structure. This included creating
            the entity-relationship model, normalizing the database,
            developing the 12-table relational schema, and implementing
            SQL views, functions, triggers, constraints, and row-level
            security.
          </p>
          <p className="mt-2 text-sm text-muted">
            Our team also contributed to database integration,
            authentication, product evaluation, and incorporating
            feedback received throughout the semester. AI was used
            to assist with initial frontend development, sample data,
            debugging, and documentation. Suggestions provided by AI
            were reviewed and evaluated by our team.
          </p>
        </Card>

        <Card>
          <CardTitle>Blog</CardTitle>
          <div className="grid gap-5">
            {BLOG.map(({ author, paragraphs }) => (
              <article key={author}>
                <h3 className="mb-2 text-sm font-semibold">{author}</h3>
                <div className="space-y-3">
                  {paragraphs.map((text, i) => (
                    <p key={i} className="text-sm leading-relaxed text-muted">
                      {text}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
