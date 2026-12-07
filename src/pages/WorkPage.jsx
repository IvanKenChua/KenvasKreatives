import { useMemo, useState } from "react";
import { NextCTA } from "@/components/NextCTA";
import { Reveal } from "@/components/Reveal";
import { WorkGrid } from "@/components/WorkGrid";
import { workCategories, works } from "@/data/works";

export function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredWorks = useMemo(
    () =>
      activeCategory === "All"
        ? works
        : works.filter((work) => work.category === activeCategory),
    [activeCategory]
  );

  return (
    <>
      <section
        className="section-pad page-first texture-paper"
        aria-labelledby="work-page-title"
      >
        <div className="container-kk">
          <div className="work-page__head">
            <Reveal>
              <span className="eyebrow text-teal-dark">
                The full collection
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 id="work-page-title" className="display work-page__title">
                Ideas,{" "}
                <em className="serif-accent work-page__accent">
                  made visible.
                </em>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="work-page__lede">
                Identity, print, social media, presentations, and merchandise —
                a closer look at the work made for people, schools, events, and
                small businesses.
              </p>
            </Reveal>
          </div>

          <Reveal className="work-filters" delay={200}>
            <div
              className="work-filters__chips"
              role="group"
              aria-label="Filter work by category"
            >
              {workCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-chip ${
                    category === activeCategory ? "is-active" : ""
                  }`}
                  aria-pressed={category === activeCategory}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <p className="work-filters__count" aria-live="polite">
              {filteredWorks.length}{" "}
              {filteredWorks.length === 1 ? "project" : "projects"}
            </p>
          </Reveal>

          <div className="work-page__grid">
            <WorkGrid works={filteredWorks} />
          </div>
        </div>
      </section>

      <NextCTA
        id="work-cta-title"
        eyebrow="Have a project in mind?"
        title="Let's create"
        accent="something extraordinary."
        copy="Whether it is a brand, a publication, a campaign, or a piece of merchandise, every good project starts with a simple conversation."
        label="Start a project"
        to="/start-project"
      />
    </>
  );
}
