import { NextCTA } from "@/components/NextCTA";
import { FacebookFeed } from "@/sections/FacebookFeed";
import { Hero } from "@/sections/Hero";
import { SelectedWork } from "@/sections/SelectedWork";
import { Services } from "@/sections/Services";

export function Home() {
  return (
    <>
      <Hero />
      <FacebookFeed />
      <Services showIntro={false} />
      <SelectedWork />
      <NextCTA
        id="home-cta-title"
        eyebrow="The next page"
        title="Get to know"
        accent="the studio."
        copy="See the story behind Kenvas Kreatives, the person behind the canvas, and the way a project comes together from first idea to final file."
        label="Meet the studio"
        to="/about"
      />
    </>
  );
}
