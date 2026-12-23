"use client";

import Image from "next/image";
import emailjs from "@emailjs/browser";
import { useEffect, useRef, useState } from "react";

const galleryItems = [
  { src: "/gallery.jpg", alt: "Students together on campus" },
  { src: "/gallery-1.jpeg", alt: "School activity highlight" },
  { src: "/gallery-2.jpg", alt: "Campus moment" },
  { src: "/gallery-3.jpg", alt: "Students collaborating" },
  { src: "/gallery-4.png", alt: "Classroom scene" },
  { src: "/gallery-5.jpg", alt: "Student achievement" },
  { src: "/gallery-6.jpeg", alt: "Paradise Hope school image" },
  { src: "/gallery-7.JPG", alt: "School cover image" },
];

const highlights = [
  { label: "Students", value: 840, suffix: "" },
  { label: "Student-Teacher Ratio", value: 11, suffix: ":1" },
  { label: "AP & Honors Courses", value: 26, suffix: "" },
];

export default function Home() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [applicationError, setApplicationError] = useState("");
  const [highlightCounts, setHighlightCounts] = useState(() => highlights.map(() => 0));
  const [hasAnimatedHighlights, setHasAnimatedHighlights] = useState(false);
  const statsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % galleryItems.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      }

      if (event.key === "ArrowRight") {
        setLightboxIndex((prev) => ((prev ?? 0) + 1) % galleryItems.length);
      }

      if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) => ((prev ?? 0) - 1 + galleryItems.length) % galleryItems.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  useEffect(() => {
    if (!isApplicationOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsApplicationOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isApplicationOpen]);

  useEffect(() => {
    const node = statsRef.current;

    if (!node || hasAnimatedHighlights) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        return;
      }

      setHasAnimatedHighlights(true);

      const duration = 2200;
      const startTime = performance.now();

      const animate = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        setHighlightCounts(
          highlights.map((item) => Math.round(item.value * easedProgress)),
        );

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
      observer.disconnect();
    });

    observer.observe(node);

    return () => observer.disconnect();
  }, [hasAnimatedHighlights]);

  const academics = [
    {
      title: "Nursery and Kindergarten",
      description:
        "A foundation in literacy, math, and character through joyful, structured learning.",
    },
    {
      title: "Middle School",
      description:
        "Intentional advising and rigorous coursework that grows independent thinkers.",
    },
    {
      title: "JHS",
      description:
        "College-preparatory academics, leadership opportunities, and faith-integrated mentoring.",
    },
  ];

  const newsAndEvents = [
    { month: "Aug", title: "First Day of School", time: "August 13, 8:00 AM" },
    {
      month: "Sep",
      title: "Homecoming Week",
      time: "September 16-20",
    },
    {
      month: "Oct",
      title: "Fall Preview Night",
      time: "October 10, 6:00 PM",
    },
  ];

  return (
    <div className="flex flex-1">
      <main className="w-full overflow-hidden bg-surface shadow-[0_28px_90px_rgba(20,63,43,0.18)]">
        <section className="relative isolate min-h-[6.85in] overflow-hidden px-6 pb-6 pt-6 sm:px-10 lg:h-[6.85in] lg:px-14">
          <Image
            src="/hero.jpg"
            alt="School campus"
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f3525]/90 via-[#0f3525]/78 to-[#0f3525]/45" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_18%,rgba(255,255,255,0.15),transparent_32%)]" />

          <nav className="reveal-up relative z-10 flex items-center justify-between gap-2 text-white sm:gap-4">
            <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
              <Image
                src="/logo.jpg"
                alt="Paradise Hope International School logo"
                width={52}
                height={52}
                className="h-10 w-10 shrink-0 object-contain"
              />
              <div className="min-w-0">
                <p className="break-words text-[11px] font-semibold leading-4 tracking-[0.12em] text-[#c7ddc2] sm:text-[20px] sm:leading-normal sm:tracking-[0.24em]">
                  PARADISE HOPE INTERNATIONAL SCHOOL
                </p>
                <p className="text-[11px] leading-4 text-white/75 sm:text-sm sm:leading-normal">&quot;Nyansa mfiase ne Onyankopon suro&quot;</p>
              </div>
            </div>
            <a
              href="#admissions"
              onClick={(event) => {
                event.preventDefault();
                setIsApplicationOpen(true);
              }}
              className="shrink-0 whitespace-nowrap rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(15,53,37,0.35)] transition hover:bg-brand-strong sm:px-6 sm:py-3"
            >
              APPLY NOW
            </a>
          </nav>

          <div className="relative z-10 mt-6 grid gap-6 lg:grid-cols-[1.18fr_0.82fr] lg:items-end">
            <div className="space-y-3">
              <h1 className="reveal-up reveal-up-delay-1 font-display text-3xl leading-[1.1] text-white sm:text-4xl lg:text-5xl">
                A legacy of academic distinction dedicated to holistic intellectual growth.
              </h1>
              <p className="reveal-up reveal-up-delay-2 max-w-xl text-sm leading-6 text-[#ecf2eb] sm:text-base">
                Our single-campus community equips students from early childhood through graduation to lead with conviction, serve with compassion, and pursue excellence.
              </p>
              <div className="reveal-up reveal-up-delay-3 flex flex-wrap gap-3">
                <a
                  href="#academics"
                  className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(15,53,37,0.35)] transition hover:bg-brand-strong"
                >
                  Explore Academics
                </a>
                <a
                  href="#events"
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-foreground ring-1 ring-black/10 transition hover:bg-[#f6f2e9]"
                >
                  Upcoming Events
                </a>
              </div>
            </div>

          </div>
        </section>

        <section className="grid gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1fr_1fr] lg:px-14 lg:py-16">
          <div className="relative overflow-hidden rounded-3xl">
            <Image src="/window.jpg" alt="Students on campus" width={1200} height={800} className="h-full min-h-[330px] w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-xs font-bold tracking-[0.2em] text-accent">ABOUT OUR SCHOOL</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">A place where perseverance, scholarship, and service meet</h2>
            <p className="mt-4 leading-8 text-[var(--ink-soft)]">
              We build a disciplined and joyful learning culture where each student is known, challenged, and encouraged to grow in wisdom and character.
            </p>
            <p className="mt-3 leading-8 text-[var(--ink-soft)]">
              Families value our close community, committed faculty, and a program that prepares students to flourish in high school and beyond.
            </p>
          </div>

          <div className="lg:col-span-2">
            <div className="mb-5 flex items-end justify-between gap-4">
              <h3 className="font-display text-2xl sm:text-3xl">Campus Life Gallery</h3>
            </div>

            <div className="grid auto-rows-[150px] grid-cols-2 gap-4 sm:auto-rows-[180px] sm:grid-cols-3 lg:auto-rows-[170px] lg:grid-cols-6">
              <button
                type="button"
                onClick={() => setLightboxIndex(featuredIndex)}
                className="group relative col-span-2 row-span-2 overflow-hidden rounded-3xl lg:col-span-3 lg:rotate-[-0.7deg] lg:hover:rotate-0"
                aria-label="Open featured gallery image"
              >
                <Image
                  src={galleryItems[featuredIndex].src}
                  alt={galleryItems[featuredIndex].alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-10 text-left text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                  Featured
                </div>
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex(1)}
                className="group relative col-span-1 row-span-1 overflow-hidden rounded-2xl lg:col-span-1 lg:row-span-1 lg:rotate-[0.8deg] lg:hover:rotate-0"
                aria-label="Open gallery image"
              >
                <Image
                  src={galleryItems[1].src}
                  alt={galleryItems[1].alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex(2)}
                className="group relative col-span-1 row-span-2 overflow-hidden rounded-2xl lg:col-span-1 lg:row-span-2 lg:rotate-[-1.1deg] lg:hover:rotate-0"
                aria-label="Open gallery image"
              >
                <Image
                  src={galleryItems[2].src}
                  alt={galleryItems[2].alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex(3)}
                className="group relative col-span-1 row-span-2 overflow-hidden rounded-2xl lg:col-span-1 lg:row-span-2 lg:rotate-[1.2deg] lg:hover:rotate-0"
                aria-label="Open gallery image"
              >
                <Image
                  src={galleryItems[3].src}
                  alt={galleryItems[3].alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="group relative col-span-1 row-span-1 overflow-hidden rounded-2xl lg:col-span-1 lg:row-span-1 lg:rotate-[0.3deg] lg:hover:rotate-0"
                aria-label="Open gallery image"
              >
                <Image
                  src={galleryItems[0].src}
                  alt={galleryItems[0].alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex(4)}
                className="group relative col-span-1 row-span-1 overflow-hidden rounded-2xl lg:col-span-2 lg:row-span-1 lg:rotate-[-0.9deg] lg:hover:rotate-0"
                aria-label="Open gallery image"
              >
                <Image
                  src={galleryItems[4].src}
                  alt={galleryItems[4].alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex(5)}
                className="group relative col-span-1 row-span-1 overflow-hidden rounded-2xl lg:col-span-1 lg:row-span-1 lg:rotate-[0.6deg] lg:hover:rotate-0"
                aria-label="Open gallery image"
              >
                <Image
                  src={galleryItems[5].src}
                  alt={galleryItems[5].alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex(6)}
                className="group relative col-span-2 row-span-1 overflow-hidden rounded-2xl lg:col-span-2 lg:row-span-1 lg:rotate-[-0.4deg] lg:hover:rotate-0"
                aria-label="Open gallery image"
              >
                <Image
                  src={galleryItems[6].src}
                  alt={galleryItems[6].alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex(7)}
                className="group relative col-span-1 row-span-1 overflow-hidden rounded-2xl lg:col-span-1 lg:row-span-1 lg:rotate-[0.3deg] lg:hover:rotate-0"
                aria-label="Open gallery image"
              >
                <Image
                  src={galleryItems[7].src}
                  alt={galleryItems[7].alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2">
              {galleryItems.map((item, index) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setFeaturedIndex(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    featuredIndex === index ? "w-7 bg-brand" : "w-2.5 bg-brand/35 hover:bg-brand/60"
                  }`}
                  aria-label={`Set featured image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="academics" className="px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="mb-8">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-accent">ACADEMICS</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl">Intentional formation at every grade level</h2>
            </div>
          </div>

          <div ref={statsRef} className="reveal-up mb-8 rounded-3xl bg-white/92 p-6 shadow-[0_16px_50px_rgba(20,63,43,0.08)] ring-1 ring-black/5 backdrop-blur-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">At a glance</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {highlights.map((item, index) => (
                <div key={item.label} className="rounded-2xl bg-surface-alt/60 px-4 py-3">
                  <p className="font-display text-3xl text-foreground">
                    {highlightCounts[index]}{item.suffix}
                  </p>
                  <p className="text-sm text-[var(--ink-soft)]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {academics.map((program) => (
              <article
                key={program.title}
                className="rounded-3xl border border-black/5 bg-[#fffef9] p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="font-display text-2xl">{program.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{program.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="events"
          className="grid gap-8 bg-[#123925] px-6 py-12 text-white sm:px-10 lg:grid-cols-[1fr_1fr] lg:px-14 lg:py-16"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#cee7c8]">NEWS & EVENTS</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Stay connected to campus life</h2>
            <p className="mt-4 max-w-md leading-8 text-white/75">
              Follow important dates and signature events that shape each season of our school community.
            </p>
          </div>
          <div className="space-y-3">
            {newsAndEvents.map((event) => (
              <div
                key={event.title}
                className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/10"
              >
                <div className="w-14 rounded-xl bg-brand px-3 py-2 text-center font-display text-xl text-white">
                  {event.month}
                </div>
                <div>
                  <p className="font-semibold">{event.title}</p>
                  <p className="text-sm text-white/75">{event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="admissions"
          className="flex flex-col items-start justify-between gap-6 px-6 py-12 sm:px-10 lg:flex-row lg:items-center lg:px-14"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-accent">ADMISSIONS</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Applications are open for 2026-2027</h2>
            <p className="mt-3 max-w-xl leading-8 text-[var(--ink-soft)]">
              Schedule a tour, meet our leadership team, and explore what makes our student experience distinct.
            </p>
          </div>
          <a
            href="#admissions"
            onClick={(event) => {
              event.preventDefault();
              setIsApplicationOpen(true);
            }}
            className="rounded-full bg-foreground px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand"
          >
            Apply Now
          </a>
        </section>

        <footer className="border-t border-black/5 bg-[#0f3525] px-6 py-10 text-white sm:px-10 lg:px-14">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#c7ddc2]">PARADISE HOPE INTERNATIONAL SCHOOL</p>
              <p className="mt-3 max-w-md text-sm leading-7 text-white/75">
                &quot;Nyansa mfiase ne Onyankopon suro&quot;
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#c7ddc2]">Quick Links</p>
              <div className="mt-4 flex flex-col gap-2 text-sm text-white/75">
                <a href="#academics" className="transition hover:text-white">
                  Academics
                </a>
                <a href="#events" className="transition hover:text-white">
                  Events
                </a>
                <a href="#admissions" className="transition hover:text-white">
                  Admissions
                </a>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#c7ddc2]">Contact</p>
              <div className="mt-4 space-y-3 text-sm text-white/75">
                <a href="tel:+233243203591" className="block transition hover:text-white">
                  +233 243 203 591
                </a>
                <a href="tel:+233556734338" className="block transition hover:text-white">
                  +233 556 734 338
                </a>
                <div className="pt-2">
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#c7ddc2]">Socials</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href="https://www.tiktok.com/@paradisehope"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15"
                      aria-label="TikTok"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                        <path d="M14.5 3c.7 1.9 2.1 3.4 4 4v3.1c-1.5 0-3-.4-4.3-1.1v5.4c0 3.3-2.7 5.9-6 5.9S2.2 17.7 2.2 14.4s2.7-5.9 6-5.9c.3 0 .6 0 .8.1v3.2c-.3-.1-.5-.1-.8-.1-1.5 0-2.8 1.2-2.8 2.7s1.3 2.7 2.8 2.7 2.7-1.2 2.7-2.7V3h3.6z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.instagram.com/paradisehope"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15"
                      aria-label="Instagram"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 2.2A5.8 5.8 0 1 1 6.2 12 5.8 5.8 0 0 1 12 6.2zm0 2A3.8 3.8 0 1 0 15.8 12 3.8 3.8 0 0 0 12 8.2zm6-2.9a1.2 1.2 0 1 1-1.2 1.2A1.2 1.2 0 0 1 18 5.3z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.facebook.com/paradisehope"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15"
                      aria-label="Facebook"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                        <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.8c0-.9.2-1.5 1.5-1.5h1.6V4.5c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.3v2.2H7v3.1h2.6v8h3.9z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              <a
                href="#admissions"
                className="mt-5 inline-flex rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(15,53,37,0.35)] transition hover:bg-brand-strong"
              >
                Schedule a Visit
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-5 text-sm text-white/60">
            <p>© 2026 Paradise Hope International School. All rights reserved.</p>
          </div>
        </footer>

        {isApplicationOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#e8efe8]/90 px-4 py-6 backdrop-blur-sm"
            onClick={() => setIsApplicationOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Application form"
          >
            <div
              className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-[1.8rem] border border-white/70 bg-[#edf3ee] p-4 text-foreground shadow-[18px_18px_40px_rgba(163,181,165,0.55),-18px_-18px_40px_rgba(255,255,255,0.9)] sm:p-6"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">Application Form</p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl">Student Admission Details</h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--ink-soft)]">
                    Please complete all required fields. Email and notes are optional.
                  </p>
                </div>
                <button
                  type="button"
                  className="rounded-full bg-[#edf3ee] px-3 py-2 text-sm font-semibold text-foreground shadow-[6px_6px_14px_rgba(163,181,165,0.45),-6px_-6px_14px_rgba(255,255,255,0.9)] transition hover:shadow-[inset_4px_4px_10px_rgba(163,181,165,0.35),inset_-4px_-4px_10px_rgba(255,255,255,0.95)]"
                  onClick={() => setIsApplicationOpen(false)}
                >
                  Close
                </button>
              </div>

              <form
                className="mt-6 grid gap-3 lg:grid-cols-2"
                onSubmit={async (event) => {
                  event.preventDefault();
                  setApplicationStatus("sending");
                  setApplicationError("");

                  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
                  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
                  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

                  if (!serviceId || !templateId || !publicKey) {
                    setApplicationStatus("error");
                    setApplicationError("Application delivery is not configured. Please contact the school directly.");
                    return;
                  }

                  const form = event.currentTarget;
                  const formData = new FormData(form);

                  try {
                    await emailjs.send(
                      serviceId,
                      templateId,
                      Object.fromEntries(formData.entries()),
                      { publicKey },
                    );
                    setApplicationStatus("success");
                    form.reset();
                    setIsApplicationOpen(false);
                  } catch {
                    setApplicationStatus("error");
                    setApplicationError("The application could not be sent. Please try again.");
                  }
                }}
              >
                <div className="lg:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-foreground" htmlFor="student-name">
                    Student Full Name
                  </label>
                  <input
                    id="student-name"
                    name="studentName"
                    required
                    className="w-full rounded-2xl border-0 bg-[#edf3ee] px-4 py-2.5 text-sm text-foreground outline-none shadow-[inset_6px_6px_14px_rgba(163,181,165,0.35),inset_-6px_-6px_14px_rgba(255,255,255,0.9)] placeholder:text-slate-400"
                    placeholder="Enter student's full name"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-foreground" htmlFor="student-dob">
                    Date of Birth
                  </label>
                  <input
                    id="student-dob"
                    name="studentDob"
                    type="date"
                    required
                    className="w-full rounded-2xl border-0 bg-[#edf3ee] px-4 py-2.5 text-sm text-foreground outline-none shadow-[inset_6px_6px_14px_rgba(163,181,165,0.35),inset_-6px_-6px_14px_rgba(255,255,255,0.9)]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-foreground" htmlFor="student-class">
                    Class
                  </label>
                  <select
                    id="student-class"
                    name="studentClass"
                    required
                    defaultValue=""
                    className="w-full rounded-2xl border-0 bg-[#edf3ee] px-4 py-2.5 text-sm text-foreground outline-none shadow-[inset_6px_6px_14px_rgba(163,181,165,0.35),inset_-6px_-6px_14px_rgba(255,255,255,0.9)]"
                  >
                    <option value="" disabled>
                      Select class
                    </option>
                    <optgroup label="Nursery">
                      <option value="nursery-1">Nursery 1</option>
                      <option value="nursery-2">Nursery 2</option>
                    </optgroup>
                    <optgroup label="Class (1-6)">
                      {Array.from({ length: 6 }, (_, index) => {
                        const classNumber = index + 1;
                        return (
                          <option key={`class-${classNumber}`} value={`class-${classNumber}`}>
                            Class {classNumber}
                          </option>
                        );
                      })}
                    </optgroup>
                    <optgroup label="JHS (1-3)">
                      {Array.from({ length: 3 }, (_, index) => {
                        const jhsNumber = index + 1;
                        return (
                          <option key={`jhs-${jhsNumber}`} value={`jhs-${jhsNumber}`}>
                            JHS {jhsNumber}
                          </option>
                        );
                      })}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-foreground" htmlFor="guardian-name">
                    Parent / Guardian Full Name
                  </label>
                  <input
                    id="guardian-name"
                    name="guardianName"
                    required
                    className="w-full rounded-2xl border-0 bg-[#edf3ee] px-4 py-2.5 text-sm text-foreground outline-none shadow-[inset_6px_6px_14px_rgba(163,181,165,0.35),inset_-6px_-6px_14px_rgba(255,255,255,0.9)] placeholder:text-slate-400"
                    placeholder="Enter parent or guardian name"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-foreground" htmlFor="guardian-relationship">
                    Relationship to Student
                  </label>
                  <input
                    id="guardian-relationship"
                    name="guardianRelationship"
                    required
                    className="w-full rounded-2xl border-0 bg-[#edf3ee] px-4 py-2.5 text-sm text-foreground outline-none shadow-[inset_6px_6px_14px_rgba(163,181,165,0.35),inset_-6px_-6px_14px_rgba(255,255,255,0.9)] placeholder:text-slate-400"
                    placeholder="e.g. Mother, Father, Aunt, Uncle"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-foreground" htmlFor="guardian-phone">
                    Parent / Guardian Telephone Number
                  </label>
                  <input
                    id="guardian-phone"
                    name="guardianPhone"
                    type="tel"
                    required
                    className="w-full rounded-2xl border-0 bg-[#edf3ee] px-4 py-2.5 text-sm text-foreground outline-none shadow-[inset_6px_6px_14px_rgba(163,181,165,0.35),inset_-6px_-6px_14px_rgba(255,255,255,0.9)] placeholder:text-slate-400"
                    placeholder="Enter phone number"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-foreground" htmlFor="residence">
                    Area of Residence
                  </label>
                  <input
                    id="residence"
                    name="residence"
                    required
                    className="w-full rounded-2xl border-0 bg-[#edf3ee] px-4 py-2.5 text-sm text-foreground outline-none shadow-[inset_6px_6px_14px_rgba(163,181,165,0.35),inset_-6px_-6px_14px_rgba(255,255,255,0.9)] placeholder:text-slate-400"
                    placeholder="Enter area of residence"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-foreground" htmlFor="email">
                    Email Address <span className="font-normal text-[var(--ink-soft)]">(optional)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="w-full rounded-2xl border-0 bg-[#edf3ee] px-4 py-2.5 text-sm text-foreground outline-none shadow-[inset_6px_6px_14px_rgba(163,181,165,0.35),inset_-6px_-6px_14px_rgba(255,255,255,0.9)] placeholder:text-slate-400"
                    placeholder="Enter email address"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-foreground" htmlFor="note">
                    Note <span className="font-normal text-[var(--ink-soft)]">(optional)</span>
                  </label>
                  <textarea
                    id="note"
                    name="note"
                    rows={3}
                    className="w-full rounded-3xl border-0 bg-[#edf3ee] px-4 py-2.5 text-sm text-foreground outline-none shadow-[inset_6px_6px_14px_rgba(163,181,165,0.35),inset_-6px_-6px_14px_rgba(255,255,255,0.9)] placeholder:text-slate-400"
                    placeholder="Add any extra information here"
                  />
                </div>

                <div className="lg:col-span-2 flex flex-col gap-3 pt-1 sm:flex-row sm:justify-end">
                  {applicationStatus === "error" && (
                    <p className="mr-auto self-center text-sm text-red-700" role="alert">
                      {applicationError}
                    </p>
                  )}
                  <button
                    type="button"
                    className="rounded-full bg-[#edf3ee] px-6 py-3 text-sm font-semibold text-foreground shadow-[6px_6px_14px_rgba(163,181,165,0.45),-6px_-6px_14px_rgba(255,255,255,0.9)] transition hover:shadow-[inset_4px_4px_10px_rgba(163,181,165,0.35),inset_-4px_-4px_10px_rgba(255,255,255,0.95)]"
                    onClick={() => setIsApplicationOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={applicationStatus === "sending"}
                    className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(15,53,37,0.35)] transition hover:bg-brand-strong disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {applicationStatus === "sending" ? "Submitting..." : "Submit Application"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 py-8"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <button
              type="button"
              className="absolute right-5 top-5 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white hover:bg-white/25"
              onClick={() => setLightboxIndex(null)}
            >
              Close
            </button>

            <button
              type="button"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 px-4 py-3 text-2xl text-white hover:bg-white/25"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex((prev) => ((prev ?? 0) - 1 + galleryItems.length) % galleryItems.length);
              }}
              aria-label="Previous image"
            >
              ‹
            </button>

            <div
              className="relative h-[74vh] w-full max-w-5xl overflow-hidden rounded-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={galleryItems[lightboxIndex].src}
                alt={galleryItems[lightboxIndex].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 px-4 py-3 text-2xl text-white hover:bg-white/25"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex((prev) => ((prev ?? 0) + 1) % galleryItems.length);
              }}
              aria-label="Next image"
            >
              ›
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
