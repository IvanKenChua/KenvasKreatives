import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import { getGalleryImages } from "@/data/works";

export function GalleryModal({ work, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const closeRef = useRef(null);
  const panelRef = useRef(null);
  const thumbRef = useRef(null);
  const images = useMemo(() => getGalleryImages(work), [work]);
  const hasMultiple = images.length > 1;

  const showPrevious = useCallback(() => {
    setActiveIndex((index) => (index === 0 ? images.length - 1 : index - 1));
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index === images.length - 1 ? 0 : index + 1));
  }, [images.length]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus();
    }, 40);

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
        return;
      }

      if (event.key === "ArrowRight") {
        showNext();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll('a[href], button:not([disabled])')
      ).filter((element) => element.getBoundingClientRect().width > 0);

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [onClose, showNext, showPrevious]);

  useEffect(() => {
    if (!hasMultiple || !thumbRef.current) return;
    const activeThumb = thumbRef.current.children[activeIndex];
    activeThumb?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeIndex, hasMultiple]);

  return (
    <div
      className="modal"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="gallery-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gallery-title"
      >
        <div className="gallery-panel__head">
          <div>
            <span className="gallery-panel__eyebrow">
              {work.category}
              {work.year ? ` · ${work.year}` : ""}
            </span>
            <h3 id="gallery-title" className="gallery-panel__title">
              {work.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="modal__close gallery-panel__close"
            onClick={onClose}
            aria-label="Close project gallery"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="gallery-stage">
          <img
            src={images[activeIndex]}
            alt={`${work.title} — design ${activeIndex + 1}`}
            decoding="async"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                className="gallery-arrow gallery-arrow--prev"
                onClick={showPrevious}
                aria-label="Previous design"
              >
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="gallery-arrow gallery-arrow--next"
                onClick={showNext}
                aria-label="Next design"
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <span className="gallery-counter">
                {activeIndex + 1} / {images.length}
              </span>
            </>
          )}
        </div>

        {hasMultiple && (
          <div className="gallery-thumbs" ref={thumbRef}>
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                className={`gallery-thumb ${
                  index === activeIndex ? "is-active" : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`View design ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
              >
                <img src={image} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        )}

        <div className="gallery-panel__body">
          <p className="gallery-panel__copy">{work.description}</p>

          {work.software?.length > 0 && (
            <ul className="gallery-panel__tags" aria-label="Software used">
              {work.software.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          )}

          <div className="gallery-panel__footer">
            <Link
              to="/start-project"
              className="link-arrow"
              onClick={onClose}
            >
              Start a similar project
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>

            {work.link && (
              <a
                href={work.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--sm"
              >
                Open full flipbook
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
