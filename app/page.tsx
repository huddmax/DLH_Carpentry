"use client";
import Image from "next/image";
import Confetti from "react-confetti";
import { useEffect, useRef, useState } from "react";

const links = ["Services", "Our Work", "About", "Contact"];
// Proposed categories and wording awaiting business approval.
const services = [
  {
    title: "Renovations",
    type: "Renovation",
    icon: "M2 11 12 3l10 8M5 10v11h14V10M10 21v-7h4v7",
  },
  {
    title: "Decks & Outdoor Living",
    type: "Deck or outdoor living",
    icon: "M2 4h20M4 4v16m16 0V4M2 15h20v3H2zM8 4v11m4-11v11m4-11v11",
  },
  {
    title: "General Carpentry",
    type: "General carpentry",
    icon: "M3 3h5v13h13v5H3zM3 7h2m-2 4h2m-2 4h2m3 6v-2m4 2v-2m4 2v-2",
  },
  {
    title: "Repairs & Maintenance",
    type: "Repair or maintenance",
    icon: "M14 3a6 6 0 0 0-5 8L3 17a2.8 2.8 0 0 0 4 4l6-6a6 6 0 0 0 8-7l-4 4-4-4 4-5z",
  },
  {
    title: "Emergency Repairs",
    type: "Emergency repair",
    icon: "M3 21h18M5 18v-5a7 7 0 0 1 14 0v5zM12 1v2M3 5l2 2m16-2-2 2M9 13q0-3 3-4",
    note: "Urgent carpentry repairs and make-safe work, subject to availability.",
  },
  {
    title: "Other Projects",
    type: "Other",
    icon: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 17.5h7m-3.5-3.5v7",
  },
];
// Replace image paths, titles, alt text and categories with approved project details.
const projects = [
  {
    image: "/deck.webp",
    title: "Timber deck and pergola",
    category: "Decks",
    alt: "Timber steps leading from a garden to a covered deck",
  },
  {
    image: "/entry.webp",
    title: "Front entry",
    category: "Renovations",
    alt: "Entrance with vertical timber cladding",
  },
  {
    image: "/stairs.webp",
    title: "Oak staircase",
    category: "Carpentry",
    alt: "Timber stairs alongside a slatted screen",
  },
];
function Icon({ path = "M4 12h16m-7-7 7 7-7 7" }: { path?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}
function Quote() {
  return (
    <a className="cta" href="#contact">
      Get a Quote <Icon />
    </a>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > 48);
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className={scrolled ? "scrolled" : ""}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      onClick={(e) => {
        if (e.target instanceof Element && e.target.closest("a"))
          setOpen(false);
      }}
    >
      <a href="#home">
        <Image
          width={420}
          height={280}
          src="/brand/logo.webp"
          alt="DLH Carpentry"
          unoptimized
          preload
        />
      </a>
      <button
        className="menu"
        ref={menu}
        aria-controls="navigation"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        <Icon
          path={open ? "M4 4l16 16M4 20 20 4" : "M2 5h20M2 12h20M2 19h20"}
        />
      </button>
      <nav id="navigation" className={open ? "open" : ""}>
        {links.map((label) => (
          <a
            key={label}
            href={"#" + (label === "Our Work" ? "work" : label.toLowerCase())}
          >
            {label}
          </a>
        ))}
        <Quote />
      </nav>
      <Quote />
    </header>
  );
}
function Work() {
  const [filter, setFilter] = useState("All");
  return (
    <section id="work">
      <h2>Our Work</h2>
      <p>
        These AI-generated images are placeholders. They don’t show completed
        DLH projects.
      </p>
      <div className="filters flex flex-wrap gap-2 my-7">
        {["All", ...new Set(projects.map((project) => project.category))].map(
          (category) => (
            <button
              key={category}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ),
        )}
      </div>
      <div aria-live="polite" className="grid gap-6 md:grid-cols-3">
        {projects
          .filter((project) => filter === "All" || project.category === filter)
          .map((project) => (
            <figure key={project.image}>
              <div className="relative aspect-[5/4]">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(min-width:768px) 30vw, 92vw"
                  className="object-cover"
                />
                <span className="tag">Concept image</span>
              </div>
              <figcaption className="mt-3 text-xl font-extrabold">
                {project.title}
              </figcaption>
            </figure>
          ))}
      </div>
    </section>
  );
}
export default function Home() {
  const [type, setType] = useState("");
  const [demo, setDemo] = useState(false);
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    if (!burst) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => setBurst(0);
    motion.addEventListener("change", stop);
    return () => motion.removeEventListener("change", stop);
  }, [burst]);

  return (
    <div id="home">
      <Header />
      <main>
        <section className="hero">
          <Image
            src="/carpentry.webp"
            alt="Carpenter fixing a timber decking board"
            fill
            preload
            unoptimized
            className="object-cover"
          />
          <div className="relative">
            <div className="brand">DLH Carpentry</div>
            <h1>
              Carpentry &amp;
              <br />
              Renovations<span>.</span>
            </h1>
            <div className="actions flex flex-wrap gap-3">
              <Quote />
              <a className="cta secondary" href="#work">
                View Our Work
              </a>
            </div>
          </div>
          <span className="tag">Concept image</span>
        </section>
        <section id="services">
          <h2>Our Services</h2>
          <p>Proposed services are subject to confirmation by DLH Carpentry.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {services.map((service) => (
              <a
                key={service.type}
                className={service.note ? "service urgent" : "service"}
                href="#contact"
                onClick={() => {
                  setType(service.type);
                  setDemo(false);
                }}
              >
                <Icon path={service.icon} />
                <div>
                  {service.title}
                  {service.note && <p>{service.note}</p>}
                </div>
                <Icon />
              </a>
            ))}
          </div>
        </section>
        <Work />
        <section id="about">
          <h2>About DLH</h2>
          <p>
            DLH Carpentry is an Australian carpentry business. This website is a
            prototype. We’ll add the story behind DLH and photos of real
            projects once approved.
          </p>
        </section>
        <section
          id="contact"
          className="grid lg:grid-cols-[2fr_3fr] gap-8 lg:gap-20"
        >
          <div>
            <h2>Let’s talk about your project.</h2>
            <p>
              Describe the job, where it’s located and what needs fixing or
              building.
            </p>
            <p className="mt-5">
              <strong>Demo only.</strong> Use sample details. Nothing is sent or
              saved. This form can’t arrange urgent help.
            </p>
            {/* Add confirmed business contact details here. */}
          </div>
          <form
            noValidate
            autoComplete="off"
            className="grid sm:grid-cols-2 gap-5"
            onChange={() => setDemo(false)}
            onSubmit={(e) => {
              e.preventDefault();
              setDemo(true);
              if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                setBurst((current) => current + 1);
              }
            }}
          >
            <label htmlFor="quote-name">
              Name
              <input id="quote-name" />
            </label>
            <label htmlFor="quote-email">
              Email
              <input id="quote-email" inputMode="email" />
            </label>
            <label htmlFor="quote-phone">
              Phone
              <input id="quote-phone" type="tel" />
            </label>
            <label htmlFor="quote-location">
              Suburb or postcode
              <input id="quote-location" />
            </label>
            <label htmlFor="quote-type" className="sm:col-span-2">
              Project type
              <select id="quote-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="">Select a project type</option>
                {services.map((service) => (
                  <option key={service.type}>{service.type}</option>
                ))}
              </select>
            </label>
            <label htmlFor="quote-details" className="sm:col-span-2">
              Project details
              <textarea id="quote-details" rows={4} />
            </label>
            <div className="sm:col-span-2">
              <button className="cta">
                Get a Quote <Icon />
              </button>
              <div role="status">
                {demo && (
                  <p className="mt-4 font-bold">
                    Demo only. Your quote request hasn’t been sent. No details
                    have been saved.
                  </p>
                )}
              </div>
            </div>
          </form>
          {burst > 0 && (
            <Confetti
              key={burst}
              aria-hidden="true"
              width={window.innerWidth}
              height={window.innerHeight}
              style={{ position: "fixed", width: "100%", height: "100%", zIndex: 50 }}
              numberOfPieces={800}
              recycle={false}
              tweenDuration={6000}
              onConfettiComplete={() => setBurst(0)}
              initialVelocityY={{ min: 1, max: 6 }}
              colors={["#ab3823", "#202120", "#f8f6ef", "#d45c3c", "#bb885e"]}
            />
          )}
        </section>
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-5">
        <strong>DLH Carpentry · Prototype</strong>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
