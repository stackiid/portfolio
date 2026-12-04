import { useMemo, useRef, useState } from "react";
import certifications from "../../data/certifications.js";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import DocumentModal from "../../components/common/DocumentModal.jsx";
import CarouselArrows from "../../components/common/CarouselArrows.jsx";
import useCarousel from "../../hooks/useCarousel.js";
import useMediaQuery from "../../hooks/useMediaQuery.js";
import useScrollReveal from "../../hooks/useScrollReveal.js";

// =========================================================
//                      Certifications
// ---------------------------------------------------------
// Coursera-style credential browser. Everything shown here is
// derived from src/data/certifications.js:
//   - primary category tabs (by `type`; empty ones are hidden)
//   - organization pills + counts (per selected category)
//   - the certificate cards
// Layout (same breakpoints as the original section):
//   below sm (640px)  : carousel, 2 cards per page (one above the
//                       other), no auto-advance timer
//   sm to below xl    : responsive grid
//   xl (1280px) and up: carousel, 8 cards per page (4 on the top
//                       row, 4 directly beneath), one page per
//                       arrow press / arrow key
// Clicking a card opens the shared DocumentModal.
// =========================================================

const ALL = "All";

// Display order and labels for the `type` values in the data file.
const CATEGORY_DEFS = [
  { type: "course", label: "Courses" },
  { type: "specialization", label: "Specializations" },
];

const MOBILE_PAGE_SIZE = 2;
const DESKTOP_PAGE_SIZE = 8;

function CertCard({ cert, onOpen, delay }) {
  const ref = useScrollReveal({ delay });
  const issued = Boolean(cert.image);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onOpen(cert)}
      className="flex h-full flex-col items-start gap-3 rounded-2xl border border-ink/8 bg-white/70 p-5 text-left opacity-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-teal-light text-teal">
        <i className="fa-solid fa-certificate" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h3 className="break-words font-display text-sm font-bold leading-snug text-ink">
          {cert.name}
        </h3>
        <p className="mt-1 text-xs font-semibold text-teal">{cert.institute}</p>
        <p className="text-xs text-ink-faint">{cert.date}</p>
      </div>
      <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-mango-dark">
        {issued ? (
          <>
            View credential
            <i
              className="fa-solid fa-up-right-from-square text-[10px]"
              aria-hidden="true"
            />
          </>
        ) : (
          "Coming soon"
        )}
      </span>
    </button>
  );
}

// One carousel "page" is a block of cards as wide as the track, laid out in
// rows. Arrows/keys scroll exactly one page. It is mounted with a `key` that
// changes with the active filters, so every filter change starts a fresh
// carousel at page one with freshly measured arrow state.
function CertCarousel({ certs, pageSize, columnsClass, onOpen }) {
  const { trackRef, canPrev, canNext, scrollPrev, scrollNext, handleKeyDown } =
    useCarousel({
      itemSelector: "[data-carousel-item]",
      // Pages sit edge to edge, so one step is exactly one page width.
      gap: 0,
      // No autoAdvanceMs: certifications never auto-advance.
    });

  const pages = useMemo(() => {
    const result = [];
    for (let i = 0; i < certs.length; i += pageSize) {
      result.push(certs.slice(i, i + pageSize));
    }
    return result;
  }, [certs, pageSize]);

  return (
    <div className="relative mt-8">
      <div
        ref={trackRef}
        role="region"
        aria-label="Certifications, scrollable"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        // items-start: each page keeps its natural height. Stretching pages to
        // the tallest one made a lone card on a short last page balloon to fill it.
        className="no-scrollbar flex items-start overflow-x-auto scroll-smooth snap-x snap-mandatory py-3"
      >
        {pages.map((page) => (
          <div
            key={page[0].name}
            data-carousel-item
            className={`grid w-full flex-shrink-0 snap-start auto-rows-fr gap-4 ${columnsClass}`}
          >
            {page.map((cert) => (
              <CertCard key={cert.name} cert={cert} onOpen={onOpen} />
            ))}
          </div>
        ))}
      </div>
      {pages.length > 1 && (
        <CarouselArrows
          canPrev={canPrev}
          canNext={canNext}
          onPrev={scrollPrev}
          onNext={scrollNext}
          label="certifications"
        />
      )}
    </div>
  );
}

export default function Certifications() {
  const [activeType, setActiveType] = useState(CATEGORY_DEFS[0].type);
  const [activeOrg, setActiveOrg] = useState(ALL);
  const [activeDoc, setActiveDoc] = useState(null);
  const tabRefs = useRef([]);
  const isMobile = useMediaQuery("(max-width: 639px)");
  const isDesktop = useMediaQuery("(min-width: 1280px)");

  // Categories that actually contain certificates, with counts.
  const categories = useMemo(
    () =>
      CATEGORY_DEFS.map((def) => ({
        ...def,
        count: certifications.filter((c) => c.type === def.type).length,
      })).filter((def) => def.count > 0),
    [],
  );

  // If the default category is empty/hidden, fall back to the first visible one.
  const currentCategory =
    categories.find((c) => c.type === activeType) ?? categories[0];
  const currentType = currentCategory?.type;

  // Certificates in the selected category, plus organizations (in
  // first-appearance order) with their counts.
  const { categoryCerts, organizations } = useMemo(() => {
    const inCategory = certifications.filter((c) => c.type === currentType);
    const counts = new Map();
    inCategory.forEach((c) =>
      counts.set(c.institute, (counts.get(c.institute) ?? 0) + 1),
    );
    return {
      categoryCerts: inCategory,
      organizations: [
        { name: ALL, count: inCategory.length },
        ...Array.from(counts, ([name, count]) => ({ name, count })),
      ],
    };
  }, [currentType]);

  const visibleCerts = useMemo(
    () =>
      activeOrg === ALL
        ? categoryCerts
        : categoryCerts.filter((c) => c.institute === activeOrg),
    [categoryCerts, activeOrg],
  );

  function selectCategory(type) {
    setActiveType(type);
    setActiveOrg(ALL);
  }

  function handleTabKeyDown(e) {
    const last = categories.length - 1;
    const index = categories.findIndex((c) => c.type === currentType);
    let next = null;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    selectCategory(categories[next].type);
    tabRefs.current[next]?.focus();
  }

  function openCert(cert) {
    setActiveDoc({
      title: cert.name,
      subtitle: [cert.institute, cert.date].filter(Boolean).join(" · "),
      imgSrc: cert.image,
      imgSize: cert.imageSize,
    });
  }

  function closeDoc() {
    setActiveDoc(null);
  }

  return (
    <section id="certifications" className="section-y">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified Credentials"
          description="Real, issued certificates - click any card to view the document."
        />

        {currentCategory && (
          <>
            <div
              role="tablist"
              aria-label="Certification categories"
              onKeyDown={handleTabKeyDown}
              className="mt-10 flex flex-wrap gap-2"
            >
              {categories.map((cat, i) => {
                const selected = cat.type === currentType;
                return (
                  <button
                    key={cat.type}
                    ref={(el) => (tabRefs.current[i] = el)}
                    type="button"
                    role="tab"
                    id={`certifications-tab-${cat.type}`}
                    aria-selected={selected}
                    aria-controls={`certifications-panel-${cat.type}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectCategory(cat.type)}
                    className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 motion-reduce:transition-none ${
                      selected
                        ? "bg-teal text-cream shadow-soft"
                        : "bg-white/70 text-ink-soft hover:text-teal"
                    }`}
                  >
                    {cat.label}
                    <span
                      className={`text-xs font-medium ${
                        selected ? "text-cream/80" : "text-ink-faint"
                      }`}
                    >
                      ({cat.count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`certifications-panel-${currentType}`}
              aria-labelledby={`certifications-tab-${currentType}`}
            >
              <div
                role="group"
                aria-label={`Filter ${currentCategory.label} by organization`}
                className="mt-5 flex flex-wrap gap-2"
              >
                {organizations.map((org) => {
                  const selected = org.name === activeOrg;
                  return (
                    <button
                      key={org.name}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveOrg(org.name)}
                      className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-300 motion-reduce:transition-none ${
                        selected
                          ? "border-teal bg-teal text-cream shadow-soft"
                          : "border-ink/10 bg-white/70 text-ink-soft hover:border-teal/40 hover:text-teal"
                      }`}
                    >
                      {org.name} ({org.count})
                    </button>
                  );
                })}
              </div>

              <p className="sr-only" role="status" aria-live="polite">
                Showing {visibleCerts.length}{" "}
                {visibleCerts.length === 1 ? "certificate" : "certificates"}
              </p>

              {isMobile || isDesktop ? (
                <CertCarousel
                  key={`${currentType}-${activeOrg}-${isMobile ? "m" : "d"}`}
                  certs={visibleCerts}
                  pageSize={isMobile ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE}
                  columnsClass={isMobile ? "grid-cols-1" : "grid-cols-4"}
                  onOpen={openCert}
                />
              ) : (
                <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
                  {visibleCerts.map((cert, i) => (
                    <CertCard
                      key={`${currentType}-${activeOrg}-${cert.name}`}
                      cert={cert}
                      delay={(i % 3) * 100}
                      onOpen={openCert}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      <DocumentModal document={activeDoc} onClose={closeDoc} />
    </section>
  );
}
