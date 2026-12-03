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

const BLOG = [
  {
    author: "Darin",
    body: "SDSU Food is a site that will help students at SDSU find places to eat while also giving them information about all the dining sites on campus that will help the students make the decision of where to eat. One of the main things that makes this site original is the information that students can get. For example, live updates on wait times at different places to eat on campus. Yelp and Google have things such as “typical wait times” for certain hours/days but these are not updating live like our site will be. What makes this possible is the SDSU community and willingness for students to help other students out, whereas other sites are for the general public and aren’t specifically there to help out a single community.",
  },
  {
    author: "Nester",
    body: "SDSU Food is a web-based dining discovery application designed to help San Diego State University students make more informed decisions about where and when to eat on campus. The application allows users to explore dining locations, view menus and prices, compare restaurant ratings, and check estimated wait times and crowd levels. I believe that our project is unique because of its integration of social features with dining analytics, allowing users to understand dining activity through a more interactive and user-friendly experience. As the Client Relations Lead, I focused on improving the product overview, user instructions, and incorporating feedback received throughout development. Based on this feedback, our team introduced improvements to the reliability of wait-time reporting and the overall user experience. By combining these features into a single website designed for SDSU students, we hope to provide a useful resource for the campus community.",
  },
  {
    author: "Orgun",
    body: "Our project, SDSU Food, is a website that helps students figure out where to eat around campus. You can see all the eateries in one place with their ratings, prices, hours, and how busy they are right now, plus any deals running that day. You can sort by top rated, shortest wait, or cheapest, and filter for places that take the meal plan or have a deal. What makes it different from Yelp or Google Maps is that it's built only for SDSU and the wait times come from students themselves. If you see a long line at Trujillo's, you can report it and everyone else knows before they walk over. Google can tell you a place is \"usually busy,\" but it can't tell you that the line at the Union is 18 minutes right now. Since the reports go into our database, the data gets better the more people use it, and features like the meal plan filter and the friends page make it feel made for students instead of tourists.",
  },
  {
    author: "Arthur",
    body: "SDSU food is a critical tool that can help students streamline their schedule! It’s quite noticeable how during specific time periods, popular class blocks on weekdays flood the campus eateries with high levels of traffic, which often can disappear in a matter of a half-hour. By creating a hub that tracks all the relevant information, students can decide where and when to eat much more effectively, saving time and money, while boosting satisfaction and efficiency. Users have access to critical, time-sensitive information like student-reported waiting times and traffic, active deals, and open hours, along with the help of long-term data like prices, ratings, reviews, convenience, etc. With all of this data and the eating history of each user, the app can even use the current day, time, & history to make judgements and recommendations, alleviating the burden off the student, who already has enough to worry about!",
  },
  {
    author: "Skyler",
    body: "If you have ever left a lecture, starving, with only 30 minutes to get food before your next class, then you know the pain of crossing campus, wasting your passing period, and finding a line too long to wait in. Leaving an eatery hungry because you just don’t have time to wait in those lines is a painful problem. What we intend to do with SDSU Food is to solve that problem: we’ll take away the guesswork, and give you back time. With SDSU Food, you can check and see how long the wait times are at eateries across campus before embarking on your journey. While yelp may tell you what to expect with regards to a restaurant’s quality, it doesn’t tell you what live foot traffic looks like. SDSU students have likely been to many of these eateries before. Mostly, they know what they want, they don’t need a yelp, they just want to know if they have time. With SDSU Food, you can check the activity at a restaurant, and find limited time deals. While SDSU Food prioritizes live data, we also want to support students that don’t know what they want. Hence, on top of live data, we provide yelp-like information for students new to SDSU (i.e. freshman, transfers, or exchange students). Whoever you are, if you’re at SDSU, then SDSU Food is for you.",
  },
] as const;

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
            {BLOG.map(({ author, body }) => (
              <article key={author}>
                <h3 className="mb-1 text-sm font-semibold">{author}</h3>
                <p className="text-sm text-muted">{body}</p>
              </article>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
