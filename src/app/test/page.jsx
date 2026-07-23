"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Brain,
  ClipboardCheck,
  FileText,
  MapPinned,
  ArrowUpRight,
} from "lucide-react";

const FEATURES = [
  {
    icon: Brain,
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
    accentBar: "bg-red-600",
    ring: "rgba(220,38,38,.35)",
    shadow: "rgba(220,38,38,.18)",
    title: "AI College Predictor",
    desc: "Predict admission chances using AI based on rank, category and preferences.",
  },
  {
    icon: ClipboardCheck,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    accentBar: "bg-emerald-600",
    ring: "rgba(5,150,105,.35)",
    shadow: "rgba(5,150,105,.18)",
    title: "Free Mock Tests",
    desc: "Practice tests for JEE, NEET, CAT, CUET and more.",
  },
  {
    icon: MapPinned,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
    accentBar: "bg-orange-500",
    ring: "rgba(249,115,22,.35)",
    shadow: "rgba(249,115,22,.18)",
    title: "Campus Explorer",
    desc: "360° virtual tours — explore the college like you're there.",
  },
  {
    icon: FileText,
    iconBg: "bg-pink-50",
    iconColor: "text-pink-500",
    accentBar: "bg-pink-500",
    ring: "rgba(236,72,153,.35)",
    shadow: "rgba(236,72,153,.18)",
    title: "Previous Papers",
    desc: "Download previous year papers with fully worked solutions.",
  },
];

const RANKED_COLLEGES = [
  { name: "IIT Delhi", score: 98, barColor: "bg-emerald-500" },
  { name: "IIIT Hyderabad", score: 96, barColor: "bg-blue-500" },
  { name: "NIT Trichy", score: 94, barColor: "bg-amber-500" },
];

const REDUCED_MOTION =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Reveals once, when the node crosses into view.
const useInView = (options = {}) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, ...options },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
};

// Tracks how far a section has scrolled through the viewport (0 → 1),
// used to drive a quiet parallax drift rather than a discrete trigger.
const useScrollProgress = (ref) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (REDUCED_MOTION) return;
    const node = ref.current;
    if (!node) return;
    let raf = null;

    const measure = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const raw = (vh - rect.top) / (vh + rect.height);
      setProgress(Math.min(1, Math.max(0, raw)));
      raf = null;
    };

    const onScroll = () => {
      if (raf == null) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);

  return progress;
};

// Animates a number counting up from 0 to `target` once `trigger` flips true.
const useCountUp = (target, trigger, duration = 1000, delay = 0) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    if (REDUCED_MOTION) {
      setValue(target);
      return;
    }
    let raf;
    const timeout = setTimeout(() => {
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.round(eased * target));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [trigger, target, duration, delay]);

  return value;
};

const RankRow = ({ college, index, sectionInView }) => {
  const count = useCountUp(
    college.score,
    sectionInView,
    1100,
    350 + index * 160,
  );
  return (
    <div className={index !== 0 ? "pt-4 border-t border-gray-100" : ""}>
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="text-sm font-medium text-gray-800">
          {college.name}
        </span>
        <span className="text-sm font-bold text-gray-900 tabular-nums">
          {count}%
        </span>
      </div>
      <div className="h-1 w-full rounded-full bg-gray-100 overflow-hidden">
        <div
          className={`h-full rounded-full ${college.barColor} transition-all ease-out`}
          style={{
            width: sectionInView ? `${college.score}%` : "0%",
            transitionDuration: "1300ms",
            transitionDelay: `${350 + index * 160}ms`,
          }}
        ></div>
      </div>
    </div>
  );
};

// Feature card: quiet by default, accent-colored on interaction. No
// decorative numbering — these four features aren't a sequence, so a
// 01/02/03/04 marker would encode an order that isn't really there.
const FeatureCard = ({ feature, i, sectionInView }) => {
  const Icon = feature.icon;
  return (
    <div
      role="button"
      tabIndex={0}
      className={`scm-feature-card group relative rounded-3xl border border-gray-100 bg-white p-7 overflow-hidden scm-rise cursor-pointer
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${sectionInView ? "scm-rise-in" : ""}`}
      style={{
        animationDelay: sectionInView ? `${150 + i * 100}ms` : "0ms",
        "--scm-ring": feature.ring,
        "--scm-shadow": feature.shadow,
      }}
    >
      <div
        className={`absolute top-0 left-0 right-0 h-[3px] ${feature.accentBar} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
      ></div>

      <Icon
        className={`scm-watermark absolute -bottom-5 -right-5 w-28 h-28 ${feature.iconColor} opacity-0 group-hover:opacity-[0.07] transition-all duration-500 rotate-6 group-hover:rotate-0`}
        strokeWidth={1.5}
      />

      <div className="relative">
        <div
          className={`scm-icon-wrap w-14 h-14 rounded-2xl ${feature.iconBg} flex items-center justify-center ${feature.iconColor} mb-6 transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110`}
          style={{
            boxShadow: `0 0 0 4px ${feature.ring.replace(".35", ".12")}`,
          }}
        >
          <Icon className="w-7 h-7" strokeWidth={2} />
        </div>

        <h3 className="text-xl font-bold mb-2 text-gray-900 tracking-tight">
          {feature.title}
        </h3>
        <p className="text-gray-500 text-sm leading-6 mb-5">{feature.desc}</p>

        <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-900 pt-4 border-t border-gray-50">
          <span className={feature.iconColor}>Explore</span>
          <ArrowUpRight
            className={`w-4 h-4 ${feature.iconColor} transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1`}
          />
        </div>
      </div>
    </div>
  );
};

const SmartComparisonModule = () => {
  const [sectionRef, sectionInView] = useInView();
  const scrollProgress = useScrollProgress(sectionRef);
  const heroRef = useRef(null);

  // Smoothed cursor tilt — lerps toward the pointer target every frame
  // instead of snapping, so the hero card feels weighted rather than jumpy.
  const tiltTarget = useRef({ x: 0, y: 0 });
  const tiltCurrent = useRef({ x: 0, y: 0 });
  const tiltRaf = useRef(null);

  const runTiltLoop = useCallback(() => {
    const node = heroRef.current;
    if (!node) return;
    const cur = tiltCurrent.current;
    const tgt = tiltTarget.current;
    cur.x += (tgt.x - cur.x) * 0.12;
    cur.y += (tgt.y - cur.y) * 0.12;
    node.style.transform = `perspective(1000px) rotateY(${cur.x}deg) rotateX(${cur.y}deg) scale(${tgt.active ? 1.012 : 1})`;
    if (
      Math.abs(tgt.x - cur.x) > 0.01 ||
      Math.abs(tgt.y - cur.y) > 0.01 ||
      tgt.active
    ) {
      tiltRaf.current = requestAnimationFrame(runTiltLoop);
    } else {
      tiltRaf.current = null;
    }
  }, []);

  const handleHeroMove = (e) => {
    if (REDUCED_MOTION) return;
    const node = heroRef.current;
    if (!node) return;
    const r = node.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tiltTarget.current = { x: x * 5, y: -y * 5, active: true };
    if (!tiltRaf.current) tiltRaf.current = requestAnimationFrame(runTiltLoop);
  };
  const resetHeroTilt = () => {
    tiltTarget.current = { x: 0, y: 0, active: false };
    if (!tiltRaf.current) tiltRaf.current = requestAnimationFrame(runTiltLoop);
  };

  // Quiet parallax drift on the ambient blobs, tied to actual scroll
  // position rather than a fixed keyframe loop.
  const parallaxA = `translate3d(0, ${(-16 + scrollProgress * 32).toFixed(1)}px, 0)`;
  const parallaxB = `translate3d(0, ${(14 - scrollProgress * 28).toFixed(1)}px, 0)`;

  return (
    <section
      ref={sectionRef}
      className="max-w-6xl mx-auto px-6 py-8 md:py-10 lg:py-12 bg-white overflow-hidden"
    >
      <style>{`
        @keyframes scm-rise { from { opacity: 0; transform: translateY(24px) scale(.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes scm-ping { 75%, 100% { transform: scale(2.2); opacity: 0; } }
        @keyframes scm-glow { 0%, 100% { box-shadow: 0 0 0 0 var(--scm-ring, rgba(220,38,38,.35)); } 50% { box-shadow: 0 0 0 8px rgba(0,0,0,0); } }

        .scm-rise { opacity: 0; transform: translateY(24px) scale(.97); }
        .scm-rise.scm-rise-in { animation: scm-rise .7s cubic-bezier(0.16,1,0.3,1) forwards; }

        .scm-hero-card { transition: transform 0.05s linear; will-change: transform; }
        .scm-blob { transition: transform 0.05s linear; will-change: transform; }

        .scm-icon-wrap:hover, .group:hover .scm-icon-wrap { animation: scm-glow 1.5s ease-in-out infinite; }

        .scm-feature-card { box-shadow: 0 1px 2px rgba(0,0,0,.04); transition: transform .35s cubic-bezier(0.16,1,0.3,1), box-shadow .35s ease, border-color .35s ease; }
        .scm-feature-card:hover, .scm-feature-card:focus-visible {
          transform: translateY(-8px);
          border-color: rgba(0,0,0,.08);
          box-shadow: 0 24px 44px -14px var(--scm-shadow, rgba(0,0,0,.15)), 0 4px 10px rgba(0,0,0,.06);
        }
        .scm-feature-card:focus-visible { ring-color: var(--scm-ring); }

        .scm-watermark { z-index: 0; }
        .scm-ping-dot::after {
          content: ""; position: absolute; inset: 0; border-radius: 9999px;
          background: currentColor; animation: scm-ping 1.8s cubic-bezier(0,0,0.2,1) infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .scm-rise, .scm-rise.scm-rise-in, .scm-icon-wrap, .scm-ping-dot::after, .scm-feature-card, .scm-hero-card, .scm-blob {
            animation: none !important; opacity: 1 !important; transform: none !important; transition: none !important;
          }
        }
      `}</style>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* HERO */}
        <div
          ref={heroRef}
          onMouseMove={handleHeroMove}
          onMouseLeave={resetHeroTilt}
          className={`scm-hero-card lg:col-span-2 relative overflow-hidden rounded-3xl text-white p-5 md:p-6 shadow-lg bg-gradient-to-br from-red-900 via-red-800 to-rose-950 scm-rise ${sectionInView ? "scm-rise-in" : ""}`}
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="scm-blob absolute -right-16 -top-16 w-48 h-48 rounded-full bg-white/25 blur-3xl"
            style={{ transform: parallaxA }}
          ></div>
          <div
            className="scm-blob absolute -left-12 bottom-0 w-40 h-40 rounded-full bg-red-200/25 blur-3xl"
            style={{ transform: parallaxB }}
          ></div>
          <div className="absolute inset-0 bg-black/25"></div>

          <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-6">
            <div className="flex flex-col justify-between flex-1 min-w-0 w-full">
              <div>
                <div className="inline-flex items-center gap-2 mb-3">
                  <span className="relative w-1.5 h-1.5 rounded-full bg-white scm-ping-dot text-white"></span>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-white/80">
                    Most Popular
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-black mb-2 leading-tight tracking-tight">
                  Compare Colleges Like Never Before
                </h3>

                <p className="text-white/85 text-sm leading-6 max-w-md">
                  Compare placements, ROI, fees, cutoff, campus life, rankings,
                  faculty, hostel, scholarships and 120+ parameters in seconds.
                </p>
              </div>

              <div className="flex items-center flex-wrap gap-x-5 gap-y-2 mt-5 pt-4 border-t border-white/20">
                <span className="text-xs font-semibold text-white">
                  10,000+ Colleges
                </span>
                <span className="w-1 h-1 rounded-full bg-white/40 hidden sm:block"></span>
                <span className="text-xs font-semibold text-white">
                  AI Insights
                </span>
                <span className="w-1 h-1 rounded-full bg-white/40 hidden sm:block"></span>
                <span className="text-xs font-semibold text-white">
                  Smart Rankings
                </span>
              </div>
            </div>

            <div className="flex items-center">
              <div
                className="bg-white/95 backdrop-blur text-gray-900 rounded-2xl p-4 shadow-xl border border-white/40 min-w-52"
                style={{ transform: "translateZ(40px)" }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-3">
                  Match Score
                </p>
                <div className="space-y-3">
                  {RANKED_COLLEGES.map((college, i) => (
                    <RankRow
                      key={college.name}
                      college={college}
                      index={i}
                      sectionInView={sectionInView}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature cards */}
        {FEATURES.map((feature, i) => (
          <FeatureCard
            key={feature.title}
            feature={feature}
            i={i}
            sectionInView={sectionInView}
          />
        ))}
      </div>
    </section>
  );
};

export default SmartComparisonModule;
