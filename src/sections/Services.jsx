import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { services } from "@/data/services";

export function Services({ showIntro = true }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="services"
      className="section-pad texture-paper bg-paper-2"
      aria-labelledby={showIntro ? "services-title" : "what-we-make-title"}
    >
      <div className="container-kk">
        <div
          className={`services__grid ${
            showIntro ? "" : "services__grid--solo"
          }`.trim()}
        >
          {showIntro && (
            <div className="services__intro">
              <Reveal>
                <span className="eyebrow text-teal-dark">The studio</span>
              </Reveal>

              <Reveal delay={80}>
                <h2 id="services-title" className="display services__title">
                  A small studio with a{" "}
                  <em className="serif-accent">wide canvas.</em>
                </h2>
              </Reveal>

              <Reveal delay={140}>
                <div className="services__copy">
                  <p>
                    Kenvas Kreatives is an independent design practice built
                    around one belief: a good idea deserves to be seen clearly.
                    I work with people and small businesses to turn rough
                    thoughts into identities, publications, campaigns, and
                    objects that feel considered.
                  </p>
                  <p>
                    No layers of account managers, no one-size-fits-all
                    templates. Just direct collaboration with the designer
                    doing the work — from the first sketch to the final file.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <Link
                  to="/about#how-it-works"
                  className="link-arrow services__link"
                >
                  See how the studio works
                  <ArrowDownRight size={15} aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          )}

          <div className="services__list">
            {showIntro ? (
              <Reveal>
                <span className="eyebrow text-teal-dark">What we make</span>
              </Reveal>
            ) : (
              <div className="work__head services__head">
                <div>
                  <Reveal>
                    <span className="eyebrow text-teal-dark">
                      What we make
                    </span>
                  </Reveal>
                  <Reveal delay={80}>
                    <h2 id="what-we-make-title" className="display work__title">
                      The right canvas for{" "}
                      <em className="serif-accent work__title-accent">
                        every idea.
                      </em>
                    </h2>
                  </Reveal>
                </div>
                <Reveal delay={140}>
                  <p className="work__lede">
                    From brand identities and social media to print,
                    presentations, and custom merchandise — a closer look at
                    what the studio can make for you.
                  </p>
                </Reveal>
              </div>
            )}

            <div className="services__items">
              {services.map((service, index) => {
                const isOpen = openIndex === index;
                const panelId = `service-panel-${index}`;
                const triggerId = `service-trigger-${index}`;

                return (
                  <Reveal
                    key={service.title}
                    className="service-item"
                    delay={70 + index * 50}
                    data-open={isOpen}
                  >
                    <button
                      type="button"
                      id={triggerId}
                      className="service-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    >
                      <span className="service-item__num" aria-hidden="true">
                        0{index + 1}
                      </span>
                      <span className="service-item__name">
                        {service.title}
                      </span>
                      <span className="service-item__plus" aria-hidden="true">
                        <Plus size={15} />
                      </span>
                    </button>

                    <div
                      id={panelId}
                      className="service-item__panel"
                      role="region"
                      aria-labelledby={triggerId}
                    >
                      <div className="service-item__panel-inner">
                        <div className="service-item__body">
                          <p>{service.description}</p>
                          <ul className="service-item__tags">
                            {service.tags.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="services__foot" delay={320}>
              <p>
                Not sure where your project fits? That is what the first
                conversation is for.
              </p>
              <Link to="/start-project" className="link-arrow">
                Start a project
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
