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
        eyebrow="Like what you see?"
        title="Let's make"
        accent="something together."
        copy="Tell me what you are working on — a new brand, an event, a publication, or something that does not fit a category yet."
        label="Start a project"
        to="/start-project"
      />
    </>
  );
}
