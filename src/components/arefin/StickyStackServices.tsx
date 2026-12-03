import { Link } from "react-router-dom";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { Reveal } from "@/hooks/useScrollReveal";
import { useYouTubeUploads } from "@/hooks/useYouTubeUploads";

/* Fallback images — used when no matching video is found */
import imgOtDoing from "@/assets/dr-arefin-doing-ot-real.webp";
import imgOtTeam from "@/assets/dr-arefin-ot-team-real.webp";
import imgPostOp from "@/assets/dr-arefin-post-operation-real.webp";
import imgConsultationElderly from "@/assets/dr-arefin-chamber-consultation-elderly-patient.webp";
import imgBileDuctOT from "@/assets/dr-arefin-ot-overhead-surgical-lights.webp";
import imgTransplantOT from "@/assets/dr-arefin-ot-action-scrubs-instruments.webp";

/**
 * Sticky stacking service cards — JS scroll-driven.
 * Right side: YouTube video with animated play button + inline embed on click.
 * Falls back to static image when no matching video is found.
 */

interface ServiceCard {
  category: string;
  title: string;
  desc: string;
  stats: { label: string; value: string }[];
  fallbackImage: string;
  imageAlt: string;
  slug: string;
  keywords: string[];
  /** Hard-coded YouTube video ID — skips keyword matching when set */
  videoId?: string;
}

const cards: ServiceCard[] = [
  {
    category: "Hepatobiliary",
    title: "Advanced Liver Surgery",
    desc: "Expert surgical treatment for **liver tumors, cysts, and complex hepatic conditions** using the latest **minimally invasive and open techniques** for faster recovery and reduced complications.",
    stats: [{ value: "1500+", label: "SURGERIES PERFORMED" }, { value: "20+", label: "YEARS OF EXPERTISE" }],
    fallbackImage: imgOtDoing,
    imageAlt: "Dr. Arefin performing liver surgery in the operating theatre",
    slug: "liver-surgery",
    keywords: ["liver surgery", "liver tumor", "hepatic", "liver resection", "liver cancer", "লিভার", "liver", "#liver"],
  },
  {
    category: "Minimally Invasive",
    title: "Gallbladder & Biliary Surgery",
    desc: "Specialized care for **gallstones, bile duct obstructions, and biliary strictures**, ensuring precise diagnosis and safe surgical outcomes through **advanced laparoscopic procedures**.",
    stats: [{ value: "800+", label: "LAPAROSCOPIC CASES" }, { value: "2–3 days", label: "RECOVERY TIME" }],
    fallbackImage: imgOtTeam,
    imageAlt: "Dr. Arefin with the surgical team during a laparoscopic procedure",
    slug: "gallbladder-surgery",
    keywords: ["gallbladder", "gallstone", "cholecystectomy", "biliary", "laparoscopic", "পিত্তথলি", "পিত্ত"],
  },
  {
    category: "Oncology",
    title: "Pancreatic & Upper GI Surgery",
    desc: "Comprehensive management of **pancreatic disorders, cysts, and upper gastrointestinal conditions** including tumors and chronic pancreatitis, performed with **surgical precision** and long-term patient comfort.",
    stats: [{ value: "300+", label: "COMPLEX CASES" }, { value: ">95%", label: "SUCCESS RATE" }],
    fallbackImage: imgPostOp,
    imageAlt: "Dr. Arefin checking on a patient after successful surgery",
    slug: "pancreatic-surgery",
    keywords: ["pancreatic", "pancreas", "whipple", "upper gi", "gastrointestinal", "অগ্ন্যাশয়"],
  },
  {
    category: "Biliary Tract",
    title: "Bile Duct & Hepatic Surgery",
    desc: "Precision surgery for **bile duct injuries, strictures, and choledochal cysts**, restoring normal biliary drainage and preventing long-term liver damage through **expert reconstruction techniques**.",
    stats: [{ value: "200+", label: "RECONSTRUCTIONS" }, { value: "85%", label: "REFERRAL RATE" }],
    fallbackImage: imgBileDuctOT,
    imageAlt: "Dr. Arefin performing bile duct and hepatic reconstruction under operating theatre lights",
    slug: "bile-duct-surgery",
    keywords: ["bile duct", "choledochal", "biliary stricture", "bile injury", "hepaticojejunostomy", "জন্ডিস", "jaundice"],
  },
  {
    category: "Transplant",
    title: "Liver Transplant Coordination",
    desc: "Personalized **pre- and post-transplant care** to guide patients through every stage of their **liver health journey** with compassion, expert supervision, and seamless coordination with transplant centers.",
    stats: [{ value: "150+", label: "PATIENTS GUIDED" }, { value: "Lifetime", label: "FOLLOW-UP CARE" }],
    fallbackImage: imgTransplantOT,
    imageAlt: "Dr. Arefin in surgical scrubs operating with specialized instruments and theatre team",
    slug: "liver-transplant",
    keywords: ["transplant", "liver transplant", "donor", "living donor", "পুনর্জন্ম", "নতুন করে গড়ে"],
  },
  {
    category: "Hepatology",
    title: "Fatty Liver & Disease Management",
    desc: "Comprehensive medical management for **fatty liver, hepatitis, and chronic liver disease** with evidence-based protocols for lifestyle modification, monitoring, and **early intervention** to prevent progression.",
    stats: [{ value: "500+", label: "PATIENTS MANAGED" }, { value: "Non-surgical", label: "FIRST APPROACH" }],
    fallbackImage: imgConsultationElderly,
    imageAlt: "Dr. Arefin conducting chamber consultation and counseling for an elderly patient",
    slug: "fatty-liver",
    keywords: ["fatty liver", "hepatitis", "cirrhosis", "liver disease", "nafld", "nash", "সমস্যা", "সতর্ক"],
  },
];

const linkTo = (slug: string) =>
  slug ? `/treatment/#${slug}` : "/treatment/";

/** Render description: turn **bold** segments into inline keyword links. */
const renderDescNodes = (s: string, href: string, title: string) => {
  const parts = s.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    const m = part.match(/^\*\*([^*]+)\*\*$/);
    if (m) {
      return (
        <Link
          key={i}
          to={href}
          title={`${m[1]} — ${title}`}
          className="sss-desc-link"
        >
          <strong>{m[1]}</strong>
        </Link>
      );
    }
    return <span key={i}>{part}</span>;
  });
};

const CARD_OFFSET = 20;
const FIRST_STICKY_TOP = 90;

/* ── Flip-card video: image-front, video-back ──
   Front face: poster image + animated pulsing play badge.
   Hover (or tap on touch): card flips Y, iframe mounts on back & autoplays.
   Hover-out: card flips back, iframe unmounts after the flip to stop audio. */
const VideoCard = ({
  videoId,
  fallbackImage,
  imageAlt,
}: {
  videoId: string | null;
  fallbackImage: string;
  imageAlt: string;
}) => {
  const [flipped, setFlipped] = useState(false);
  const [mountIframe, setMountIframe] = useState(false);
  const [muted, setMuted] = useState(true);
  const hoverTimerRef = useRef<number | null>(null);
  const leaveTimerRef = useRef<number | null>(null);
  const unmountTimerRef = useRef<number | null>(null);

  const isCoarsePointer =
    typeof window !== "undefined" &&
    window.matchMedia?.("(hover: none), (pointer: coarse)").matches;

  const flipToBack = (withSound: boolean) => {
    if (unmountTimerRef.current) {
      window.clearTimeout(unmountTimerRef.current);
      unmountTimerRef.current = null;
    }
    setMuted(!withSound);
    setMountIframe(true);
    setFlipped(true);
  };

  const flipToFront = () => {
    setFlipped(false);
    if (unmountTimerRef.current) window.clearTimeout(unmountTimerRef.current);
    /* Unmount iframe after flip completes (700ms) so audio stops cleanly. */
    unmountTimerRef.current = window.setTimeout(() => {
      setMountIframe(false);
    }, 700);
  };

  const handleMouseEnter = () => {
    if (isCoarsePointer || !videoId) return;
    if (leaveTimerRef.current) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    hoverTimerRef.current = window.setTimeout(() => flipToBack(false), 160);
  };

  const handleMouseLeave = () => {
    if (isCoarsePointer || !videoId) return;
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    leaveTimerRef.current = window.setTimeout(() => flipToFront(), 120);
  };

  const handleClick = () => {
    if (!videoId) return;
    /* Touch / explicit click — second tap on back face flips back. */
    if (flipped) flipToFront();
    else flipToBack(true);
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
      if (leaveTimerRef.current) window.clearTimeout(leaveTimerRef.current);
      if (unmountTimerRef.current) window.clearTimeout(unmountTimerRef.current);
    };
  }, []);

  if (!videoId) {
    return (
      <img
        src={fallbackImage}
        alt={imageAlt}
        className="sss-card-img"
        loading="lazy"
        width="560"
        height="400"
      />
    );
  }

  return (
    <div
      className="sss-flip"
      data-flipped={flipped ? "true" : "false"}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="sss-flip-inner">
        {/* Front — image + animated play badge + hover YouTube link */}
        <div
          className="sss-flip-face sss-flip-front sss-video-thumb cursor-pointer"
          onClick={handleClick}
          role="button"
          aria-label={`Play video: ${imageAlt}`}
          tabIndex={flipped ? -1 : 0}
        >
          <img
            src={fallbackImage}
            alt={imageAlt}
            className="sss-card-img"
            loading="lazy"
            width="560"
            height="400"
          />
          <span className="sss-play-btn sss-play-btn--pulse" aria-hidden="true">
            <svg viewBox="0 0 68 48" width="68" height="48">
              <path className="sss-play-bg" d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55C3.97 2.33 2.27 4.81 1.48 7.74.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="hsl(0,0%,100%)" fillOpacity=".92"/>
              <path d="M45 24L27 14v20" fill="hsl(var(--primary-bright))"/>
            </svg>
          </span>

          {/* Hover YouTube link badge */}
          {videoId && (
            <a
              href={`https://www.youtube.com/watch?v=${videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="sss-yt-badge"
              title="Watch on YouTube"
              aria-label={`Watch ${imageAlt} on YouTube`}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="#ff0000" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span>Watch on YouTube</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
              </svg>
            </a>
          )}
        </div>

        {/* Back — iframe (mounted only while flipped) + persistent Watch on YouTube link */}
        <div
          className="sss-flip-face sss-flip-back"
          aria-hidden={!flipped}
          onClick={handleClick}
        >
          {mountIframe ? (
            <>
              <iframe
                className="sss-card-iframe"
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&enablejsapi=1&mute=${muted ? 1 : 0}&playsinline=1`}
                title={imageAlt}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              {videoId && (
                <a
                  href={`https://www.youtube.com/watch?v=${videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="sss-yt-badge sss-yt-badge--back"
                  title="Watch on YouTube (Opens in new tab)"
                  aria-label={`Watch ${imageAlt} on YouTube`}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="#ff0000" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  <span>Watch on YouTube</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
                  </svg>
                </a>
              )}
            </>
          ) : (
            <div className="sss-iframe-loader" aria-hidden>
              <svg className="sss-spinner" viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 2a10 10 0 0 1 10 10" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ── Keyword matching with round-robin fallback ── */
function buildVideoMap(
  allCards: ServiceCard[],
  videos: { videoId: string; title: string }[]
): (string | null)[] {
  const usedIds = new Set<string>();
  const result: (string | null)[] = new Array(allCards.length).fill(null);

  // Pass 0: apply hard-coded videoId overrides first
  for (let ci = 0; ci < allCards.length; ci++) {
    if (allCards[ci].videoId) {
      result[ci] = allCards[ci].videoId!;
      usedIds.add(allCards[ci].videoId!);
    }
  }

  if (!videos.length) return result;

  const normalizedVideos = videos.map((v) => ({
    id: v.videoId,
    title: v.title.toLowerCase(),
    tokens: v.title.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean),
  }));

  /**
   * Scoring: each card scores every video.
   * - Exact substring match of a multi-word keyword → 10 points
   * - Single-word keyword found as a token → 5 points
   * - Any keyword token partially contained in any video token → 2 points
   * Highest-scoring unused video wins.
   */
  function scoreVideo(
    keywords: string[],
    video: typeof normalizedVideos[0]
  ): number {
    let score = 0;
    for (const kw of keywords) {
      const kwLower = kw.toLowerCase();
      /* Exact substring in full title */
      if (video.title.includes(kwLower)) {
        score += 10;
        continue;
      }
      /* Token-level matching */
      const kwTokens = kwLower.split(/\s+/);
      for (const kt of kwTokens) {
        if (video.tokens.includes(kt)) {
          score += 5;
        } else if (video.tokens.some((vt) => vt.includes(kt) || kt.includes(vt))) {
          score += 2;
        }
      }
    }
    return score;
  }

  // Pass 1: score-based best match (greedy, highest score first across all cards)
  const cardScores: { ci: number; vi: number; score: number }[] = [];
  for (let ci = 0; ci < allCards.length; ci++) {
    if (result[ci]) continue; // skip overridden cards
    for (let vi = 0; vi < normalizedVideos.length; vi++) {
      const s = scoreVideo(allCards[ci].keywords, normalizedVideos[vi]);
      if (s > 0) cardScores.push({ ci, vi, score: s });
    }
  }
  // Sort descending by score
  cardScores.sort((a, b) => b.score - a.score);

  const assignedCards = new Set<number>();
  for (const { ci, vi } of cardScores) {
    if (assignedCards.has(ci) || usedIds.has(normalizedVideos[vi].id)) continue;
    result[ci] = normalizedVideos[vi].id;
    usedIds.add(normalizedVideos[vi].id);
    assignedCards.add(ci);
    if (assignedCards.size === allCards.length) break;
  }

  // Pass 2: fill unmatched cards with remaining videos (round-robin)
  const remaining = normalizedVideos.filter((v) => !usedIds.has(v.id));
  let ri = 0;
  for (let ci = 0; ci < result.length; ci++) {
    if (!result[ci] && remaining.length) {
      result[ci] = remaining[ri % remaining.length].id;
      ri++;
    }
  }

  return result;
}

const StickyStackServices = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const wrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [coveredCards, setCoveredCards] = useState<boolean[]>(() => cards.map(() => false));
  const { videos } = useYouTubeUploads(15);

  /* Map each card index → videoId (keyword match + fallback) */
  const cardVideoIds = buildVideoMap(cards, videos);

  /* Compute true unpinned scrollY offset where card `index` sits at the front uncovered */
  const scrollToCard = useCallback((index: number) => {
    const stack = stackRef.current;
    if (!stack) return;
    const stackDocTop = stack.getBoundingClientRect().top + window.scrollY;
    let y = stackDocTop;
    for (let k = 0; k < index; k++) {
      const w = wrapperRefs.current[k];
      if (!w) continue;
      const mb = parseFloat(getComputedStyle(w).marginBottom) || 0;
      y += w.offsetHeight + mb;
    }
    const stickyTop = FIRST_STICKY_TOP + index * CARD_OFFSET;
    const targetY = Math.max(0, Math.round(y - stickyTop));
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, []);

  /* Track which stacked cards are currently overlapped/peeking behind a later card */
  useEffect(() => {
    let rafId: number | null = null;
    const updateCovered = () => {
      rafId = null;
      const next = cards.map((_, i) => {
        if (i >= cards.length - 1) return false;
        const cur = wrapperRefs.current[i];
        const nxt = wrapperRefs.current[i + 1];
        if (!cur || !nxt) return false;
        return nxt.getBoundingClientRect().top < cur.getBoundingClientRect().bottom - 12;
      });
      setCoveredCards((prev) =>
        prev.length === next.length && prev.every((v, idx) => v === next[idx]) ? prev : next,
      );
    };
    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateCovered);
    };
    updateCovered();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const handleCardClick = useCallback(
    (e: MouseEvent<HTMLElement>, index: number) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isCovered = coveredCards[index];
      // Always preserve CTA button, video flip/play controls, and inline description links
      if (target.closest(".sss-cta, button, .sss-desc-link, .sss-flip, iframe")) {
        return;
      }
      // If clicking a link inside a currently active (uncovered) card, let it navigate normally
      if (!isCovered && target.closest("a")) {
        return;
      }
      // When peeking/stacked behind another card (or clicking non-link card surface), scroll cleanly to bring card `index` to front
      if (target.closest("a")) {
        e.preventDefault();
      }
      scrollToCard(index);
    },
    [coveredCards, scrollToCard],
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ancestors: { el: HTMLElement; prev: string }[] = [];
    let parent = section.parentElement;
    while (parent) {
      const cs = getComputedStyle(parent);
      if (cs.overflow !== "visible" || cs.overflowX !== "visible" || cs.overflowY !== "visible") {
        ancestors.push({ el: parent, prev: parent.style.overflow });
        parent.style.overflow = "visible";
      }
      parent = parent.parentElement;
    }
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOF = html.style.overflowX;
    const prevBodyOF = body.style.overflowX;
    html.style.overflowX = "clip";
    body.style.overflowX = "clip";

    return () => {
      ancestors.forEach(({ el, prev }) => { el.style.overflow = prev; });
      html.style.overflowX = prevHtmlOF;
      body.style.overflowX = prevBodyOF;
    };
  }, []);

  return (
    <section
      className="sss-section arefin"
      id="expertise"
      aria-label="Our specialized hepatobiliary and liver care services"
      ref={sectionRef}
    >
      <div className="container max-w-[1248px] mx-auto px-6 py-14 md:py-20 lg:py-28">
        <div className="text-center mb-14 md:mb-20 max-w-3xl mx-auto">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] mb-4" style={{ color: "hsl(var(--primary-deep))" }}>
              Our Expertise
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="sss-heading font-arefin-heading text-fluid-h2 lg:text-[44px] leading-tight">
              Comprehensive Hepatobiliary &{" "}
              <em>Liver Care</em> Services
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="sss-intro mt-5 text-base leading-relaxed">
              From routine <strong>gallbladder procedures</strong> to{" "}
              <strong>complex liver transplants</strong> — explore our six core
              service areas with 20+ years of surgical excellence.
            </p>
          </Reveal>
        </div>

        <div className="sss-stack" ref={stackRef}>
          {cards.map((card, i) => (
            <div
              key={card.slug + i}
              ref={(el) => {
                wrapperRefs.current[i] = el;
              }}
              className="sss-sticky-wrapper"
              style={{
                ["--sss-top" as string]: `${FIRST_STICKY_TOP + i * CARD_OFFSET}px`,
                zIndex: i + 1,
              }}
            >
              <article
                className="sss-card"
                data-step={i + 1}
                data-stacked={coveredCards[i] ? "true" : undefined}
                title={coveredCards[i] ? `Scroll to ${card.title}` : undefined}
                onClick={(e) => handleCardClick(e, i)}
              >
                <div className="sss-card-content">
                  <Link to={linkTo(card.slug)} className="sss-category-link">
                    <span className="sss-category">{card.category}</span>
                  </Link>
                  <h3 className="sss-card-title">
                    <Link to={linkTo(card.slug)} className="sss-card-title-link">
                      {card.title}
                    </Link>
                  </h3>
                  <p className="sss-card-desc">
                    {renderDescNodes(card.desc, linkTo(card.slug), card.title)}
                  </p>
                  <div className="sss-stats">
                    {card.stats.map((s) => (
                      <div key={s.label} className="sss-stat">
                        <span className="sss-stat-value">{s.value}</span>
                        <span className="sss-stat-label">{s.label}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to={linkTo(card.slug)}
                    className="sss-cta no-underline inline-flex items-center gap-2"
                  >
                    Learn more
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
                <div className="sss-card-visual">
                  <VideoCard
                    videoId={cardVideoIds[i]}
                    fallbackImage={card.fallbackImage}
                    imageAlt={card.imageAlt}
                  />
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StickyStackServices;
