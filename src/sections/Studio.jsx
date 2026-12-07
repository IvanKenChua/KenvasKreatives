import { ArrowDownRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";

const facts = [
  {
    label: "Based in",
    value: "Legazpi City, Philippines",
  },
  {
    label: "Working",
    value: "With clients everywhere",
  },
  {
    label: "Focus",
    value: "Brand, print, social, merch",
  },
];

export function Studio() {
  return (
    <section
      id="studio"
      className="section-pad page-first texture-paper overflow-hidden"
      aria-labelledby="studio-title"
    >
      <div className="container-kk">
        <div className="studio__grid">
          <div className="studio__copy">
            <Reveal>
              <span className="eyebrow text-teal-dark">The studio</span>
            </Reveal>

            <Reveal delay={80}>
              <h1 id="studio-title" className="display studio__title">
                A small studio with a{" "}
                <em className="serif-accent text-teal-dark">
                  wide canvas.
                </em>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <div className="studio__body">
                <p>
                  <strong className="text-teal-dark">Kenvas Kreatives</strong>{" "}
                  is an independent design practice built around one belief: a
                  good idea deserves to be seen clearly. I work with people and
                  small businesses to turn rough thoughts into identities,
                  publications, campaigns, and objects that feel considered.
                </p>
                <p>
                  No layers of account managers, no one-size-fits-all
                  templates. Just direct collaboration with the designer doing
                  the work — from the first sketch to the final file.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <Link to="/about#how-it-works" className="link-arrow studio__link">
                See how the studio works
                <ArrowDownRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <Reveal className="studio__visual" delay={160}>
            <div className="studio__card">
              <div className="studio__mark-wrap">
                <span className="studio__mark-glow" aria-hidden="true" />
                <img
                  src="/brand/kenvas-mark.svg"
                  alt="Kenvas Kreatives monogram"
                  className="studio__mark studio__mark--ink"
                  width="595"
                  height="666"
                />
                <img
                  src="/brand/kenvas-mark-light.svg"
                  alt=""
                  className="studio__mark studio__mark--paper"
                  width="595"
                  height="666"
                />
              </div>

              <dl className="studio__facts">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="studio__note">
              <Sparkles
                size={16}
                className="shrink-0 text-teal-dark"
                aria-hidden="true"
              />
              Every idea deserves a canvas.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
