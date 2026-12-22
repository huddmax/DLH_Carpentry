"use client";
import Image from "next/image";
import { useRef, useState } from "react";

const ideas = [
  [
    "deck",
    "Outdoor living",
    "A timber deck and pergola overlooking a native garden",
    "Wide steps connect the deck to the garden, while overhead battens filter the afternoon sun.",
  ],
  [
    "stairs",
    "Interior details",
    "Oak stairs with a vertical timber screen",
    "A slatted screen lets light through the stairwell and echoes the grain of the treads.",
  ],
  [
    "entry",
    "Exterior finishes",
    "Timber-clad entrance framed by gum trees",
    "Vertical boards wrap around the entry, with dark trim framing the front door.",
  ],
];
function Arrow({ direction = 0 }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      style={{ transform: "rotate(" + direction + "deg)" }}
      aria-hidden
    >
      <path d="M3 12h18m-8-8 8 8-8 8" />
    </svg>
  );
}
function Brief() {
  const ref = useRef<HTMLDialogElement>(null);
  const [area, setArea] = useState("");
  const [goal, setGoal] = useState("");
  const [done, setDone] = useState(false);
  return (
    <>
      <button className="cta" onClick={() => ref.current?.showModal()}>
        Get a quote <Arrow direction={-45} />
      </button>
      <dialog ref={ref} aria-label="Quote planner">
        <button
          className="absolute right-5 top-3 text-3xl"
          aria-label="Close"
          onClick={() => ref.current?.close()}
        >
          ×
        </button>
        <small>Prototype only</small>
        <h2>{done ? "Your project brief" : "Plan your quote"}</h2>
        <p>Quote requests are not open yet. Nothing is saved or sent.</p>
        {done ? (
          <>
            <p className="my-6 font-bold">
              I’d like to discuss {area.toLowerCase()} with a focus on{" "}
              {goal.toLowerCase()}.
            </p>
            <button className="cta" onClick={() => setDone(false)}>
              Edit brief
            </button>
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <label>
              What are you planning?
              <select
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
              >
                <option value="">Choose a space</option>
                <option>An outdoor space</option>
                <option>An interior space</option>
                <option>A home exterior</option>
              </select>
            </label>
            <label>
              What matters most?
              <select
                required
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              >
                <option value="">Choose a priority</option>
                <option>Durability</option>
                <option>Natural finishes</option>
                <option>Ease of maintenance</option>
              </select>
            </label>
            <button className="cta">
              Preview brief <Arrow />
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
export default function Home() {
  const [slide, show] = useState(0);
  const [menu, toggle] = useState(false);
  const [id, title, alt] = ideas[slide];
  return (
    <div id="home">
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <a href="#home" onClick={() => toggle(false)}>
          <Image
            width={128}
            height={85}
            src="/brand/logo.webp"
            alt="DLH Carpentry"
            unoptimized
          />
        </a>
        <nav
          id="navigation"
          className={menu ? "open" : ""}
          onClick={() => toggle(false)}
        >
          <a href="#home">Home</a>
          <a href="#inspiration">Inspiration</a>
          <a href="#about">About DLH</a>
        </nav>
        <Brief />
        <button
          className="menu"
          aria-label="Menu"
          aria-controls="navigation"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? "×" : "☰"}
        </button>
      </header>
      <main>
        <section className="hero">
          <Image
            src={"/" + id + ".webp"}
            alt={alt}
            fill
            preload
            unoptimized
            className="object-cover"
          />
          <div className="relative">
            <small>DLH Carpentry</small>
            <h1>
              Carpentry for
              <br />
              Australian living<span>.</span>
            </h1>
            <div className="flex flex-wrap items-center gap-6 sm:gap-9">
              <Brief />
              <a className="link" href="#inspiration">
                Explore ideas <Arrow direction={90} />
              </a>
            </div>
          </div>
          <div className="bar">
            <div className="count">
              0{slide + 1}
              <div>
                <i
                  style={{ width: ((slide + 1) * 100) / ideas.length + "%" }}
                />
              </div>
              03
            </div>
            <div aria-live="polite" className="caption">
              {title} · AI concept
            </div>
            {[-1, 1].map((n) => (
              <button
                key={n}
                aria-label={n < 0 ? "Previous concept" : "Next concept"}
                onClick={() => show((slide + n + ideas.length) % ideas.length)}
              >
                <Arrow direction={n < 0 ? 180 : 0} />
              </button>
            ))}
          </div>
        </section>
        <section id="inspiration">
          <small>Design inspiration</small>
          <h2>Timber in focus</h2>
          <p>
            These AI-generated concepts illustrate design ideas only. They do
            not show DLH projects or confirmed services.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-9">
            {ideas.map(([key, name, description, detail]) => (
              <details key={key}>
                <summary>
                  <Image
                    src={"/" + key + ".webp"}
                    alt={description}
                    width={600}
                    height={420}
                    className="w-full aspect-[1.45] object-cover mb-4"
                  />
                  {name}
                </summary>
                <p>{detail}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="about">
          <small>About DLH</small>
          <h2>DLH Carpentry</h2>
          <p>
            This prototype for an Australian carpentry business explores how
            timber can shape everyday spaces. Services, project photos and
            contact details are awaiting confirmation.
          </p>
          <Brief />
        </section>
      </main>
      <footer className="flex justify-between">
        DLH Carpentry · Prototype
        <a href="#home" className="link">
          Back to top <Arrow direction={-90} />
        </a>
      </footer>
    </div>
  );
}
