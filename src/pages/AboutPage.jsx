import { NextCTA } from "@/components/NextCTA";
import { About } from "@/sections/About";
import { Process } from "@/sections/Process";
import { Studio } from "@/sections/Studio";

export function AboutPage() {
  return (
    <>
      <Studio />
      <About />
      <Process />
      <NextCTA
        id="about-cta-title"
        eyebrow="The next page"
        title="Explore the"
        accent="work."
        copy="A closer look at recent projects — brand identities, publications, campaigns, and objects made for people, schools, events, and small businesses."
        label="View the work"
        to="/work"
      />
    </>
  );
}
