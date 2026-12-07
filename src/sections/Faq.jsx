import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We cover logo design, brand identity, social media graphics and pubmats, menu and brochure layouts, invitations, print materials, publication layouts, merchandise design, and other creative services. If your project does not fit a category, message us anyway — we will find the right shape for it.",
  },
  {
    question: "How much do your services cost?",
    answer:
      "Rates depend on the type of design, the quantity, the complexity, and the project requirements. Send us your project details and we will prepare a custom quotation.",
  },
  {
    question: "How do I place an order?",
    answer:
      "Send us the type of design you need, the project details, the quantity, your preferred deadline, and any references or pegs. We will review the request and guide you through the next steps. The form above is the quickest way to start.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Turnaround depends on the type and complexity of the project, the quantity, and our current workload. Share your preferred deadline and we will check our availability before committing to a schedule.",
  },
  {
    question: "Do you offer printing services?",
    answer:
      "For now, we focus on design and layout only. Printing and production may be available in the future, so stay tuned for updates.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faqs"
      className="section-pad texture-paper bg-paper-2 faq"
      aria-labelledby="faq-title"
    >
      <div className="container-kk">
        <div className="work__head faq__head">
          <div>
            <Reveal>
              <span className="eyebrow text-teal-dark">FAQs</span>
            </Reveal>

            <Reveal delay={80}>
              <h2 id="faq-title" className="display work__title">
                Questions,{" "}
                <em className="serif-accent work__title-accent">answered.</em>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <p className="work__lede">
              A few things people usually ask before starting a project. If
              your question is not here, the form above is the quickest way to
              ask.
            </p>
          </Reveal>
        </div>

        <div className="faq__list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const triggerId = `faq-trigger-${index}`;

            return (
              <Reveal
                key={faq.question}
                className="faq__item"
                delay={80 + index * 60}
                data-open={isOpen}
              >
                <h3 className="faq__question">
                  <button
                    type="button"
                    id={triggerId}
                    className="faq__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span className="faq__num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="faq__label">{faq.question}</span>
                    <span className="faq__plus" aria-hidden="true">
                      <Plus size={15} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  className="faq__panel"
                  role="region"
                  aria-labelledby={triggerId}
                >
                  <div className="faq__panel-inner">
                    <p className="faq__answer">{faq.answer}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
