import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";

export function NextCTA({
  eyebrow,
  title,
  accent,
  copy,
  label,
  to,
  id = "next-cta-title",
}) {
  return (
    <section className="next-cta texture-paper" aria-labelledby={id}>
      <div className="next-cta__arcs" aria-hidden="true" />

      <div className="container-kk next-cta__inner">
        <Reveal>
          <span className="eyebrow text-teal-dark">{eyebrow}</span>
        </Reveal>

        <Reveal delay={80}>
          <h2 id={id} className="display next-cta__title">
            {title}{" "}
            <em className="serif-accent text-teal-dark">{accent}</em>
          </h2>
        </Reveal>

        <Reveal delay={140}>
          <p className="next-cta__copy">{copy}</p>
        </Reveal>

        <Reveal delay={200}>
          <Button as={Link} to={to} variant="green" size="lg">
            {label}
            <ArrowRight size={17} aria-hidden="true" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
