import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { GalleryModal } from "@/components/GalleryModal";
import { Reveal } from "@/components/Reveal";
import { getGalleryImages } from "@/data/works";

export function WorkGrid({ works, className = "" }) {
  const [selectedWork, setSelectedWork] = useState(null);

  return (
    <>
      <div className={`work__grid ${className}`.trim()}>
        {works.map((work, index) => {
          const designCount = getGalleryImages(work).length;

          return (
            <Reveal key={work.id} delay={60 + (index % 3) * 55}>
              <button
                type="button"
                className="work-card group"
                onClick={() => setSelectedWork(work)}
                aria-haspopup="dialog"
                aria-label={`View ${work.title} gallery`}
              >
                <span className="work-card__media">
                  <img
                    src={work.cover}
                    alt={work.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="work-card__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="work-card__count" aria-hidden="true">
                    {designCount} {designCount === 1 ? "design" : "designs"}
                  </span>
                  <span className="work-card__view" aria-hidden="true">
                    View gallery
                    <ArrowUpRight size={13} />
                  </span>
                </span>

                <span className="work-card__meta">
                  <span>
                    <span className="work-card__title">{work.title}</span>
                    <span className="work-card__category">
                      {work.category}
                      {work.year ? ` · ${work.year}` : ""}
                    </span>
                  </span>
                  <span className="work-card__plus" aria-hidden="true">
                    <Plus size={14} />
                  </span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>

      {selectedWork && (
        <GalleryModal
          key={selectedWork.id}
          work={selectedWork}
          onClose={() => setSelectedWork(null)}
        />
      )}
    </>
  );
}
