import { useState, useEffect } from "react";
import { motion } from "framer-motion";

/* ================= TYPES ================= */

interface Project {
  title: string;
  description: string;
  images: string[];
  features: string[];
  stack: string[];
  github: string;
  demo: string;
}

interface CardProps {
  project: Project;
  onClick: () => void;
}

/* ================= DATA ================= */

const ongoing: Project[] = [
  {
    title: "LightPath",
    description: "Public transport scheduling and tracking system",
    images: [
      "/project-1.png",
      "/project-1b.png",
      "/project-1c.png",
      "/project-1d.png",
    ],
    features: [
      "Secure user authentication",
      "Passenger, conductor, and admin management",
      "Route and trip scheduling",
      "Weather-based trip simulation",
    ],
    stack: ["Python", "JavaScript", "HTML", "CSS", "PostgreSQL"],
    github: "https://github.com/sampsonkpe/capstone-lightpath-lite",
    demo: "",
  },
  {
    title: "Ride-Compare",
    description: "Real-time ride-hailing comparison tool",
    images: [
      "/project-2.png",
      "/project-2b.png",
      "/project-2c.png",
      "/project-2d.png",
    ],
    features: [
      "Compare ride prices and ETA",
      "Deep links to ride providers",
      "Saved frequent routes",
      "Cross-device sync",
    ],
    stack: ["JavaScript", "Python", "React", "Django"],
    github: "https://github.com/sampsonkpe/ride-compare",
    demo: "https://ridecompare-co.vercel.app/",
  },
  {
    title: "KAHWƐ by Maritina Foods",
    description: "Full-stack e-commerce and food-ordering platform",
    images: [
      "/project-4.png",
      "/project-4b.png",
      "/project-4c.png",
      "/project-4d.png",
      "/project-4e.png",
    ],
    features: [
      "Custom authentication, user management, and secure API access",
      "Product, category, and variant management with stock tracking",
      "Shopping cart, checkout, and order management system",
      "Delivery, pickup, address management, and Paystack payment integration",
    ],
    stack: ["Django", "TypeScript", "React", "Python", "PostgreSQL", "CSS"],
    github: "https://github.com/sampsonkpe/maritina_ecommerce",
    demo: "",
  },
];

const completed: Project[] = [
  {
    title: "Priven Wedding Website",
    description: "Premium wedding RSVP and event website",
    images: [
      "/project-3.png",
      "/project-3b.png",
      "/project-3c.png",
    ],
    features: [
      "RSVP form with Google Sheets integration",
      "Maps and event details",
      "Add-to-calendar functionality",
      "Cinematic UI design",
    ],
    stack: ["TypeScript", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/sampsonkpe/priven",
    demo: "https://priven.vercel.app/",
  },
  {
    title: "Wistech Corporate Website",
    description: "A modern corporate website for a tech company",
    images: [
      "/project-5.png",
      "/project-5b.png",
      "/project-5c.png",
      "/project-5d.png",
      "/project-5e.png",
      "/project-5f.png",
      "/project-5g.png",
      "/project-5h.png",
    ],
    features: [
      "Modern UI/UX design",
      "Responsive web layout",
      "Custom animations and interactions",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/sampsonkpe/wistech",
    demo: "https://wistech.vercel.app/",
  },
];

/* ================= UTIL ================= */

function getColor(tech: string): string {
  if (tech === "HTML") return "bg-orange-500";
  if (tech === "CSS") return "bg-blue-500";
  if (tech === "JavaScript") return "bg-yellow-400";
  if (tech === "TypeScript") return "bg-blue-300";
  if (tech === "Python") return "bg-green-700";
  if (tech === "React") return "bg-cyan-400";
  if (tech === "Django") return "bg-pink-500";
  if (tech === "PostgreSQL") return "bg-teal-200";
  return "bg-neutral-400";
}

/* ================= CARD ================= */

function Card({ project, onClick }: CardProps) {
  const [expanded, setExpanded] = useState(false);
  const MAX = 3;

  return (
    <div className="group rounded-xl overflow-hidden bg-card border border-border hover:shadow-lg transition">
      <button
        type="button"
        onClick={onClick}
        className="block w-full cursor-pointer text-left"
        aria-label={`View ${project.title} project details`}
      >
        <div className="aspect-video overflow-hidden">
          <img
            src={project.images[0]}
            alt={`${project.title} screenshot`}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition"
          />
        </div>
      </button>

      <div className="p-5 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">{project.title}</h3>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline"
            >
              Live Demo
            </a>
          )}
        </div>

        <p className="text-sm text-muted-foreground">
          {project.description}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* STACK */}
          <div className="flex flex-wrap gap-3 max-w-[80%]">
            {!expanded && (
              <>
                {project.stack.slice(0, MAX).map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${getColor(tech)}`}
                    />
                    {tech}
                  </div>
                ))}

                {project.stack.length > MAX && (
                  <button
                    type="button"
                    onClick={() => setExpanded(true)}
                    className="text-xs italic text-muted-foreground hover:underline"
                  >
                    +{project.stack.length - MAX} more
                  </button>
                )}
              </>
            )}

            {expanded && (
              <>
                {project.stack.map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${getColor(tech)}`}
                    />
                    {tech}
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="text-xs italic text-muted-foreground hover:underline"
                >
                  show less
                </button>
              </>
            )}
          </div>

          {/* GITHUB */}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="self-end sm:self-auto"
            >
              <img
                src="/icons/github-light.png"
                alt="GitHub"
                className="h-6 w-6 dark:hidden"
              />
              <img
                src="/icons/github-dark.png"
                alt="GitHub"
                className="h-6 w-6 hidden dark:block"
              />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= MODAL ================= */

interface ModalProps {
  project: Project | null;
  onClose: () => void;
}

function Modal({ project, onClose }: ModalProps) {
  const [slideState, setSlideState] = useState<{
    project: Project | null;
    index: number;
    paused: boolean;
  }>({
    project: null,
    index: 0,
    paused: false,
  });

  // Derive fresh slideshow state when the selected project changes.
  const currentState =
    slideState.project === project
      ? slideState
      : {
          project,
          index: 0,
          paused: false,
        };

  const index = currentState.index;
  const paused = currentState.paused;

  // Update the current image.
  const setIndex = (nextIndex: number | ((current: number) => number)) => {
    setSlideState((previous) => {
      const currentIndex =
        previous.project === project ? previous.index : 0;

      const newIndex =
        typeof nextIndex === "function"
          ? nextIndex(currentIndex)
          : nextIndex;

      return {
        project,
        index: newIndex,
        paused:
          previous.project === project ? previous.paused : false,
      };
    });
  };

  // Pause or resume the slideshow.
  const setPaused = (nextPaused: boolean) => {
    setSlideState((previous) => ({
      project,
      index: previous.project === project ? previous.index : 0,
      paused: nextPaused,
    }));
  };

  // Automatic slideshow.
  useEffect(() => {
    if (!project || paused || project.images.length <= 1) return;

    const interval = window.setInterval(() => {
      setSlideState((previous) => {
        const currentIndex =
          previous.project === project ? previous.index : 0;

        return {
          project,
          index: (currentIndex + 1) % project.images.length,
          paused: false,
        };
      });
    }, 3000);

    return () => window.clearInterval(interval);
  }, [paused, project]);

  if (!project) return null;

  const handleSwipe = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number } }
  ) => {
    const threshold = 50;

    if (info.offset.x < -threshold) {
      setIndex((current) => (current + 1) % project.images.length);
    } else if (info.offset.x > threshold) {
      setIndex(
        (current) =>
          (current - 1 + project.images.length) % project.images.length
      );
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center px-6 z-50"
      onClick={onClose}
    >
      <div
        className="bg-card border border-border rounded-xl max-w-2xl w-full overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        {/* IMAGE SLIDER */}
        <div
          className="relative overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <motion.img
            key={`${project.title}-${index}`}
            src={project.images[index]}
            alt={`${project.title} screenshot ${index + 1}`}
            className="w-full aspect-video object-cover"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleSwipe}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* CONTENT */}
        <div className="p-6">
          <h2 className="text-lg font-semibold">{project.title}</h2>

          <p className="text-sm text-muted-foreground mt-2">
            {project.description}
          </p>

          {/* FEATURES */}
          <ul className="mt-4 space-y-1 text-sm">
            {project.features.map((feature) => (
              <li key={feature}>• {feature}</li>
            ))}
          </ul>

          {/* STACK */}
          <div className="flex flex-wrap gap-3 mt-5">
            {project.stack.map((tech) => (
              <div
                key={tech}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <span
                  className={`h-2 w-2 rounded-full ${getColor(tech)}`}
                />
                {tech}
              </div>
            ))}
          </div>

          {/* LINKS */}
          <div className="flex justify-between items-center mt-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View GitHub repository"
              >
                <img
                  src="/icons/github-light.png"
                  alt="GitHub"
                  className="h-6 w-6 dark:hidden"
                />
                <img
                  src="/icons/github-dark.png"
                  alt="GitHub"
                  className="h-6 w-6 hidden dark:block"
                />
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline"
              >
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= PAGE ================= */

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <main className="pt-24 px-6 pb-16">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-semibold text-center mb-12">
          Projects
        </h1>

        {/* ONGOING */}
        <section className="mb-24">
          <h2 className="text-sm uppercase tracking-widest text-muted-foreground text-center mb-6">
            Ongoing
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">
            {ongoing.map((project) => (
              <Card
                key={project.title}
                project={project}
                onClick={() => setSelected(project)}
              />
            ))}
          </div>
        </section>

        {/* COMPLETED */}
        <section>
          <h2 className="text-sm uppercase tracking-widest text-muted-foreground text-center mb-6">
            Completed
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">
            {completed.map((project) => (
              <Card
                key={project.title}
                project={project}
                onClick={() => setSelected(project)}
              />
            ))}
          </div>
        </section>
      </div>

      <Modal
        project={selected}
        onClose={() => setSelected(null)}
      />
    </main>
  );
}