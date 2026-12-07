import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { WorkGrid } from "@/components/WorkGrid";
import { featuredWorks } from "@/data/works";

export function SelectedWork() {
  return (
    <section
      id="work"
      className="section-pad texture-paper relative overflow-hidden"
      aria-labelledby="selected-work-title"
    >
      <div className="container-kk">
        <div className="work__head">
          <div>
            <Reveal>
              <span className="eyebrow text-teal-dark">Selected work</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="selected-work-title" className="display work__title">
                Ideas,{" "}
                <em className="serif-accent work__title-accent">
                  made visible.
                </em>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <p className="work__lede">
              A small selection of recent projects across print, editorial,
              social media, and merchandise — each one built around a clear
              idea.
            </p>
          </Reveal>
        </div>

        <WorkGrid works={featuredWorks} />

        <Reveal className="work__foot" delay={100}>
          <p>
            A few pieces from the studio. Explore the full collection of
            projects, campaigns, and printed matter.
          </p>
          <Link to="/work" className="link-arrow">
            View all work
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
