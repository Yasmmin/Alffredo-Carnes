import { useLayoutEffect } from "react";

const SELECTORS = [
  ".section-title",
  ".category-card",
  ".product-card",
  ".moment-card",
  ".kit-card",
  ".story-image",
  ".story-grid > div:last-child",
  ".b2b-teaser .shell > div",
  ".instagram-grid a",
  ".location-grid > *",
  ".catalog-heading > *",
  ".desktop-filters",
  ".product-detail > *",
  ".cart-item",
  ".order-summary",
  ".business-benefits article",
  ".served span",
  ".interest-grid > *",
  ".editorial-grid > *",
  ".about-history__copy",
  ".about-history__image",
  ".about-solutions article",
  ".about-process__panel",
  ".about-faq__grid > *",
  ".about-news__content > *",
  ".simple-page-heading",
  ".contact-cards article",
  ".contact-quick__grid > *",
  ".service-heading",
  ".service-option",
  ".contact-location__heading",
  ".contact-map__card",
  ".contact-final-cta__content > *",
].join(",");

export function useScrollReveal(triggerDep: unknown) {
  useLayoutEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTORS));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    elements.forEach((element) => {
      element.classList.add("reveal");
      const siblings = element.parentElement
        ? Array.from(element.parentElement.children).filter((child) => child.matches(SELECTORS))
        : [];
      const order = Math.max(0, siblings.indexOf(element));
      element.style.setProperty("--reveal-delay", `${Math.min(order, 7) * 55}ms`);
    });
    document.documentElement.classList.add("motion-ready");

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 }
    );

    elements.forEach((element) => observer.observe(element));

    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) =>
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          const added = [
            ...(node.matches(SELECTORS) ? [node] : []),
            ...Array.from(node.querySelectorAll<HTMLElement>(SELECTORS)),
          ];
          added.forEach((element, index) => {
            element.classList.add("reveal");
            element.style.setProperty("--reveal-delay", `${Math.min(index, 7) * 55}ms`);
            observer.observe(element);
          });
        })
      );
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [triggerDep]);
}

