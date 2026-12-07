import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, AtSign, Facebook, Instagram } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

const WIDGET_ID = "JFWebsiteWidget-01a24a1a8a18700087c7d4804a9effeea171";
const WIDGET_SCRIPT_SRC =
  "https://www.jotform.com/website-widgets/embed/01a24a1a8a18700087c7d4804a9effeea171";
const SCRIPT_MARKER = "data-kenvas-jotform-widget";
const INIT_TIMEOUT_MS = 20000;

// Jotform's embed looks the container up by ID when it runs and then renders
// into that exact element. Keep one container and one script for the whole
// browser session so StrictMode, re-renders, and route changes never create
// duplicates or re-initialize the widget.
let widgetContainer = null;
let scriptPromise = null;
let stash = null;

function hasWidgetContent(container) {
  return Boolean(container && container.childElementCount > 0);
}

function getWidgetContainer() {
  if (!widgetContainer) {
    const existing = document.getElementById(WIDGET_ID);

    widgetContainer = existing || document.createElement("div");

    if (!existing) {
      widgetContainer.id = WIDGET_ID;
    }

    widgetContainer.classList.add("fb-embed__widget");
  }

  return widgetContainer;
}

// While the embed is still starting up, park the container in the document but
// out of sight. Jotform resolves it with getElementById, so it must stay
// connected even if the visitor navigates away before initialization finishes.
function getStash() {
  if (!stash) {
    stash = document.createElement("div");
    stash.hidden = true;
    stash.setAttribute("aria-hidden", "true");
    stash.style.display = "none";
  }

  if (!stash.isConnected) {
    document.body.appendChild(stash);
  }

  return stash;
}

function loadWidgetScript() {
  if (scriptPromise) return scriptPromise;

  const existing = document.querySelector(
    `script[${SCRIPT_MARKER}], script[src="${WIDGET_SCRIPT_SRC}"]`
  );

  if (existing) {
    scriptPromise = Promise.resolve();
    return scriptPromise;
  }

  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = WIDGET_SCRIPT_SRC;
    script.async = true;
    script.setAttribute(SCRIPT_MARKER, "true");

    script.addEventListener("load", () => resolve(), { once: true });

    script.addEventListener(
      "error",
      () => {
        scriptPromise = null;
        script.remove();
        reject(new Error("The Facebook feed script could not be loaded."));
      },
      { once: true }
    );

    document.head.appendChild(script);
  });

  return scriptPromise;
}

function FeedSkeleton() {
  return (
    <div className="fb-embed__skeleton" aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <div className="fb-embed__skeleton-card" key={index}>
          <span className="fb-skeleton fb-skeleton--image" />
          <span className="fb-skeleton fb-skeleton--line fb-skeleton--wide" />
          <span className="fb-skeleton fb-skeleton--line" />
          <span className="fb-skeleton fb-skeleton--line fb-skeleton--short" />
        </div>
      ))}
    </div>
  );
}

function FeedError() {
  return (
    <div className="fb-embed__state" role="status">
      <span className="fb-embed__state-icon" aria-hidden="true">
        <Facebook size={20} />
      </span>

      <p>Unable to load our latest updates right now.</p>

      <a
        className="link-arrow"
        href={site.facebook}
        target="_blank"
        rel="noopener noreferrer"
      >
        Visit our Facebook page
        <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </div>
  );
}

function initialStatus() {
  return hasWidgetContent(widgetContainer) ? "ready" : "loading";
}

export function FacebookFeed() {
  const mountRef = useRef(null);
  const [status, setStatus] = useState(initialStatus);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const container = getWidgetContainer();
    mount.appendChild(container);

    let active = true;
    let timer;
    let observer;

    const settleReady = () => {
      if (!active || !hasWidgetContent(container)) return false;
      setStatus("ready");
      return true;
    };

    // The initial state already reflects any previously rendered widget, so
    // only future content needs an observer.
    if (!hasWidgetContent(container)) {
      observer = new MutationObserver(() => {
        if (settleReady()) {
          observer.disconnect();
          window.clearTimeout(timer);
        }
      });

      observer.observe(container, { childList: true, subtree: true });

      timer = window.setTimeout(() => {
        if (active && !hasWidgetContent(container)) {
          setStatus("error");
        }
      }, INIT_TIMEOUT_MS);
    }

    loadWidgetScript().catch(() => {
      if (!active) return;
      setStatus("error");
      observer?.disconnect();
      window.clearTimeout(timer);
    });

    return () => {
      active = false;
      observer?.disconnect();
      window.clearTimeout(timer);

      // Once the widget has rendered, detach it cleanly for other routes.
      // Before that, stash it in the document so the embed can still find and
      // initialize it while the section is off screen.
      if (hasWidgetContent(container)) {
        container.remove();
      } else {
        getStash().appendChild(container);
      }
    };
  }, []);

  return (
    <section
      id="facebook"
      className="section-pad texture-paper fb-feed"
      aria-labelledby="facebook-feed-title"
    >
      <div className="container-kk">
        <div className="work__head">
          <div>
            <Reveal>
              <span className="eyebrow text-teal-dark">From the studio</span>
            </Reveal>

            <Reveal delay={80}>
              <h2 id="facebook-feed-title" className="display work__title">
                Latest from{" "}
                <em className="serif-accent work__title-accent">
                  Kenvas Kreative.
                </em>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div className="fb-feed__aside">
              <p className="work__lede">
                A closer look at what we&apos;ve been creating, sharing, and
                working on lately.
              </p>

              <span className="fb-feed__social">
                <Facebook size={13} aria-hidden="true" />
                Facebook
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div
            className={`fb-embed ${
              status === "ready" ? "fb-embed--ready" : "fb-embed--pending"
            }`}
            aria-busy={status === "loading"}
          >
            <div ref={mountRef} className="fb-embed__mount" />

            {status === "loading" && (
              <div className="fb-embed__placeholder">
                <p className="sr-only" role="status">
                  Loading the latest posts from Facebook…
                </p>
                <FeedSkeleton />
              </div>
            )}

            {status === "error" && <FeedError />}
          </div>
        </Reveal>

        <Reveal className="work__foot" delay={200}>
          <p>Want to see more of what we create?</p>

          <div className="fb-feed__actions">
            <Button
              as="a"
              variant="green"
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow us on Facebook
              <ArrowUpRight size={15} aria-hidden="true" />
            </Button>

            <Button
              as="a"
              variant="outline"
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Kenvas Kreatives on Instagram (opens in a new tab)"
            >
              <Instagram size={15} aria-hidden="true" />
              Instagram
            </Button>

            <Button
              as="a"
              variant="outline"
              href={site.threads}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Kenvas Kreatives on Threads (opens in a new tab)"
            >
              <AtSign size={15} aria-hidden="true" />
              Threads
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
