// src/components/Visuals.tsx
import { useEffect, useState } from "react";
import { collections } from "../data/visuals";
import type { Visual } from "../data/visuals";

export default function Visuals() {
  const [current, setCurrent] = useState<Visual | null>(null);

  // Échap ferme l'image, et la page derrière ne défile plus
  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCurrent(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [current]);

  return (
    <section className="visuals-section" id="visuals">
      <div className="container">
   
        <h2 className="visuals-title">AI Visuals</h2>
        <p className="visuals-intro">
          Personal projects made with AI image tools. The brands and venues you
          see here are fictional.
        </p>

        {collections.map((collection) => (
          <article key={collection.id} className="collection">
            <header className="collection-header">
              <div className="collection-heading">
                <h3 className="collection-title">{collection.title}</h3>
                <span className="skill-tag orange-tag">{collection.badge}</span>
                <span className="skill-tag violet-tag">{collection.tools}</span>
              </div>
              <p className="collection-text">{collection.description}</p>
            </header>

            <div className={`visuals-grid visuals-grid--${collection.layout}`}>
              {collection.visuals.map((visual) => (
                <figure
                  key={visual.image}
                  className={`visual-item${visual.size ? ` visual-item--${visual.size}` : ""}`}
                >
                  <button
                    type="button"
                    className="visual-button"
                    onClick={() => setCurrent(visual)}
                    aria-label={`Enlarge: ${visual.title}`}
                  >
                    <img
                      src={visual.image}
                      alt={visual.alt}
                      className={`visual-image${visual.focus ? ` visual-image--${visual.focus}` : ""}`}
                      loading="lazy"
                    />
                  </button>
                  <figcaption className="visual-caption">
                    {visual.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </div>

      {current && (
        <div
          className={`lightbox${current.size === "tall" ? " lightbox--tall" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setCurrent(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setCurrent(null)}
            aria-label="Close"
            autoFocus
          >
            ×
          </button>
          <img
            src={current.image}
            alt={current.alt}
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}